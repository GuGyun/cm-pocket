import { INNER_MARK, isBaseMark } from '~/lib/wall3d/base-schedule';
import type {
  Base,
  BaseRow,
  Floorplan,
  MatRow,
  Point,
} from '~/lib/wall3d/types';

// 기초 평면도에서 기초의 위치와 윤곽 찾기. 단위 mm.
// 비스듬히 놓인 구역도 있으므로 선의 방향마다 그 방향을 가로로 놓고 찾는다

/** 끊긴 숨은선을 한 선으로 잇는 간격 */
const DASH = 270;
/** 같은 선으로 볼 직각 방향 차이 */
const OFFSET = 45;
/** 일람표 치수와 도면 윤곽의 허용 차이 */
const SLACK = 70;
/** 매트기초 안쪽을 채워 찾는 격자 크기 */
const CELL = 100;
/** 매트가 이어진다고 볼 틈의 절반 폭(칸 수) */
const NECK = 7;
/** 줄기초는 일람표보다 넓게 그린 곳도 있다 */
const WIDER = 300;

type Span = [number, number];

interface Line {
  /** 선의 방향(0~π)과 원점에서 직각 방향 거리 */
  angle: number;
  offset: number;
  spans: Span[];
}

interface Label {
  mark: string;
  x: number;
  y: number;
  angle: number;
}

const turn = ([x, y]: Point, angle: number): Point => {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  return [x * c - y * s, x * s + y * c];
};

/** 두 방향의 차이(0~π/2) */
const between = (a: number, b: number) => {
  const d = Math.abs(a - b) % Math.PI;
  return Math.min(d, Math.PI - d);
};

function segmentsOf(points: number[]) {
  const list: [Point, Point, number, number][] = [];

  for (let i = 0; i < points.length; i += 4) {
    const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = points.slice(i, i + 4);
    const angle = (Math.atan2(y1 - y0, x1 - x0) + Math.PI) % Math.PI;
    list.push([[x0, y0], [x1, y1], Math.hypot(x1 - x0, y1 - y0), angle]);
  }

  return list;
}

/** 긴 선이 모이는 방향들 */
function directions(points: number[]) {
  const found: { angle: number; weight: number }[] = [];

  for (const { 2: length, 3: angle } of segmentsOf(points)
    .filter((s) => s[2] > 1200)
    .sort((a, b) => b[2] - a[2])) {
    const near = found.find((f) => between(f.angle, angle) < 0.03);

    if (near) {
      near.weight += length;
    } else {
      found.push({ angle, weight: length });
    }
  }

  return found
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 12)
    .map((f) => f.angle);
}

/** 토막 난 선을 방향과 위치가 같은 것끼리 이어 붙인다 */
function mergeLines(points: number[], angles: number[]): Line[] {
  const segments = segmentsOf(points).filter((s) => s[2] > 100);

  return angles.flatMap((angle) => {
    const own = segments
      // 짧은 토막은 좌표를 반올림한 만큼 방향이 틀어져 있다
      .filter(
        (s) =>
          between(s[3], angle) < Math.min(0.2, 0.02 + 40 / s[2]) &&
          !angles.some(
            (o) => o !== angle && between(s[3], o) < between(s[3], angle),
          ),
      )
      .map(([a, b]) => {
        const [p, q] = [turn(a, -angle), turn(b, -angle)];
        return {
          offset: (p[1] + q[1]) / 2,
          span: [Math.min(p[0], q[0]), Math.max(p[0], q[0])] satisfies Span,
        };
      })
      .sort((a, b) => a.offset - b.offset);
    const groups: (typeof own)[] = [];

    for (const item of own) {
      const last = groups.at(-1);

      if (last?.[0] && item.offset - last[0].offset < OFFSET) {
        last.push(item);
      } else {
        groups.push([item]);
      }
    }

    return groups.map((group) => {
      const spans: Span[] = [];
      let sum = 0;
      let weight = 0;

      for (const { span, offset } of group.sort(
        (a, b) => a.span[0] - b.span[0],
      )) {
        const last = spans.at(-1);
        const length = span[1] - span[0];
        sum += offset * length;
        weight += length;

        if (last && span[0] - last[1] < DASH) {
          last[1] = Math.max(last[1], span[1]);
        } else {
          spans.push([...span]);
        }
      }

      return { angle, offset: sum / weight, spans };
    });
  });
}

