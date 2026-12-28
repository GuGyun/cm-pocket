import { floorRange, parseFloors } from '~/lib/wall3d/floors';
import type {
  Column,
  ColumnRow,
  Floorplan,
  Label,
  Segment,
  Sheet,
} from '~/lib/wall3d/types';

// 기둥 부호 앞에 층을 붙여 적기도 한다: "-1~2 AC1"은 지하 1층~2층, "-2 AC1"은 지하 2층
const MARK =
  /^(?:(?<floors>(?:-|B)?\d+(?:F|층)?(?:~(?:-|B)?\d+(?:F|층)?)?)\s*)?(?<mark>[A-Z]{0,2}C\d+[A-Z]?)$/iu;
const MAIN = /^\d+-S?H?DS?\d+$/iu;
const TIE = /^(?:\d+-)?S?H?DS?\d+@\d+$/iu;

function parseColumnMark(text: string) {
  const found = MARK.exec(text.replaceAll(/[〜∼⁓～]/gu, '~').trim())?.groups;

  if (!found?.mark) {
    return;
  }

  return {
    mark: found.mark.toUpperCase(),
    floors: parseFloors((found.floors ?? '').replaceAll('-', 'B')),
  };
}

export const compact = (label: Label) =>
  label.s.replaceAll(' ', '').toUpperCase();
const middle = (a: number, b: number) => (a + b) / 2;

export interface Dot {
  x: number;
  y: number;
  size: number;
}

/** 서로 맞닿은 짧은 선을 한 덩어리로 묶어 둥근 점(주근)만 돌려준다 */
export function dotsOf(segments: Segment[], limit: number): Dot[] {
  const cell = limit / 12;
  const grid = new Map<string, number>();
  const parent: number[] = [];
  const boxes: [number, number, number, number][] = [];
  const root = (i: number): number => {
    let at = i;

    while (parent[at] !== at) {
      at = parent[at] ?? at;
    }

    return at;
  };

  for (const [x0, y0, x1, y1] of segments) {
    if (Math.hypot(x1 - x0, y1 - y0) > limit) {
      continue;
    }

    const id = parent.length;
    parent.push(id);
    boxes.push([
      Math.min(x0, x1),
      Math.min(y0, y1),
      Math.max(x0, x1),
      Math.max(y0, y1),
    ]);

    for (const [x, y] of [
      [x0, y0],
      [x1, y1],
    ] as const) {
      const [cx, cy] = [Math.round(x / cell), Math.round(y / cell)];

      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const other = grid.get(`${cx + i},${cy + j}`);

          if (other !== undefined) {
            parent[root(other)] = root(id);
          }
        }
      }

      grid.set(`${cx},${cy}`, id);
    }
  }

  const groups = new Map<number, [number, number, number, number]>();

  for (const [i, b] of boxes.entries()) {
    const key = root(i);
    const g = groups.get(key) ?? [...b];
    groups.set(key, [
      Math.min(g[0], b[0]),
      Math.min(g[1], b[1]),
      Math.max(g[2], b[2]),
      Math.max(g[3], b[3]),
    ]);
  }

  return [...groups.values()].flatMap(([x0, y0, x1, y1]) => {
    const [w, h] = [x1 - x0, y1 - y0];

    return w > 0 && h > 0 && w / h > 0.7 && w / h < 1.4 && w < limit
      ? [{ x: middle(x0, x1), y: middle(y0, y1), size: Math.max(w, h) }]
      : [];
  });
}

/** 개수만 알 때 긴 변에 더 많이 나누어 둘레에 고르게 놓는다 */
function evenly(count: number, width: number, height: number) {
  const along = Math.max(
    2,
    Math.round(((count / 2) * width) / (width + height)) + 1,
  );
  const nx = Math.min(along, count / 2);
  const ny = Math.max(2, count / 2 - nx + 2);
  const bars: ColumnRow['bars'] = [];

  for (let i = 0; i < nx; i++) {
    bars.push([i / (nx - 1), 0], [i / (nx - 1), 1]);
  }

  for (let i = 1; i < ny - 1; i++) {
    bars.push([0, i / (ny - 1)], [1, i / (ny - 1)]);
  }

  return bars;
}

