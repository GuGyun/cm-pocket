import { isWallMark } from '~/lib/wall3d/schedule';
import type { Axis, Floorplan, Wall } from '~/lib/wall3d/types';

// 벽 윤곽선에서 마주 보는 두 선을 벽 조각으로 만들고, 가까운 벽 부호와 연결한다. 단위 mm
interface Line {
  /** 두께 방향 위치와 길이 방향 구간 */
  at: number;
  lo: number;
  hi: number;
}

interface Piece extends Line {
  id: number;
  axis: Axis;
  /** 마주 보는 두 면 */
  a: number;
  b: number;
  mark: number;
}

const SNAP = 4;
const GAP = 25;
const TOUCH = 78;
/** 오픈 구간의 최소 길이와, 표시선이 벽 면에서 벗어나도 되는 거리 */
const MIN_OPENING = 300;
const FACE = 15;
const MIN_WALL = 140;
const MAX_WALL = 330;

const thick = (p: { a: number; b: number }) => p.b - p.a;
const other = (axis: Axis): Axis => (axis === 'h' ? 'v' : 'h');

function linesAlong(points: number[], axis: Axis) {
  const raw: Line[] = [];

  for (let i = 0; i + 3 < points.length; i += 4) {
    const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = points.slice(i, i + 4);
    const [p, q, r, s] = axis === 'h' ? [y0, y1, x0, x1] : [x0, x1, y0, y1];

    if (Math.abs(p - q) <= SNAP && Math.abs(r - s) > 7) {
      raw.push({ at: (p + q) / 2, lo: Math.min(r, s), hi: Math.max(r, s) });
    }
  }

  raw.sort((a, b) => a.at - b.at);

  const merged: Line[] = [];
  let group: Line[] = [];
  const flush = () => {
    const at = group.reduce((sum, l) => sum + l.at, 0) / group.length;
    let current: Line | undefined;

    for (const l of group.sort((a, b) => a.lo - b.lo)) {
      if (current && l.lo <= current.hi + GAP) {
        current.hi = Math.max(current.hi, l.hi);
      } else {
        current = { at, lo: l.lo, hi: l.hi };
        merged.push(current);
      }
    }

    group = [];
  };

  for (const l of raw) {
    if (group[0] && l.at - group[0].at > 8.5) {
      flush();
    }

    group.push(l);
  }

  if (group.length) {
    flush();
  }

  return merged;
}

function piecesAlong(points: number[], axis: Axis) {
  const lines = linesAlong(points, axis);
  const walls: Piece[] = [];
  const thin: Piece[] = [];

  for (const [i, a] of lines.entries()) {
    let free = [{ lo: a.lo, hi: a.hi }];

    for (let k = i + 1; k < lines.length && free.length; k++) {
      const b = lines[k] as Line;

      if (b.at >= a.at + MAX_WALL) {
        break;
      }

      if (b.at <= a.at + 21) {
        continue;
      }

      const rest: typeof free = [];

      for (const f of free) {
        const lo = Math.max(f.lo, b.lo);
        const hi = Math.min(f.hi, b.hi);

        if (hi - lo <= 21) {
          rest.push(f);
          continue;
        }

        (b.at - a.at >= MIN_WALL ? walls : thin).push({
          id: -1,
          axis,
          at: 0,
          lo,
          hi,
          a: a.at,
          b: b.at,
          mark: -1,
        });

        if (lo - f.lo > 21) {
          rest.push({ lo: f.lo, hi: lo });
        }

        if (f.hi - hi > 21) {
          rest.push({ lo: hi, hi: f.hi });
        }
      }

      free = rest;
    }
  }

  return { walls, thin };
}

type Opening = Omit<Piece, 'id' | 'mark'>;