/** 선이 구간을 덮는 비율 */
const cover = ({ spans }: Line, lo: number, hi: number) => {
  let sum = 0;

  for (const [a, b] of spans) {
    sum += Math.max(0, Math.min(b, hi) - Math.max(a, lo));
  }

  return sum / (hi - lo);
};

const box = (
  x: number,
  y: number,
  angle: number,
  width: number,
  length: number,
): Point[] =>
  (
    [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ] as const
  ).map(([i, j]) => {
    const [a, b] = turn([(i * width) / 2, (j * length) / 2], angle);
    return [x + a, y + b];
  });

interface Rect {
  x: number;
  y: number;
  angle: number;
  width: number;
  length: number;
  error: number;
}

/** 네 변이 모두 그려진 일람표 크기의 네모를 찾는다. length가 0이면 세로는 자유다 */
function findRects(lines: Line[], width: number, length: number) {
  const rects: Rect[] = [];

  for (const angle of new Set(lines.map((l) => l.angle))) {
    const rows = lines.filter((l) => l.angle === angle);
    const sides = lines.filter(
      (l) => Math.abs(between(l.angle, angle) - Math.PI / 2) < 0.01,
    );
    // 직각 방향 선의 좌표를 이 방향의 좌표로 옮긴다
    const flip = (sides[0]?.angle ?? 0) > angle ? -1 : 1;
    const walls = sides
      .map((l) => ({
        ...l,
        offset: l.offset * flip,
        spans: l.spans.map(([a, b]): Span => (flip < 0 ? [a, b] : [-b, -a])),
      }))
      .sort((a, b) => a.offset - b.offset);

    for (const left of walls) {
      for (const right of walls) {
        const wide = Math.abs(right.offset - left.offset - width);

        if (wide > SLACK) {
          continue;
        }

        const ends = rows.filter(
          (r) => cover(r, left.offset, right.offset) > 0.75,
        );

        for (const top of ends) {
          for (const bottom of ends) {
            const tall = bottom.offset - top.offset;
            const off = length ? Math.abs(tall - length) : 0;

            if (
              tall < width * 0.3 ||
              off > SLACK ||
              cover(left, top.offset, bottom.offset) < 0.75 ||
              cover(right, top.offset, bottom.offset) < 0.75
            ) {
              continue;
            }

            const [x, y] = turn(
              [
                (left.offset + right.offset) / 2,
                (top.offset + bottom.offset) / 2,
              ],
              angle,
            );
            rects.push({
              x,
              y,
              angle,
              width,
              length: length || tall,
              error: wide + off,
            });
          }
        }
      }
    }
  }

  return rects
    .sort((a, b) => a.error - b.error)
    .filter(
      (r, i, all) =>
        !all
          .slice(0, i)
          .some(
            (o) =>
              Math.hypot(o.x - r.x, o.y - r.y) < 250 &&
              Math.abs(o.length - r.length) < SLACK * 2,
          ),
    );
}

const inPolygon = ([x, y]: Point, polygon: Point[]) => {
  let inside = false;

  for (const [i, [x0, y0]] of polygon.entries()) {
    const [x1, y1] = polygon.at(i - 1) ?? [0, 0];

    if (y0 > y !== y1 > y && x < ((x1 - x0) * (y - y0)) / (y1 - y0) + x0) {
      inside = !inside;
    }
  }

  return inside;
};

/** 격자 위에서 선으로 막힌 곳까지 채운다 */
class Grid {
  readonly nx: number;
  readonly ny: number;
  readonly x0: number;
  readonly y0: number;