const snap = (v: number) => Math.round(v * 1000) / 1000;

const unique = (values: Set<number>) =>
  [...values]
    .sort((a, b) => a - b)
    .filter((v, i, all) => !i || v - (all[i - 1] ?? 0) > 0.03);

/** 칸 안의 단면 그림에서 주근과 보조 띠철근의 배치를 읽는다 */
function readSection(segments: Segment[], count: number, size: number) {
  for (const layer of new Set(segments.map((s) => s[4]))) {
    const dots = dotsOf(
      segments.filter((s) => s[4] === layer),
      size,
    );
    const largest = Math.max(0, ...dots.map((d) => d.size));
    const main = dots.filter((d) => d.size > largest * 0.8);

    if (main.length !== count) {
      continue;
    }

    const x0 = Math.min(...main.map((d) => d.x));
    const x1 = Math.max(...main.map((d) => d.x));
    const y0 = Math.min(...main.map((d) => d.y));
    const y1 = Math.max(...main.map((d) => d.y));
    const [w, h] = [x1 - x0, y1 - y0];

    if (w < largest || h < largest) {
      continue;
    }

    const bars = main.map((d): [number, number] => [
      snap((d.x - x0) / w),
      snap((d.y - y0) / h),
    ]);
    const cross = { x: new Set<number>(), y: new Set<number>() };

    // 바깥 주근 사이를 가로지르는 선이 보조 띠철근이다. 바로 옆 주근에 건다
    for (const [sx, sy, ex, ey, name] of segments) {
      const flat = Math.abs(sy - ey) < largest * 0.05;
      const upright = Math.abs(sx - ex) < largest * 0.05;

      if (name === layer || flat === upright) {
        continue;
      }

      const [lo, hi, a, b] = flat
        ? [Math.min(sx, ex), Math.max(sx, ex), x0, x1]
        : [Math.min(sy, ey), Math.max(sy, ey), y0, y1];

      if (
        lo > a + largest / 2 ||
        hi < b - largest / 2 ||
        hi - lo > (b - a) * 1.3
      ) {
        continue;
      }

      const [at, from, span] = flat ? [sy, y0, h] : [sx, x0, w];
      const near = bars
        .map((bar) => bar[flat ? 1 : 0])
        .filter((v) => v > 0.01 && v < 0.99)
        .find((v) => Math.abs(from + v * span - at) < largest);

      if (near !== undefined) {
        cross[flat ? 'y' : 'x'].add(near);
      }
    }

    return { bars, cross: { x: unique(cross.x), y: unique(cross.y) } };
  }
}

export const pretty = (bar: string) =>
  bar.replace('@', ' @').replace('-', ' - ');

