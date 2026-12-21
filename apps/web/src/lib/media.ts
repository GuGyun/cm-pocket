import { type BoardData, drawBoard, today } from '~/lib/board';

export interface Media {
  url: string;
  src: HTMLVideoElement | HTMLImageElement;
  canvas: HTMLCanvasElement;
  node?: MediaElementAudioSourceNode;
}

export function loadMedia(file: File) {
  const url = URL.createObjectURL(file);
  const canvas = document.createElement('canvas');
  const isVideo =
    file.type.startsWith('video') ||
    /\.(?:mov|mp4|m4v|webm|3gp)$/iu.test(file.name);

  return new Promise<Media>((resolve, reject) => {
    const src = isVideo ? document.createElement('video') : new Image();

    src.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('파일을 읽지 못했습니다'));
    };

    if (src instanceof HTMLVideoElement) {
      canvas.className = 'ov';
      src.playsInline = true;
      src.muted = true;
      src.preload = 'auto';

      src.onloadedmetadata = () => {
        const ratio = Math.min(
          1,
          1280 / Math.max(src.videoWidth, src.videoHeight),
        );
        canvas.width = Math.round((src.videoWidth * ratio) / 2) * 2;
        canvas.height = Math.round((src.videoHeight * ratio) / 2) * 2;
        resolve({ url, src, canvas });
      };

      src.src = url;
      src
        .play()
        .then(() => {
          src.pause();
          src.currentTime = 0;
        })
        .catch(() => {
          /* 자동 재생을 허용하지 않으면 사용자 입력을 기다린다. */
        });
    } else {
      src.onload = () => {
        const ratio = Math.min(
          1,
          2560 / Math.max(src.naturalWidth, src.naturalHeight),
        );
        canvas.width = Math.round(src.naturalWidth * ratio);
        canvas.height = Math.round(src.naturalHeight * ratio);
        resolve({ url, src, canvas });
      };

      src.src = url;
    }
  });
}

export function release(item: Media) {
  if (item.src instanceof HTMLVideoElement) {
    item.src.pause();
    item.node?.disconnect();
  }
  item.src.removeAttribute('src');
  URL.revokeObjectURL(item.url);
}

export function paint({ canvas, src }: Media, board: BoardData, frame = false) {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('캔버스를 열지 못했습니다');
  }

  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);
  if (frame || src instanceof HTMLImageElement) {
    ctx.drawImage(src, 0, 0, width, height);
  }
  drawBoard(ctx, width, height, board);
}

export function prepareVideos(
  items: Media[],
  context: AudioContext | undefined,
) {
  let audio = context;

  for (const item of items) {
    const video = item.src;
    if (!(video instanceof HTMLVideoElement)) {
      continue;
    }

    try {
      audio ??= new AudioContext();
      audio.resume().catch(() => {
        /* 자동 재생을 허용하지 않으면 사용자 입력을 기다린다. */
      });
      item.node ??= audio.createMediaElementSource(video);
    } catch {}

    video.muted = !item.node;
    video
      .play()
      .then(() => video.pause())
      .catch(() => {
        /* 자동 재생을 허용하지 않으면 사용자 입력을 기다린다. */
      });
  }

  return audio;
}

function pickMime() {
  const c = [
    'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
    'video/mp4;codecs=avc1,mp4a',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
  ];

  for (const m of c) {
    try {
      if (MediaRecorder.isTypeSupported(m)) {
        return m;
      }
    } catch {}
  }

  return '';
}

function waitForVideo(
  video: HTMLVideoElement,
  event: 'seeked' | 'ended',
  timeout: number,
) {
  return new Promise<void>((resolve, reject) => {
    const controller = new AbortController();

    function finish() {
      clearTimeout(timer);
      controller.abort();

      if (event === 'ended' && !video.ended) {
        reject(new Error('영상 재생이 중단됐습니다'));
      } else {
        resolve();
      }
    }

    const timer = setTimeout(finish, timeout);
    video.addEventListener(event, finish, { signal: controller.signal });
    video.addEventListener('error', finish, { signal: controller.signal });
  });
}