  constructor(x0: number, y0: number, x1: number, y1: number) {
    this.x0 = x0;
    this.y0 = y0;
    this.nx = Math.ceil((x1 - x0) / CELL) + 1;
    this.ny = Math.ceil((y1 - y0) / CELL) + 1;
  }

  at(x: number, y: number) {
    const i = Math.round((x - this.x0) / CELL);
    const j = Math.round((y - this.y0) / CELL);
    return i >= 0 && j >= 0 && i < this.nx && j < this.ny
      ? j * this.nx + i
      : -1;
  }

  empty() {
    return new Uint8Array(this.nx * this.ny);
  }

  draw(cells: Uint8Array, lines: Line[], extend: number) {
    for (const { angle, offset, spans } of lines) {
      for (const [a, b] of spans) {
        for (let u = a - extend; u <= b + extend; u += CELL / 2) {
          const id = this.at(...turn([u, offset], angle));

          if (id >= 0) {
            cells[id] = 1;
          }
        }
      }
    }
  }

  /** 켜진 칸을 한 칸씩 넓힌다. blocked 칸으로는 넓히지 않는다 */
  grow(cells: Uint8Array, times: number, blocked?: Uint8Array) {
    let from = cells;

    for (let n = 0; n < times; n++) {
      const to = new Uint8Array(from);

      for (const [id, v] of from.entries()) {
        if (v) {
          for (const next of [id - 1, id + 1, id - this.nx, id + this.nx]) {
            if (next >= 0 && next < to.length && !blocked?.[next]) {
              to[next] = 1;
            }
          }
        }
      }

      from = to;
    }

    return from;
  }

  /** 다각형 안의 칸을 켠다 */
  fill(cells: Uint8Array, polygon: Point[]) {
    const xs = polygon.map((p) => p[0]);
    const ys = polygon.map((p) => p[1]);

    for (let y = Math.min(...ys); y <= Math.max(...ys); y += CELL / 2) {
      for (let x = Math.min(...xs); x <= Math.max(...xs); x += CELL / 2) {
        const id = this.at(x, y);

        if (id >= 0 && inPolygon([x, y], polygon)) {
          cells[id] = 1;
        }
      }
    }
  }

  /** 시작한 칸에서 상하좌우로 번진 칸들 */
  flood(starts: number[], wall: Uint8Array) {
    const seen = this.empty();
    const queue = starts.filter((id) => id >= 0 && !wall[id]);

    for (const id of queue) {
      seen[id] = 1;
    }

    for (const id of queue) {
      const i = id % this.nx;

      for (const next of [
        i > 0 ? id - 1 : -1,
        i < this.nx - 1 ? id + 1 : -1,
        id - this.nx,
        id + this.nx < seen.length ? id + this.nx : -1,
      ]) {
        if (next >= 0 && !wall[next] && !seen[next]) {
          seen[next] = 1;
          queue.push(next);
        }
      }
    }

    return seen;
  }
}

/** 채운 칸의 바깥 둘레를 따라간다. 안쪽 구멍은 버린다 */
function contour(cells: Uint8Array, grid: Grid): Point[] {
  const next = new Map<string, Point[]>();
  const on = (i: number, j: number) =>
    i >= 0 &&
    j >= 0 &&
    i < grid.nx &&
    j < grid.ny &&
    cells[j * grid.nx + i] === 1;
  const add = (a: Point, b: Point) => {
    const key = a.join(',');
    next.set(key, [...(next.get(key) ?? []), b]);
  };

  for (const [id, value] of cells.entries()) {
    if (!value) {
      continue;
    }

    const [i, j] = [id % grid.nx, Math.floor(id / grid.nx)];

    if (!on(i, j - 1)) {
      add([i, j], [i + 1, j]);
    }

    if (!on(i + 1, j)) {
      add([i + 1, j], [i + 1, j + 1]);
    }

    if (!on(i, j + 1)) {
      add([i + 1, j + 1], [i, j + 1]);
    }

    if (!on(i - 1, j)) {
      add([i, j + 1], [i, j]);
    }
  }

  let best: Point[] = [];

  while (next.size) {
    const [first] = next.keys();
    const loop: Point[] = [];
    let key = first;

    while (key && next.has(key)) {
      const options: Point[] = next.get(key) ?? [];
      const to = options.pop();

      if (!options.length) {
        next.delete(key);
      }

      if (!to) {
        break;
      }

      loop.push(to);
      key = to.join(',');
    }

    if (loop.length > best.length) {
      best = loop;
    }
  }

  return best.map(([i, j]) => [
    grid.x0 + (i - 0.5) * CELL,
    grid.y0 + (j - 0.5) * CELL,
  ]);
}

