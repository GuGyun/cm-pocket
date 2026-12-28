import {
  GlobalWorkerOptions,
  getDocument,
  OPS,
} from 'pdfjs-dist/legacy/build/pdf.mjs';

import { isWallMark, normalize } from '~/lib/wall3d/schedule';
import { apply, type Matrix, multiply } from '~/lib/wall3d/transform';
import type { Label, Segment, Sheet } from '~/lib/wall3d/types';

// constructPath 안의 그리기 명령
const MOVE = 0;
const LINE = 1;
const CURVE = 2;
const QUADRATIC = 3;
const CLOSE = 4;

type Args = unknown[];

function readPaths(
  ops: { fnArray: number[]; argsArray: Args[] },
  base: Matrix,
  layerOf: (id: string) => string,
) {
  const segments: Segment[] = [];
  const stack: Matrix[] = [];
  const marks: string[] = [];
  let m = base;

  const trace = (data: ArrayLike<number>) => {
    const layer = marks.filter(Boolean).slice(-1).join('');
    let start: [number, number] = [0, 0];
    let at = start;
    const to = (p: [number, number]) => {
      if (p[0] !== at[0] || p[1] !== at[1]) {
        segments.push([at[0], at[1], p[0], p[1], layer]);
      }

      at = p;
    };
    const point = (i: number) => apply(m, data[i] ?? 0, data[i + 1] ?? 0);

    for (let i = 0; i < data.length;) {
      const op = data[i++];

      if (op === MOVE) {
        start = point(i);
        at = start;
        i += 2;
      } else if (op === LINE) {
        to(point(i));
        i += 2;
      } else if (op === CURVE) {
        const [a, b, c, d] = [at, point(i), point(i + 2), point(i + 4)];

        for (let k = 1; k <= 6; k++) {
          const t = k / 6;
          const f = (n: 0 | 1) =>
            a[n] * (1 - t) ** 3 +
            b[n] * 3 * t * (1 - t) ** 2 +
            c[n] * 3 * t * t * (1 - t) +
            d[n] * t ** 3;
          to([f(0), f(1)]);
        }

        i += 6;
      } else if (op === QUADRATIC) {
        to(point(i + 2));
        i += 4;
      } else if (op === CLOSE) {
        to(start);
      }
    }
  };

  for (const [i, fn] of ops.fnArray.entries()) {
    const args = ops.argsArray[i] ?? [];

    if (fn === OPS.save) {
      stack.push(m);
    } else if (fn === OPS.restore) {
      m = stack.pop() ?? base;
    } else if (fn === OPS.transform) {
      m = multiply(m, args as Matrix);
    } else if (fn === OPS.paintFormXObjectBegin) {
      stack.push(m);

      if (args[0]) {
        m = multiply(m, args[0] as Matrix);
      }
    } else if (fn === OPS.paintFormXObjectEnd) {
      m = stack.pop() ?? base;
    } else if (fn === OPS.beginMarkedContentProps) {
      const id = (args[1] as { id?: string } | null)?.id;
      marks.push(args[0] === 'OC' && id ? layerOf(id) : '');
    } else if (fn === OPS.beginMarkedContent) {
      marks.push('');
    } else if (fn === OPS.endMarkedContent) {
      marks.pop();
    } else if (fn === OPS.constructPath && args[0] !== OPS.endPath) {
      const data = (args[1] as ArrayLike<number>[] | null)?.[0];

      if (data) {
        trace(data);
      }
    }
  }

  return segments;
}

/** CAD에서 만든 PDF의 선과 글자를 쪽마다 읽는다 */
export async function readPdf(
  file: File,
  progress: (text: string) => void,
): Promise<Sheet[]> {
  GlobalWorkerOptions.workerPort ??= new Worker(
    new URL('pdfjs-dist/legacy/build/pdf.worker.min.mjs', import.meta.url),
    { type: 'module' },
  );
  const task = getDocument({
    data: await file.arrayBuffer(),
    disableFontFace: true,
    verbosity: 0,
  });
  const doc = await task.promise;
  const sheets: Sheet[] = [];

  try {
    const config = await doc.getOptionalContentConfig();
    const layerOf = (id: string) =>
      (config.getGroup(id) as { name?: string } | null)?.name ?? '';

    for (let n = 1; n <= doc.numPages; n++) {
      progress(`${file.name} ${n}/${doc.numPages}쪽 읽는 중`);
      const page = await doc.getPage(n);
      const base = page.getViewport({ scale: 1 }).transform as Matrix;
      const [ops, content] = await Promise.all([
        page.getOperatorList(),
        page.getTextContent(),
      ]);
      const labels: Label[] = [];

      for (const item of content.items) {
        if (!('str' in item) || !item.str.trim()) {
          continue;
        }

        const t = multiply(base, item.transform as Matrix);
        const angle = Math.atan2(t[1], t[0]);
        const h = Math.hypot(t[2], t[3]) * 0.72;
        const w = item.width;
        const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
        const s = normalize(item.str);
        // 나란히 붙은 벽 부호는 한 글자열로 합쳐져 나오므로 다시 나눈다
        const words = s.split(' ');
        const parts = words.every(isWallMark) ? words : [s];
        let from = 0;

        for (const part of parts) {
          const at = s.indexOf(part, from);
          const mid = (w * (at + part.length / 2)) / s.length;
          from = at + part.length;
          labels.push({
            s: part,
            x: t[4] + cos * mid + (sin * h) / 2,
            y: t[5] + sin * mid - (cos * h) / 2,
            h,
            w: (w * part.length) / s.length,
            angle: Math.round((angle * 180) / Math.PI),
            layer: '',
          });
        }
      }

      sheets.push({
        name: doc.numPages > 1 ? `${file.name} ${n}쪽` : file.name,
        segments: readPaths(ops, base, layerOf),
        labels,
      });
      page.cleanup();
    }
  } finally {
    await task.destroy();
  }

  return sheets;
}