function createDestination(node?: MediaElementAudioSourceNode) {
  if (node && node.context instanceof AudioContext) {
    return node.context.createMediaStreamDestination();
  }
}

async function encode(
  item: Media,
  video: HTMLVideoElement,
  board: BoardData,
  progress: (n: number) => void,
) {
  const canvas = document.createElement('canvas');
  canvas.width = item.canvas.width;
  canvas.height = item.canvas.height;

  if (!window.MediaRecorder || !canvas.captureStream) {
    throw new Error('이 브라우저는 영상 녹화를 지원하지 않습니다');
  }

  const stream = canvas.captureStream(30);
  const destination = createDestination(item.node);
  const mime = pickMime();
  const chunks: Blob[] = [];
  let frame = 0;
  let recorder: MediaRecorder | undefined;

  try {
    if (destination) {
      item.node?.connect(destination);
      for (const track of destination.stream.getAudioTracks()) {
        stream.addTrack(track);
      }
    }

    const rec = new MediaRecorder(
      stream,
      mime ? { mimeType: mime, videoBitsPerSecond: 5_000_000 } : {},
    );
    recorder = rec;

    rec.ondataavailable = (e) => {
      if (e.data.size) {
        chunks.push(e.data);
      }
    };

    video.pause();
    video.currentTime = 0;
    if (video.seeking) {
      await waitForVideo(video, 'seeked', 800);
    }

    const draw = () => paint({ ...item, canvas }, board, true);

    const loop = () => {
      draw();
      progress(
        Math.min(
          99,
          Math.round((100 * video.currentTime) / (video.duration || 1)),
        ),
      );
      frame = requestAnimationFrame(loop);
    };

    draw();
    rec.start(500);
    video.muted = !item.node;

    try {
      await video.play();
    } catch {
      video.muted = true;
      await video.play();
    }

    loop();
    if (!video.ended) {
      await waitForVideo(
        video,
        'ended',
        ((Number.isFinite(video.duration) ? video.duration : 120) + 15) * 1000,
      );
    }

    cancelAnimationFrame(frame);
    draw();
    await new Promise((resolve) => {
      setTimeout(resolve, 250);
    });

    const done = new Promise<void>((resolve) => {
      rec.onstop = () => resolve();
    });
    rec.stop();
    await done;

    if (!chunks.length) {
      throw new Error('녹화된 데이터가 없습니다');
    }

    return new Blob(chunks, {
      type: (rec.mimeType || mime || 'video/mp4').split(';')[0],
    });
  } finally {
    cancelAnimationFrame(frame);
    video.pause();
    video.muted = true;
    if (recorder?.state === 'recording') {
      recorder.stop();
    }

    for (const track of stream.getTracks()) {
      track.stop();
    }

    if (destination) {
      item.node?.disconnect(destination);
    }
  }
}

export async function exportMedia(
  item: Media,
  board: BoardData,
  suffix: string,
  progress: (n: number) => void,
) {
  let blob: Blob;

  if (item.src instanceof HTMLVideoElement) {
    blob = await encode(item, item.src, board, progress);
  } else {
    paint(item, board);
    blob = await new Promise<Blob>((resolve, reject) => {
      item.canvas.toBlob(
        (b) => {
          if (b) {
            resolve(b);
          } else {
            reject(new Error('사진 합성 실패'));
          }
        },
        'image/jpeg',
        0.9,
      );
    });
  }

  const ext =
    new Map([
      ['video/mp4', 'mp4'],
      ['video/webm', 'webm'],
    ]).get(blob.type) ?? 'jpg';

  const label =
    [board.bLoc, board.bWork]
      .map((s) => s.trim())
      .filter(Boolean)
      .join('_') || '보드판';

  const name = `${(board.bDate || today()).replaceAll(
    '-',
    '',
  )}_${label.replaceAll(/[\\/:*?"<>|\n]/gu, ' ')}${suffix}.${ext}`;

  return new File([blob], name, { type: blob.type });
}
