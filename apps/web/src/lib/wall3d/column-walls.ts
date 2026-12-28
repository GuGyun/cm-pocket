import { edgeLines } from '~/lib/wall3d/columns';
import type { Axis, Column, Floorplan, Wall } from '~/lib/wall3d/types';

// 기둥과 겹쳐 배근하는 벽. 평면도에는 기둥 윤곽만 있거나 벽 윤곽이 기둥에서 끊겨 있다

const LABEL_GAP = 700;

/** 벽 두께만큼의 띠 안에만 그려진 짧은 마구리 선. 아래층 벽은 점선이라 토막을 이어서 본다 */
function strip(
  floorplan: Floorplan,
  axis: Axis,
  [low, high]: [number, number],
  [from, to]: [number, number],
): [number, number] {
  const reach = 700;
  const lines: number[][] = [];
  const beyond = new Set<number>();

  for (const list of [floorplan.wall, floorplan.line]) {
    for (let i = 0; i < list.length; i += 4) {
      const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = list.slice(i, i + 4);
      const [u0, t0, u1, t1] =
        axis === 'h' ? [x0, y0, x1, y1] : [y0, x0, y1, x1];

      if (
        Math.max(u0, u1) < from - reach ||
        Math.min(u0, u1) > to + reach ||
        Math.max(t0, t1) < low - 300 ||
        Math.min(t0, t1) > high + 300
      ) {
        continue;
      }

      lines.push([u0, t0, u1, t1]);

      // 띠 밖으로 나가는 선은 보나 다른 벽, 기둥의 면이다
      if (
        Math.abs(u0 - u1) <= 3 &&
        (Math.min(t0, t1) < low - 25 || Math.max(t0, t1) > high + 25)
      ) {
        beyond.add(u0);
      }
    }
  }

  const ends = edgeLines(lines, 0);
  const sides = edgeLines(lines, 1);
  const own = ends.at.filter(
    (u) =>
      ![...beyond].some((b) => Math.abs(b - u) <= 6) &&
      ends.cover(u, low, high) > 0.3,
  );
  const drawn = (a: number, b: number) =>
    Math.min(sides.cover(low, a, b), sides.cover(high, a, b)) > 0.3;

  // 기둥 면에서 가장 가까운 마구리까지가 그 벽이다
  return [
    [...own]
      .sort((a, b) => b - a)
      .find((u) => u < from - 60 && u > from - reach && drawn(u, from)) ?? from,
    own.find((u) => u > to + 60 && u < to + reach && drawn(to, u)) ?? to,
  ];
}

/** 부호가 기둥 바로 옆에 적힌 벽을 기둥과 겹쳐 놓는다. 이미 찾은 벽 조각은 바꾼다 */
export function overlapWalls(
  walls: Wall[],
  missing: string[],
  columns: Column[],
  floorplan: Floorplan,
  thicknessOf: (mark: string) => number | undefined,
) {
  const result = [...walls];
  const lost = [...missing];

  for (const [mark, x, y, ...rest] of floorplan.text) {
    const angle = rest.at(-1) ?? 0;
    const thickness = thicknessOf(mark);

    if (!thickness) {
      continue;
    }

    const axis: Axis = Math.abs(Math.abs(angle) - 90) < 20 ? 'v' : 'h';
    const [u, t] = axis === 'h' ? [x, y] : [y, x];

    for (const column of columns) {
      const [cu, ct, along, across] =
        axis === 'h'
          ? [column.x, column.y, column.width / 2, column.height / 2]
          : [column.y, column.x, column.height / 2, column.width / 2];
      const gap = Math.abs(t - ct) - across;

      if (Math.abs(u - cu) > along || gap < 0 || gap > LABEL_GAP) {
        continue;
      }

      // 부호 쪽 기둥 면에 붙은 띠가 벽의 자리다
      const side = Math.sign(t - ct);
      const c = ct + side * (across - thickness / 2);
      const near = result.some(
        (w) =>
          w.mark === mark &&
          w.axis === axis &&
          w.u0 < u + 600 &&
          w.u1 > u - 600 &&
          Math.abs(w.c - t) < 900,
      );

      const [u0, u1] = strip(
        floorplan,
        axis,
        [c - thickness / 2, c + thickness / 2],
        [cu - along, cu + along],
      );
      // 기둥 양쪽으로 나온 벽을 한쪽 토막만 읽은 경우
      const found = result.findIndex(
        (w) =>
          w.mark === mark &&
          w.axis === axis &&
          Math.abs(w.c - c) < 40 &&
          w.u0 > u0 - 30 &&
          w.u1 < u1 + 30 &&
          u0 < cu - along &&
          u1 > cu + along,
      );

      if (found === -1 && (near || !lost.includes(mark))) {
        continue;
      }

      const wall: Wall = {
        mark,
        axis,
        u0,
        u1,
        c,
        measured: thickness,
        column: { mark: column.mark, drawn: u1 - u0 > along * 2 + 60 },
      };

      if (found === -1) {
        lost.splice(lost.indexOf(mark), 1);
        result.push(wall);
      } else {
        result[found] = wall;
      }

      break;
    }
  }

  return { walls: result, missing: lost };
}