/** 계단진 둘레를 곧은 변으로 줄인다 */
function simplify(points: Point[], limit: number): Point[] {
  const cut = (list: Point[]): Point[] => {
    const [a, b] = [list[0], list.at(-1)];

    if (!a || !b || list.length < 3) {
      return list;
    }

    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let far = 0;
    let index = 0;

    for (const [i, p] of list.entries()) {
      const d =
        length > 1
          ? Math.abs(
              (b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1]),
            ) / length
          : Math.hypot(p[0] - a[0], p[1] - a[1]);

      if (d > far) {
        far = d;
        index = i;
      }
    }

    return far > limit
      ? [
          ...cut(list.slice(0, index + 1)).slice(0, -1),
          ...cut(list.slice(index)),
        ]
      : [a, b];
  };
  // 가장 먼 두 점에서 끊어야 시작점이 변 가운데에 남지 않는다
  const [start] = points;

  if (!start) {
    return [];
  }

  let split = 0;
  let from = 0;

  for (const [i, p] of points.entries()) {
    if (p[0] + p[1] < (points[from]?.[0] ?? 0) + (points[from]?.[1] ?? 0)) {
      from = i;
    }
  }

  const ring = [...points.slice(from), ...points.slice(0, from)];

  for (const [i, p] of ring.entries()) {
    const far = (q?: Point) =>
      q && ring[0] ? Math.hypot(q[0] - ring[0][0], q[1] - ring[0][1]) : 0;

    if (far(p) > far(ring[split])) {
      split = i;
    }
  }

  return [
    ...cut(ring.slice(0, split + 1)).slice(0, -1),
    ...cut([...ring.slice(split), ...ring.slice(0, 1)]).slice(0, -1),
  ];
}

/** 격자 때문에 생긴 짧은 변을 없앤다 */
function straighten(polygon: Point[]): Point[] {
  const next = polygon.filter((p, i) => {
    const q = polygon.at(i - 1) ?? p;
    return Math.hypot(p[0] - q[0], p[1] - q[1]) > 350;
  });

  return next.length < polygon.length && next.length > 3
    ? straighten(next)
    : next;
}

/** 거의 한 줄에 놓인 꼭짓점을 없앤다 */
function flatten(polygon: Point[]): Point[] {
  const index = polygon.findIndex((p, i) => {
    const [a, b] = [polygon.at(i - 1), polygon[(i + 1) % polygon.length]];

    if (!a || !b) {
      return false;
    }

    const [x, y] = [b[0] - a[0], b[1] - a[1]];
    const length = Math.hypot(x, y) || 1;
    const along = ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / length;
    const off = Math.abs(x * (a[1] - p[1]) - (a[0] - p[0]) * y) / length;

    return along > 0 && along < length && off < 260 && length > 1500;
  });

  return index !== -1 && polygon.length > 4
    ? flatten(polygon.filter((_, i) => i !== index))
    : polygon;
}

