import { CameraIcon, VideoCameraIcon, ImagesIcon } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';

import type { BoardData } from '~/lib/board';
import {
  exportMedia,
  loadMedia,
  type Media,
  paint,
  prepareVideos,
  release,
} from '~/lib/media';

function Preview({
  item,
  board,
  remove,
  busy,
}: {
  item: Media;
  board: BoardData;
  remove: () => void;
  busy: boolean;
}) {
  const view = useRef<HTMLDivElement>(null);
  const { src, canvas } = item;
  const video = src instanceof HTMLVideoElement ? src : null;

  useEffect(() => {
    view.current?.replaceChildren(...(video ? [video, canvas] : [canvas]));
  }, [video, canvas]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => paint(item, board));

    return () => cancelAnimationFrame(frame);
  }, [item, board]);

  function play() {
    if (!video || busy) {
      return;
    }

    if (video.paused) {
      video.play().catch(() => {
        /* 자동 재생을 허용하지 않으면 사용자 입력을 기다린다. */
      });
    } else {
      video.pause();
    }
  }

  return (
    <figure className={video ? 'vf' : ''}>
      <div ref={view} />

      {video && (
        <button type="button" className="tag" disabled={busy} onClick={play}>
          영상 재생 / 정지 · {Math.floor(video.duration / 60)}:
          {String(Math.floor(video.duration % 60)).padStart(2, '0')}
        </button>
      )}

      <button
        type="button"
        className="x"
        disabled={busy}
        aria-label="파일 빼기"
        onClick={remove}
      >
        ×
      </button>
    </figure>
  );
}

function isAndroid() {
  return /Android/iu.test(navigator.userAgent);
}

export function MediaTray({
  board,
  reset,
  notify,
}: {
  board: BoardData;
  reset: () => void;
  notify: (s: string) => void;
}) {
  const [items, setItems] = useState<Media[]>([]);
  const [output, setOutput] = useState<{
    board: BoardData;
    files: File[];
    downloads: string[];
  }>();

  useEffect(
    () => () => {
      for (const url of output?.downloads ?? []) {
        URL.revokeObjectURL(url);
      }
    },
    [output],
  );

  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');

  const audio = useRef<AudioContext | undefined>(undefined);
  const owned = useRef(new Set<Media>());

  useEffect(() => {
    const media = owned.current;

    return () => {
      for (const item of media) {
        release(item);
      }
      audio.current?.close();
    };
  }, []);

  async function add(files: File[]) {
    setOutput(undefined);
    setBusy(true);
    setStatus('');

    for (const file of files) {
      try {
        const item = await loadMedia(file);
        owned.current.add(item);
        setItems((list) => [...list, item]);
      } catch {
        notify('파일을 읽지 못했습니다');
      }
    }

    setBusy(false);
  }

  function remove(item: Media) {
    release(item);
    owned.current.delete(item);
    setOutput(undefined);
    setStatus('');
    setItems((list) => list.filter((x) => x !== item));
  }

  async function save() {
    setBusy(true);
    setStatus('');
    setOutput(undefined);

    try {
      audio.current = prepareVideos(items, audio.current);
      const files: File[] = [];

      for (const [i, item] of items.entries()) {
        files.push(
          await exportMedia(
            item,
            board,
            items.length > 1 ? `_${i + 1}` : '',
            (percent) =>
              setStatus(
                `${i + 1}번 영상에 보드를 입히는 중… ${
                  percent
                }% (화면을 켜 두세요)`,
              ),
          ),
        );
      }

      setStatus('');
      setOutput({
        board,
        files,
        // 안드로이드 공유 창에는 '갤러리에 저장'이 없어서 내려받기(다운로드 폴더 → 갤러리)로 저장한다.
        downloads:
          isAndroid() || !navigator.canShare?.({ files })
            ? files.map((file) => URL.createObjectURL(file))
            : [],
      });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : '저장 실패');
    } finally {
      setBusy(false);
    }
  }

  const files = output?.board === board ? output.files : [];

  function download() {
    for (const [i, file] of files.entries()) {
      const a = document.createElement('a');
      a.href = output?.downloads[i] ?? '';
      a.download = file.name;
      document.body.append(a);
      a.click();
      a.remove();
    }
    setStatus('다운로드 폴더에 저장했어요. 갤러리 앱에서 볼 수 있어요.');
  }

  async function share() {
    try {
      await navigator.share({ files });
      setStatus('공유 창에서 선택한 앱을 확인해 주세요.');
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) {
        setStatus('저장하지 못했습니다.');
      }
    }
  }

  function pick(input: HTMLInputElement) {
    if (input.files?.length) {
      add([...input.files]);
    }
    input.value = '';
  }

  return (
    <div className="group media-panel">
      <h2 className="cap">사진·영상</h2>

      <div className="pick">
        <label className="main">
          <input
            id="bCam"
            type="file"
            accept="image/*"
            capture="environment"
            disabled={busy}
            onChange={(e) => pick(e.currentTarget)}
          />
          <CameraIcon weight="fill" size={22} aria-hidden />
          사진
        </label>

        <label>
          <input
            id="bVid"
            type="file"
            accept="video/*"
            capture="environment"
            disabled={busy}
            onChange={(e) => pick(e.currentTarget)}
          />
          <VideoCameraIcon weight="fill" size={22} aria-hidden />
          영상
        </label>

        <label>
          <input
            id="bLib"
            type="file"
            accept="image/*,video/*"
            multiple
            disabled={busy}
            onChange={(e) => pick(e.currentTarget)}
          />
          <ImagesIcon weight="fill" size={22} aria-hidden />
          앨범
        </label>
      </div>

      <div className="prev" id="prev">
        {items.map((item) => (
          <Preview
            key={item.url}
            item={item}
            board={board}
            remove={() => remove(item)}
            busy={busy}
          />
        ))}
      </div>

      {items.length ? (
        <div className="actions">
          <button
            type="button"
            className="btn pri"
            id="bSave"
            disabled={busy}
            onClick={save}
          >
            저장
          </button>

          <button
            type="button"
            className="btn"
            id="bReset"
            disabled={busy}
            onClick={() => {
              for (const item of items) {
                remove(item);
              }
              reset();
            }}
          >
            새로
          </button>
        </div>
      ) : (
        <div className="empty" id="noPhoto">
          <div className="sample" aria-hidden="true">
            <div
              className="sample-board"
              data-size={board.bSize}
              data-pos={board.bPos}
              data-color={board.bStyle}
            />
          </div>

          <div>
            <b>선택한 위치에 보드가 붙어요</b>
            영상은 저장할 때 재생 시간만큼 걸려요.
          </div>
        </div>
      )}

      <div className="status" id="bSt" aria-live="polite">
        {status}
        {files.length > 0 &&
          (output?.downloads.length ? (
            <>
              <button
                type="button"
                className="btn pri w-full"
                onClick={download}
              >
                갤러리에 저장 ({files.length}개)
              </button>
              {files.map((file, i) => (
                <a
                  href={output.downloads[i]}
                  key={file.name}
                  className="block"
                  download={file.name}
                >
                  {file.name} 다시 받기
                </a>
              ))}
              {navigator.canShare?.({ files }) && (
                <button type="button" className="btn w-full" onClick={share}>
                  다른 앱으로 공유
                </button>
              )}
            </>
          ) : (
            <>
              <button type="button" className="btn pri w-full" onClick={share}>
                사진 앱에 저장 ({files.length}개)
              </button>
              <div>공유 창에서 이미지 저장 또는 동영상 저장을 고르세요.</div>
            </>
          ))}
      </div>
    </div>
  );
}
