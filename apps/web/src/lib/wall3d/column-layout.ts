import { columnRowFor } from '~/lib/wall3d/columns';
import type { Params } from '~/lib/wall3d/layout';
import { diameters } from '~/lib/wall3d/layout';
import type { Column, ColumnRow, Wall } from '~/lib/wall3d/types';

// 기둥 하나의 철근 위치 계산. 단위 mm. 평면 좌표는 기둥 가운데가 0이다

export interface PlacedColumn extends Column {
  id: number;
  name: string;
  row: ColumnRow;
}

type Point = [number, number];

interface TieSet {
  kind: 'hoop' | 'cross';
  path: Point[];
  levels: number[];
}

export interface ColumnLayout {
  main: { size: number; d: number; bars: Point[] };
  tie: { size: number; d: number; end: number; middle: number };
  ties: TieSet[];
  /** 띠철근을 놓는 높이 */
  levels: number[];
  /** 상·하단부 길이. 전 높이 간격이 같으면 0 */
  zone: number;
  /** 이웃한 주근 사이 순간격의 최댓값 */
  gap: number;
}

/** "HDS10 @150", "18 - HDS22"의 지름과 간격 */
function parseColumnBar(text: string) {
  const size = Number(/D\D?(?<size>\d+)/u.exec(text)?.groups?.size ?? 10);
  const spacing = Number(/@(?<at>\d+)/u.exec(text)?.groups?.at ?? 0);

  return { size, d: diameters[size] ?? size, spacing };
}

export function placeColumns(
  columns: Column[],
  rows: ColumnRow[],
  floor: number,
  firstId: number,
): PlacedColumn[] {
  const seen = new Map<string, number>();
  const sorted = [...columns].sort((a, b) => a.y - b.y || a.x - b.x);

  return sorted.flatMap((column, i): PlacedColumn[] => {
    const row = columnRowFor(rows, column.mark, floor);
    const n = (seen.get(column.mark) ?? 0) + 1;
    const same = columns.filter((c) => c.mark === column.mark).length;
    seen.set(column.mark, n);

    return row
      ? [
          {
            ...column,
            id: firstId + i,
            name: column.mark + (same > 1 ? ` (${n}번째)` : ''),
            row,
          },
        ]
      : [];
  });
}

/** 기둥 안까지 그려진 벽 끝을 기둥 면에서 끊는다 */
export function trimWalls(walls: Wall[], columns: Column[]): Wall[] {
  return walls.map((wall) => {
    let { u0, u1 } = wall;

    for (const c of columns) {
      const [at, across, along, wide] =
        wall.axis === 'h'
          ? [c.x, c.y, c.width / 2, c.height / 2]
          : [c.y, c.x, c.height / 2, c.width / 2];

      if (Math.abs(wall.c - across) + wall.measured / 2 > wide + 30) {
        continue;
      }

      if (u0 > at - along - 30 && u0 < at + along && u1 > at + along + 100) {
        u0 = at + along;
      }

      if (u1 < at + along + 30 && u1 > at - along && u0 < at - along - 100) {
        u1 = at - along;
      }
    }

    return { ...wall, u0, u1 };
  });
}

/** 상·하단부와 중앙부 간격에 맞춘 띠철근 높이. 첫 띠철근은 접합면에서 간격의 절반 (구조일반사항 4.3) */
function tieLevels(clear: number, end: number, middle: number, zone: number) {
  const levels: number[] = [];
  const top = clear - end / 2;

  if (!end || !middle) {
    return levels;
  }

  for (let z = end / 2; z < top - 1;) {
    levels.push(z);
    z += z + middle > zone && z < clear - zone - middle ? middle : end;
  }

  levels.push(top);

  return levels;
}

/** 0~1 비율을 가운데가 0인 좌표로 바꾼다 */
const at = (f: number, half: number) => (f * 2 - 1) * half;

export function layoutColumn(
  column: PlacedColumn,
  params: Params,
): ColumnLayout {
  const { row, width, height, turned } = column;
  const main = parseColumnBar(row.main);
  const tie = parseColumnBar(row.end);
  const middle = parseColumnBar(row.middle).spacing;
  const clear = params.height - params.slab;
  const cover = params.columnCover;
  // 띠철근 중심과 바깥 주근 중심
  const [hx, hy] = [
    width / 2 - cover - tie.d / 2,
    height / 2 - cover - tie.d / 2,
  ];
  const inset = (tie.d + main.d) / 2;
  const [bx, by] = [hx - inset, hy - inset];
  const turn = ([x, y]: Point): Point => (turned ? [1 - y, x] : [x, y]);
  const bars = row.bars.map((bar): Point => {
    const [x, y] = turn(bar);
    return [at(x, bx), at(y, by)];
  });
  const upright = turned ? row.cross.y.map((f) => 1 - f) : row.cross.x;
  const flat = turned ? row.cross.x : row.cross.y;

  // 4.2.1의 단부 구간: 순경간의 1/6, 단면 최대치수, 450mm 중 최댓값
  const zone =
    tie.spacing === middle ? 0 : Math.max(clear / 6, width, height, 450);
  const levels = tieLevels(clear, tie.spacing, middle, zone);

  // 135° 내진갈고리의 여유길이는 6db, 75mm 이상
  const slant = Math.SQRT1_2 * Math.max(6 * tie.d, 75);
  const wrap = main.d + tie.d;
  const hoop: Point[] = [
    [hx - wrap - slant, slant - hy],
    [hx - wrap, -hy],
    [hx, -hy],
    [hx, hy],
    [-hx, hy],
    [-hx, -hy],
    [hx, -hy],
    [hx, wrap - hy],
    [hx - slant, wrap - hy + slant],
  ];
  const lift = (up: number) => levels.map((z) => z + up * tie.d);
  // 후프철근의 갈고리는 위아래로 번갈아 반대쪽 모서리에 둔다 (4.3)
  const ties: TieSet[] = [
    { kind: 'hoop', path: hoop, levels: levels.filter((_, i) => i % 2 === 0) },
    {
      kind: 'hoop',
      path: hoop.map(([x, y]): Point => [-x, -y]),
      levels: levels.filter((_, i) => i % 2 === 1),
    },
  ];
  // 보조 띠철근은 주근 옆을 지나 양 끝에서 그 주근을 감는다
  const crossTie = (f: number, half: number, end: number) => {
    const bar = at(f, half);
    const inner = bar > 0 ? -1 : 1;
    const line = bar + (inner * wrap) / 2;
    const back = line - inner * wrap;
    return [
      [back - inner * slant, slant - end],
      [back, -end],
      [line, -end],
      [line, end],
      [back, end],
      [back - inner * slant, end - slant],
    ] satisfies Point[];
  };

  for (const f of upright) {
    ties.push({ kind: 'cross', path: crossTie(f, bx, hy), levels: lift(1) });
  }

  for (const f of flat) {
    ties.push({
      kind: 'cross',
      path: crossTie(f, by, hx).map(([a, b]): Point => [b, a]),
      levels: lift(2),
    });
  }

  const gaps = [
    bars.filter(([, y]) => Math.abs(y + by) < 5).map(([x]) => x),
    bars.filter(([x]) => Math.abs(x + bx) < 5).map(([, y]) => y),
  ].flatMap((line) =>
    line
      .sort((a, b) => a - b)
      .slice(1)
      .map((v, i) => v - (line[i] ?? v) - main.d),
  );

  return {
    main: { size: main.size, d: main.d, bars },
    tie: { size: tie.size, d: tie.d, end: tie.spacing, middle },
    ties,
    levels,
    zone,
    gap: Math.max(0, ...gaps),
  };
}