/** 격자로 찾은 변을 도면에 그린 선 위로 옮긴다 */
function snapTo(polygon: Point[], lines: Line[]): Point[] {
  const edges = polygon.map((p, i) => {
    const q = polygon[(i + 1) % polygon.length] ?? p;
    const angle = (Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI) % Math.PI;
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const middle: Point = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const [line] = lines
      .filter((l) => between(l.angle, angle) < Math.max(0.06, 150 / length))
      .map((l) => {
        const [u, v] = turn(middle, -l.angle);
        const [a, b] = [turn(p, -l.angle)[0], turn(q, -l.angle)[0]];
        return {
          angle: l.angle,
          offset: l.offset,
          gap: Math.abs(v - l.offset),
          on:
            cover(l, Math.min(a, b, u - 1), Math.max(a, b, u + 1)) >
            (length > 600 ? 0.3 : 0.1),
        };
      })
      .filter((l) => l.on && l.gap < 220)
      .sort((a, b) => a.gap - b.gap);

    return line ?? { angle, offset: turn(middle, -angle)[1] };
  });

  return polygon.map((p, i): Point => {
    const [a, b] = [edges.at(i - 1), edges[i]];

    if (!a || !b || between(a.angle, b.angle) < 0.1) {
      return p;
    }

    // x·(-sinθ) + y·cosθ = 거리인 두 직선이 만나는 점
    const [s1, c1, s2, c2] = [
      -Math.sin(a.angle),
      Math.cos(a.angle),
      -Math.sin(b.angle),
      Math.cos(b.angle),
    ];
    const det = s1 * c2 - s2 * c1;
    const x = (a.offset * c2 - b.offset * c1) / det;
    const y = (s1 * b.offset - s2 * a.offset) / det;

    return Math.hypot(x - p[0], y - p[1]) < 400 ? [x, y] : p;
  });
}

function limits(list: number[]): [number, number] {
  let [low, high] = [Infinity, -Infinity];

  for (const v of list) {
    low = Math.min(low, v);
    high = Math.max(high, v);
  }

  return [low, high];
}

const isMat = (mark: string) => mark.startsWith('MF');

/** 부호가 있는 자리에서 기초 선과 바깥벽까지 채워 매트기초의 윤곽을 찾는다 */
function findMats(
  labels: Label[],
  lines: Line[],
  walls: Line[],
  points: number[],
  pads: Rect[],
  strips: Point[][],
) {
  const xs = points.filter((_, i) => i % 2 === 0);
  const ys = points.filter((_, i) => i % 2 === 1);
  const [x0, x1] = limits(xs);
  const [y0, y1] = limits(ys);
  const grid = new Grid(x0, y0, x1, y1);
  const seeds = labels.map((l) => grid.at(l.x, l.y));
  const all = grid.empty();
  grid.draw(all, [...lines, ...walls], DASH / 2);
  const outside = grid.empty();
  const { nx, ny } = grid;
  const borders = [
    Array.from({ length: nx }, (_, i) => i),
    Array.from({ length: nx }, (_, i) => (ny - 1) * nx + i),
    Array.from({ length: ny }, (_, j) => j * nx),
    Array.from({ length: ny }, (_, j) => j * nx + nx - 1),
  ];

  // 도면이 잘린 쪽에서는 매트 안까지 번지므로, 부호에 닿지 않는 쪽만 건물 밖으로 본다
  for (const border of borders) {
    const reached = grid.flood(border, all);

    if (!seeds.some((id) => reached[id])) {
      for (const [id, v] of reached.entries()) {
        outside[id] ||= v;
      }
    }
  }

  const wall = grid.empty();
  grid.draw(wall, lines, DASH / 2);

  for (const [id, v] of outside.entries()) {
    wall[id] ||= v;
  }

  for (const strip of strips) {
    grid.fill(wall, strip);
  }

  // 이보다 좁은 틈으로는 번지지 않게 막았다가, 채운 다음 되돌린다
  const thick = grid.grow(wall, NECK);
  const taken = grid.empty();

  return labels.flatMap((label, i) => {
    const seed = seeds[i] ?? -1;

    if (seed < 0 || taken[seed]) {
      return [];
    }

    const cells = grid.grow(grid.flood([seed], thick), NECK * 2, wall);

    // 기둥 밑 네모의 변에서 끊긴 자리를 메운다
    for (const { x, y, angle, width, length } of pads) {
      const near = box(x, y, angle, width + 500, length + 500);
      const edge = near.flatMap((p, j) => {
        const q = near[(j + 1) % near.length] ?? p;
        return [0.2, 0.35, 0.5, 0.65, 0.8].map((t) =>
          grid.at(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t),
        );
      });

      if (edge.filter((id) => cells[id]).length > 3) {
        grid.fill(cells, box(x, y, angle, width + 100, length + 100));
      }
    }

    for (const [id, v] of cells.entries()) {
      taken[id] ||= v;
    }

    const outline = snapTo(
      flatten(straighten(simplify(contour(cells, grid), CELL * 2.2))),
      [...lines, ...walls],
    );

    return outline.length > 3 ? [{ label, outline }] : [];
  });
}