/** 기둥일람표에서 부호별 단면, 주근, 띠철근을 읽는다 */
export function parseColumns(sheet: Sheet): {
  rows: ColumnRow[];
  bad: string[];
} {
  const rows: ColumnRow[] = [];
  const bad: string[] = [];
  const flat = sheet.labels.filter((l) => Math.abs(l.angle) < 5);
  const mains = flat.filter((l) => MAIN.test(compact(l)));
  const ties = flat.filter((l) => TIE.test(compact(l)));

  if (!mains.length || !ties.length) {
    return { rows, bad };
  }

  const heads = flat.flatMap((label) => {
    const found = parseColumnMark(label.s);
    return found ? [{ label, ...found }] : [];
  });

  for (const { label: head, mark, floors } of heads) {
    // 부호 바로 아래 칸의 주근. 같은 줄 옆 칸과의 가운데가 칸의 경계다
    const [main] = mains
      .filter((l) => l.y > head.y + head.h && Math.abs(l.x - head.x) < head.w)
      .sort((a, b) => a.y - b.y);

    if (!main) {
      continue;
    }

    const row = mains.filter((l) => Math.abs(l.y - main.y) < head.h);
    const pitch = Math.min(
      ...row.filter((l) => l !== main).map((l) => Math.abs(l.x - main.x)),
      head.w * 6,
    );
    const inCell = (x: number) => Math.abs(x - head.x) < pitch / 2;
    const [end, center] = ties
      .filter((l) => inCell(l.x) && l.y > main.y && l.y < main.y + head.h * 8)
      .sort((a, b) => a.y - b.y);
    const sizes = sheet.labels.filter(
      (l) =>
        inCell(l.x) &&
        l.y > head.y &&
        l.y < main.y &&
        /^\d{3,4}$/u.test(compact(l)),
    );
    const width = Number(sizes.find((l) => Math.abs(l.angle) < 5)?.s);
    const height = Number(
      sizes.find((l) => Math.abs(Math.abs(l.angle) - 90) < 5)?.s,
    );

    if (!end || !width || !height) {
      bad.push(head.s);
      continue;
    }

    const count = Number(compact(main).split('-')[0]);
    const section = readSection(
      sheet.segments.filter(
        ([x0, y0, x1, y1]) =>
          inCell(x0) &&
          inCell(x1) &&
          Math.min(y0, y1) > head.y + head.h &&
          Math.max(y0, y1) < main.y - head.h / 2,
      ),
      count,
      head.h * 1.5,
    );

    rows.push({
      mark,
      from: floors?.[0] ?? -99,
      to: floors?.[1] ?? 99,
      floors: floors ? floorRange(...floors) : '층 표기 없음',
      width,
      height,
      main: pretty(compact(main)),
      end: pretty(compact(end)),
      middle: pretty(compact(center ?? end)),
      bars: section?.bars ?? evenly(count, width, height),
      cross: section?.cross ?? { x: [], y: [] },
      drawn: Boolean(section),
      source: sheet.name,
    });
  }

  return { rows, bad };
}

export const columnRowFor = (rows: ColumnRow[], mark: string, floor: number) =>
  rows.find((r) => r.mark === mark && r.from <= floor && r.to >= floor);

/** 같은 줄에 놓인 선을 모아 어디까지 그려져 있는지 재는 표 */
export function edgeLines(points: number[][], from: 0 | 1) {
  const lines = new Map<number, [number, number][]>();
  const other = from ? 0 : 1;

  for (const p of points) {
    const at = p[from] ?? 0;

    if (Math.abs(at - (p[from + 2] ?? 0)) <= 3) {
      const span: [number, number] = [
        Math.min(p[other] ?? 0, p[other + 2] ?? 0),
        Math.max(p[other] ?? 0, p[other + 2] ?? 0),
      ];
      lines.set(at, [...(lines.get(at) ?? []), span]);
    }
  }

  const at = [...lines.keys()].sort((a, b) => a - b);

  return {
    at,
    /** at에서 a~b 구간 중 선이 그려진 비율 */
    cover(value: number, a: number, b: number) {
      const spans = at
        .filter((v) => Math.abs(v - value) <= 6)
        .flatMap((v) => lines.get(v) ?? [])
        .map(([s, e]) => [Math.max(s, a), Math.min(e, b)] as const)
        .filter(([s, e]) => e > s)
        .sort((s, e) => s[0] - e[0]);
      let end = a;
      let sum = 0;

      for (const [s, e] of spans) {
        sum += Math.max(0, e - Math.max(s, end));
        end = Math.max(end, e);
      }

      return sum / (b - a);
    },
  };
}

const pairs = (at: number[], size: number) =>
  at.flatMap((a) =>
    at.filter((b) => Math.abs(b - a - size) <= 12).map((b) => [a, b]),
  );