/** 벽 두 면을 잇는 대각선은 오픈 구간 표시다. 그 구간을 뺀 벽 조각만 남긴다 */
function withoutOpenings(pieces: Piece[], points: number[]) {
  const openings: Opening[] = [];
  const slants: [number, number, number, number][] = [];

  for (let i = 0; i + 3 < points.length; i += 4) {
    const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = points.slice(i, i + 4);

    if (Math.abs(x1 - x0) > SNAP && Math.abs(y1 - y0) > SNAP) {
      slants.push([x0, y0, x1, y1]);
    }
  }

  const walls = pieces.flatMap((p) => {
    let parts: Piece[] = [p];

    for (const [x0, y0, x1, y1] of slants) {
      const [u0, u1, v0, v1] =
        p.axis === 'h' ? [x0, x1, y0, y1] : [y0, y1, x0, x1];
      const lo = Math.min(u0, u1);
      const hi = Math.max(u0, u1);

      if (
        hi - lo < MIN_OPENING ||
        Math.abs(Math.min(v0, v1) - p.a) > FACE ||
        Math.abs(Math.max(v0, v1) - p.b) > FACE
      ) {
        continue;
      }

      openings.push({ axis: p.axis, at: 0, lo, hi, a: p.a, b: p.b });
      parts = parts.flatMap((q) =>
        lo >= q.hi || hi <= q.lo
          ? [q]
          : [
              { ...q, hi: lo },
              { ...q, lo: hi },
            ].filter((r) => r.hi - r.lo > GAP),
      );
    }

    return parts;
  });

  return { walls, openings };
}

interface Mark {
  s: string;
  x: number;
  y: number;
  axis: Axis;
}

function wallMarks(text: Floorplan['text']) {
  const marks: Mark[] = [];

  for (const [s, x, y, ...rest] of text) {
    const seen = marks.some(
      (m) => m.s === s && Math.abs(m.x - x) < 72 && Math.abs(m.y - y) < 72,
    );

    if (isWallMark(s) && !seen) {
      const angle = rest.at(-1) ?? 0;
      const upright = Math.abs((Math.abs(angle) % 180) - 90) < 45;
      marks.push({ s, x, y, axis: upright ? 'v' : 'h' });
    }
  }

  return marks;
}