/** 벽을 받치는 줄기초: 일람표 폭만큼 떨어진 두 선 사이로 벽이 지나가는 곳 */
function findStrips(width: number, lines: Line[], walls: Line[], pads: Rect[]) {
  return lines.flatMap((a) =>
    lines
      .filter(
        (b) =>
          b.angle === a.angle &&
          b.offset - a.offset > width - SLACK &&
          b.offset - a.offset < width + WIDER,
      )
      .flatMap((b) => {
        const blocked = pads.flatMap((p): Span[] => {
          const [u, v] = turn([p.x, p.y], -a.angle);
          const side = between(p.angle, a.angle) < 0.1 ? p.width : p.length;
          return v > a.offset - 300 && v < b.offset + 300
            ? [[u - side / 2, u + side / 2]]
            : [];
        });

        return a.spans.flatMap((s) =>
          b.spans.flatMap((t) => {
            let free: Span[] = [[Math.max(s[0], t[0]), Math.min(s[1], t[1])]];

            for (const [lo, hi] of blocked) {
              free = free.flatMap(([p, q]): Span[] => [
                [p, Math.min(q, lo)],
                [Math.max(p, hi), q],
              ]);
            }

            return free
              .filter(
                ([p, q]) =>
                  q - p > 700 &&
                  walls.some(
                    (w) =>
                      w.angle === a.angle &&
                      w.offset > a.offset + 100 &&
                      w.offset < b.offset - 100 &&
                      cover(w, p, q) > 0.4,
                  ),
              )
              .map(([p, q]) => {
                const [x, y] = turn(
                  [(p + q) / 2, (a.offset + b.offset) / 2],
                  a.angle,
                );
                // 세로가 길이 방향이다
                return {
                  x,
                  y,
                  angle: a.angle - Math.PI / 2,
                  width: Math.round(b.offset - a.offset),
                  length: q - p,
                };
              });
          }),
        );
      }),
  );
}

const pilesIn = (outline: Point[], piles: Point[]) =>
  piles.filter((p) => inPolygon(p, outline));