/** 부호 둘레에서 일람표 단면과 크기가 같은 사각형을 찾는다 */
function nearby(
  floorplan: Floorplan,
  [x, y]: [number, number],
  row: ColumnRow,
) {
  const reach = 2200;
  const near: number[][] = [];
  const concrete: number[][] = [];

  for (const list of [floorplan.wall, floorplan.line]) {
    for (let i = 0; i < list.length; i += 4) {
      const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = list.slice(i, i + 4);

      if (
        Math.max(x0, x1) > x - reach &&
        Math.min(x0, x1) < x + reach &&
        Math.max(y0, y1) > y - reach &&
        Math.min(y0, y1) < y + reach &&
        (Math.abs(x0 - x1) <= 3 || Math.abs(y0 - y1) <= 3)
      ) {
        near.push([x0, y0, x1, y1]);

        if (list === floorplan.wall) {
          concrete.push([x0, y0, x1, y1]);
        }
      }
    }
  }

  const upright = edgeLines(near, 0);
  const flat = edgeLines(near, 1);
  const solid = [edgeLines(concrete, 0), edgeLines(concrete, 1)] as const;
  const found: { column: Column; score: number }[] = [];

  for (const turned of row.width === row.height ? [false] : [false, true]) {
    const [w, h] = turned ? [row.height, row.width] : [row.width, row.height];

    for (const [x0 = 0, x1 = 0] of pairs(upright.at, w)) {
      for (const [y0 = 0, y1 = 0] of pairs(flat.at, h)) {
        const sides = [
          upright.cover(x0, y0, y1),
          upright.cover(x1, y0, y1),
          flat.cover(y0, x0, x1),
          flat.cover(y1, x0, x1),
        ];
        const away = Math.hypot(
          Math.max(x0 - x, 0, x - x1),
          Math.max(y0 - y, 0, y - y1),
        );
        // 벽이나 보가 붙은 면은 선이 끊기므로 네 면의 평균으로 본다
        const drawn = sides.reduce((sum, s) => sum + s, 0) / 4;
        // 보나 마감선보다 콘크리트 윤곽 레이어의 선을 믿는다
        const sure =
          (solid[0].cover(x0, y0, y1) +
            solid[0].cover(x1, y0, y1) +
            solid[1].cover(y0, x0, x1) +
            solid[1].cover(y1, x0, x1)) /
          4;

        if (Math.min(...sides) > 0.05 && drawn > 0.45) {
          found.push({
            score: (drawn + 2 * sure) / 3 - away / 2000,
            column: {
              mark: row.mark,
              x: middle(x0, x1),
              y: middle(y0, y1),
              width: w,
              height: h,
              turned,
            },
          });
        }
      }
    }
  }

  return found.sort((a, b) => b.score - a.score);
}

/** 평면도의 기둥 부호마다 기둥 위치를 찾는다. 못 찾은 부호는 missing, 일람표에 없는 부호는 unknown */
export function findColumns(
  floorplan: Floorplan,
  rows: ColumnRow[],
  floor: number,
) {
  const seen = new Set<string>();
  const unknown = new Set<string>();
  const wanted: {
    mark: string;
    options: ReturnType<typeof nearby>;
  }[] = [];

  for (const [text, x, y] of floorplan.text) {
    const found = parseColumnMark(text);
    const key = `${found?.mark} ${Math.round(x / 50)},${Math.round(y / 50)}`;

    if (
      !found ||
      seen.has(key) ||
      (found.floors && (found.floors[0] > floor || found.floors[1] < floor))
    ) {
      continue;
    }

    seen.add(key);
    const row = columnRowFor(rows, found.mark, floor);

    if (row) {
      wanted.push({
        mark: found.mark,
        options: nearby(floorplan, [x, y], row),
      });
    } else {
      unknown.add(found.mark);
    }
  }

  const columns: Column[] = [];
  const missing: string[] = [];

  // 확실한 기둥부터 자리를 잡아 한 기둥에 부호가 둘 붙지 않게 한다
  for (const { mark, options } of wanted.sort(
    (a, b) => (b.options[0]?.score ?? -9) - (a.options[0]?.score ?? -9),
  )) {
    const spot = options.find(({ column: c }) =>
      columns.every(
        (o) =>
          Math.abs(o.x - c.x) > (o.width + c.width) / 2 - 60 ||
          Math.abs(o.y - c.y) > (o.height + c.height) / 2 - 60,
      ),
    );

    if (spot) {
      columns.push(spot.column);
    } else {
      missing.push(mark);
    }
  }

  return { columns, missing, unknown: [...unknown] };
}