/** thicknessOf: 일람표의 벽 두께. 일람표가 없으면 undefined */
export function findWalls(
  floorplan: Floorplan,
  thicknessOf: (mark: string) => number | undefined,
): { walls: Wall[]; missing: string[] } {
  const along = {
    h: piecesAlong(floorplan.wall, 'h'),
    v: piecesAlong(floorplan.wall, 'v'),
  };
  const cut = {
    h: withoutOpenings(along.h.walls, floorplan.line),
    v: withoutOpenings(along.v.walls, floorplan.line),
  };
  along.h.walls = cut.h.walls;
  along.v.walls = cut.v.walls;
  const all = [...along.h.walls, ...along.v.walls];
  for (const [id, p] of all.entries()) {
    p.id = id;
  }
  const marks = wallMarks(floorplan.text);

  // 부호와 벽 조각의 거리, 방향, 두께 차이를 비용으로 보고 가까운 것부터 짝짓는다
  const pairs: { cost: number; n: number; piece: Piece }[] = [];

  for (const [n, m] of marks.entries()) {
    const th = thicknessOf(m.s);

    for (const piece of all) {
      const [u, v] = piece.axis === 'h' ? [m.x, m.y] : [m.y, m.x];
      const du = Math.max(piece.lo - u, u - piece.hi, 0);
      const dv = Math.abs((piece.a + piece.b) / 2 - v);

      if (du > 714 || dv > 928 || piece.hi - piece.lo < 100) {
        continue;
      }

      const off = th ? Math.min(Math.abs(thick(piece) - th), 60) * 9 : 0;
      const turned = piece.axis === m.axis ? 0 : 500;
      const stub = piece.hi - piece.lo < 250 ? 214 : 0;
      pairs.push({ cost: dv + 1.6 * du + turned + off + stub, n, piece });
    }
  }
  pairs.sort((a, b) => a.cost - b.cost);

  const matched = new Map<number, Piece>();

  for (const { n, piece } of pairs) {
    if (!matched.has(n) && piece.mark < 0) {
      matched.set(n, piece);
      piece.mark = n;
    }
  }

  // 오픈 구간 옆에 적힌 부호는 그 구간과 맞닿은 벽의 것이다
  for (const [n, m] of marks.entries()) {
    const [u, v] = m.axis === 'h' ? [m.x, m.y] : [m.y, m.x];
    const th = thicknessOf(m.s);

    if (matched.has(n)) {
      continue;
    }

    const [near] = cut[m.axis].openings
      .filter(
        (o) => u > o.lo && u < o.hi && Math.abs((o.a + o.b) / 2 - v) < 928,
      )
      .flatMap((o) =>
        along[m.axis].walls.filter(
          (p) =>
            p.mark < 0 &&
            Math.abs(p.a - o.a) < FACE &&
            Math.abs(p.b - o.b) < FACE &&
            (!th || Math.abs(thick(p) - th) <= FACE) &&
            (Math.abs(p.hi - o.lo) < TOUCH || Math.abs(p.lo - o.hi) < TOUCH),
        ),
      )
      .sort((a, b) => b.hi - b.lo - (a.hi - a.lo));

    if (near) {
      matched.set(n, near);
      near.mark = n;
    }
  }

  // 벽 끝에 붙은 직각 벽들의 반대쪽 면
  const across = (p: Piece, end: number, sign: number, withThin = false) => {
    const rows = along[other(p.axis)];
    const faces: number[] = [];

    for (const q of withThin ? [...rows.walls, ...rows.thin] : rows.walls) {
      const [near, far] = sign > 0 ? [q.a, q.b] : [q.b, q.a];

      if (
        Math.abs(near - end) < TOUCH &&
        q.lo - TOUCH <= p.b &&
        q.hi + TOUCH >= p.a
      ) {
        faces.push(far);
      }
    }

    return faces.sort((a, b) => Math.abs(a - end) - Math.abs(b - end));
  };

  // 창호나 직각 벽에서 끊긴 같은 줄의 조각을 이어 벽 끝까지 늘린다
  const grow = (p: Piece, sign: number) => {
    const row = along[p.axis].walls;
    const chain: Piece[] = [];
    let end = sign > 0 ? p.hi : p.lo;
    let current = p;

    for (;;) {
      const starts = [end, ...across(current, end, sign, true)];
      const next = starts
        .map((e) =>
          row.find(
            (q) =>
              q !== p &&
              !chain.includes(q) &&
              Math.abs(p.a - q.a) < 62 &&
              Math.abs(p.b - q.b) < 62 &&
              Math.abs((sign > 0 ? q.lo : q.hi) - e) < TOUCH,
          ),
        )
        .find((q) => q && q.mark < 0);

      if (!next) {
        return { end: across(current, end, sign).at(-1) ?? end, chain };
      }

      end = sign > 0 ? next.hi : next.lo;
      current = next;
      chain.push(next);
    }
  };

  const used = new Set<Piece>();
  const missing: string[] = [];
  const toWall = (
    mark: string,
    p: Piece,
    faces: Piece,
    u0: number,
    u1: number,
  ): Wall => ({
    mark,
    axis: p.axis,
    u0: Math.round(u0),
    u1: Math.round(u1),
    c: Math.round((faces.a + faces.b) / 2),
    measured: Math.round(thick(faces)),
  });
  const walls: Wall[] = [];

  for (const [n, m] of marks.entries()) {
    const p = matched.get(n);

    if (!p) {
      missing.push(m.s);
      continue;
    }

    const after = grow(p, 1);
    const before = grow(p, -1);
    const parts = [p, ...after.chain, ...before.chain];
    const th = thicknessOf(m.s);
    let faces = p;

    if (th) {
      const off = (q: Piece) => Math.abs(thick(q) - th);
      const fit = parts
        .filter((q) => off(q) <= 15)
        .sort((a, b) => b.hi - b.lo - (a.hi - a.lo));
      faces = fit[0] ?? [...parts].sort((a, b) => off(a) - off(b))[0] ?? p;
    }

    for (const q of parts) {
      used.add(q);
    }

    walls.push(toWall(m.s, p, faces, before.end, after.end));
  }

  for (const p of all) {
    if (!used.has(p) && p.hi - p.lo > 200) {
      walls.push(toWall('', p, p, p.lo, p.hi));
    }
  }

  return { walls, missing };
}