/** 평면도에서 기초를 모두 찾는다 */
export function findBases(
  { text, base, wall }: Floorplan,
  rows: BaseRow[],
): { bases: Base[]; missing: string[]; unknown: string[]; mats: MatRow[] } {
  if (!base) {
    return { bases: [], missing: [], unknown: [], mats: [] };
  }

  const labels = text
    .filter(([s]) => isBaseMark(s))
    .map(({ 0: s, 1: x, 2: y, 5: angle }): Label => ({
      mark: s.trim().toUpperCase(),
      x,
      y,
      angle: (angle * Math.PI) / 180,
    }));
  const angles = directions([...base.line, ...wall]);
  const lines = mergeLines(base.line, angles);
  const walls = mergeLines(wall, angles);
  const known = (mark: string) =>
    rows.some((r) => r.mark === mark) ||
    base.mats.some((m) => m.marks.includes(mark));
  // 부호가 도면에 없는 칸은 찾지 않는다. 매트 안 기둥 밑은 부호 없이 그려져 있다
  const pads = rows.filter(
    (r) =>
      r.kind === 'mat' ||
      (r.kind === 'pad' && labels.some((l) => l.mark === r.mark)),
  );
  const sizes = new Map(pads.map((r) => [`${r.width},${r.length}`, r]));
  const rects = [...sizes.values()]
    .flatMap((r) => findRects(lines, r.width, r.length))
    .sort((a, b) => a.error - b.error)
    .filter(
      (r, i, all) =>
        !all.slice(0, i).some((o) => Math.hypot(o.x - r.x, o.y - r.y) < 250),
    );
  const fits = (r: Rect, row: BaseRow) =>
    Math.abs(r.width - row.width) < 1 &&
    (!row.length || Math.abs(r.length - row.length) < 1);

  // 부호와 가장 가까운 같은 크기의 네모부터 짝을 짓는다
  const owner = new Map<Rect, Label>();
  const used = new Set<Label>();
  const pairs = labels
    .flatMap((label) => {
      const row = pads.find((r) => r.mark === label.mark);
      return row
        ? rects
            .filter((r) => fits(r, row))
            .map((rect) => ({
              label,
              rect,
              gap: Math.hypot(rect.x - label.x, rect.y - label.y),
            }))
        : [];
    })
    .filter((p) => p.gap < 4500)
    .sort((a, b) => a.gap - b.gap);

  for (const { label, rect } of pairs) {
    if (!owner.has(rect) && !used.has(label)) {
      owner.set(rect, label);
      used.add(label);
    }
  }

  const found: Base[] = [];
  const strips = rows.filter(
    (r) => r.kind === 'strip' && labels.some((l) => l.mark === r.mark),
  );

  for (const width of new Set(strips.map((r) => r.width))) {
    for (const s of findStrips(width, lines, walls, rects)) {
      const [label] = labels
        .filter((l) =>
          strips.some((r) => r.mark === l.mark && r.width === width),
        )
        .sort(
          (a, b) =>
            Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y),
        );

      if (label) {
        const outline = box(s.x, s.y, s.angle, s.width, s.length);
        used.add(label);
        found.push({
          ...s,
          mark: label.mark,
          marked: true,
          kind: 'strip',
          outline,
          piles: pilesIn(outline, base.piles),
        });
      }
    }
  }

  const mats = findMats(
    labels.filter((l) => isMat(l.mark)),
    lines,
    walls,
    [...base.line, ...wall],
    rects.filter((r) => !owner.has(r)),
    found.map((b) => b.outline),
  );
  const bases: Base[] = mats.map(({ label, outline }) => ({
    mark: label.mark,
    marked: true,
    kind: 'mat',
    x: label.x,
    y: label.y,
    angle: label.angle,
    width: 0,
    length: 0,
    outline,
    piles: pilesIn(outline, base.piles),
  }));

  for (const rect of rects) {
    const outline = box(rect.x, rect.y, rect.angle, rect.width, rect.length);
    const label = owner.get(rect);
    const near = box(
      rect.x,
      rect.y,
      rect.angle,
      rect.width + 300,
      rect.length + 300,
    );
    // 매트의 기둥 밑은 부호 없이 네모만 그려져 있다. 매트 가장자리에 걸친 것도 있다
    const inner =
      !label &&
      mats.some(
        (m) =>
          near.some((p) => inPolygon(p, m.outline)) ||
          inPolygon([rect.x, rect.y], m.outline),
      );
    const row = pads.find(
      (r) =>
        fits(rect, r) &&
        (label ? r.mark === label.mark : (r.kind === 'mat') === inner),
    );

    if (row) {
      bases.push({
        mark: row.mark,
        marked: Boolean(label) || inner,
        kind: inner ? 'inner' : 'pad',
        x: rect.x,
        y: rect.y,
        angle: rect.angle,
        width: rect.width,
        length: rect.length,
        outline,
        piles: pilesIn(outline, base.piles),
      });
    }
  }

  bases.push(...found);

  return {
    bases,
    missing: labels
      .filter((l) => known(l.mark) && !isMat(l.mark) && !used.has(l))
      .map((l) => l.mark),
    unknown: [
      ...new Set(labels.map((l) => l.mark).filter((m) => !known(m))),
    ].filter((m) => m !== INNER_MARK),
    mats: base.mats,
  };
}
