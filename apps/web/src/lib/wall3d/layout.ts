import { members, siteGrade, straight } from '~/lib/rebar';
import type { Row, Wall } from '~/lib/wall3d/types';

// 벽 하나의 철근 위치 계산. 단위 mm.
// u = 벽 길이 방향, t = 두께 방향(가운데가 0), z = 높이

export interface Params {
  /** 층고, 상부 슬래브 두께, 피복 */
  height: number;
  slab: number;
  cover: number;
  columnCover: number;
  beamCover: number;
  /** 기초의 바닥·옆면 피복과 윗면 피복 */
  baseCover: number;
  baseTop: number;
  layers: 1 | 2;
  outer: 'h' | 'v';
}

export type EndKind = 'free' | 'tee' | 'corner' | 'through';

interface End {
  kind: EndKind;
  mate?: Placed;
}

/** 화면에 놓을 벽. row가 없으면 일람표에서 찾지 못한 벽이다 */
export interface Placed extends Wall {
  id: number;
  name: string;
  thickness: number;
  row?: Row;
  ends: [End, End];
}

export interface Bar {
  at: number;
  d: number;
}

type Path = [number, number][];

interface UBar {
  end: 0 | 1;
  mate?: Placed;
  /** 모서리에서 두 벽의 간격이 같아 한 단씩 거르는지 */
  alternate: boolean;
  spacing: number;
  levels: number[];
  path: Path;
}

interface Ties {
  /** 수직 간격과 그 근거 세 값 */
  spacing: number;
  limits: [number, number, number];
  gap: number;
  every: 1 | 2;
  d: number;
  levels: number[];
  paths: Path[];
}

export interface Layout {
  length: number;
  layers: number;
  vertical: Bar[];
  horizontal: Bar[];
  /** 두께 방향 위치: [수직근, 수평근] */
  faces: [number, number][];
  /** 간격을 재는 수직근의 처음과 끝 번호 (교차부 바깥쪽 철근은 뺀다) */
  core: [number, number];
  ubars: UBar[];
  /** 곧은 수평근 없이 U형 2개를 마주 겹치는 벽 */
  short: boolean;
  lap: number;
  leg: number;
  ties?: Ties;
}

export const diameters: Record<string, number> = {
  10: 9.53,
  13: 12.7,
  16: 15.9,
  19: 19.1,
  22: 22.2,
  25: 25.4,
};

/** "HD10 @300"은 간격, "8 - HD10"은 벽 전체 개수 */
export function parseBar(text: string) {
  const count = /^(?<n>\d+)\s*-\s*\D*(?<d>\d+)/u.exec(text)?.groups;
  const spaced = /D(?<d>\d+)\s*@(?<s>\d+)/u.exec(text)?.groups;
  const size = Number(count?.d ?? spaced?.d ?? 10);

  return {
    size,
    d: diameters[size] ?? size,
    count: count ? Number(count.n) : 0,
    spacing: Number(spaced?.s ?? 0),
  };
}

export const isTied = (wall: Placed) => wall.row?.h.includes('(*)') ?? false;

// 구조일반사항 1.5.2 표의 슬래브·벽체 B급 이음길이
function lapLength(size: number) {
  const wall = members.find((m) => m.name === '벽체');

  return wall
    ? straight(wall, false, size, Number(siteGrade(size).slice(2)), wall.fck)
        .lap.value
    : 0;
}

/**
 * 벽 끝의 형태 (구조일반사항 5.2). 도면에서 읽은 벽 윤곽끼리의 관계로 정한다.
 * free 일자형(5.2.1), tee T형(5.2.2), corner 모서리(5.2.3), through 같은 줄로 이어짐
 */
function endOf(wall: Placed, sign: -1 | 1, walls: Placed[]): End {
  const reach = 75;
  const u = sign < 0 ? wall.u0 : wall.u1;
  const a = wall.c - wall.measured / 2;
  const b = wall.c + wall.measured / 2;
  const next = walls.find(
    (r) =>
      r !== wall &&
      r.axis === wall.axis &&
      Math.abs(r.c - wall.c) < 62 &&
      (sign > 0
        ? r.u0 < u + 200 && r.u1 > u + 300
        : r.u1 > u - 200 && r.u0 < u - 300),
  );

  if (next) {
    return { kind: 'through', mate: next };
  }

  const crossing = walls.filter(
    (r) =>
      r.axis !== wall.axis &&
      Math.abs(r.c + (sign * r.measured) / 2 - u) < reach &&
      r.u0 < b + reach &&
      r.u1 > a - reach,
  );
  const before = crossing.find((r) => r.u0 < a - 100);
  const after = crossing.find((r) => r.u1 > b + 100);
  const mate = before ?? after;

  if (!mate) {
    return { kind: 'free' };
  }

  return { kind: before && after ? 'tee' : 'corner', mate };
}

export function placeWalls(
  walls: Wall[],
  rowOf: (mark: string) => Row | undefined,
): Placed[] {
  const total = new Map<string, number>();
  const seen = new Map<string, number>();

  for (const { mark } of walls) {
    total.set(mark, (total.get(mark) ?? 0) + 1);
  }

  const placed = walls.map((wall, id): Placed => {
    const n = (seen.get(wall.mark) ?? 0) + 1;
    const row = wall.mark ? rowOf(wall.mark) : undefined;
    seen.set(wall.mark, n);

    return {
      ...wall,
      id,
      name:
        (wall.mark || '부호 없는 벽') +
        ((total.get(wall.mark) ?? 0) > 1 ? ` (${n}번째)` : ''),
      thickness: row?.thickness ?? Math.round(wall.measured / 10) * 10,
      row,
      ends: [{ kind: 'free' }, { kind: 'free' }],
    };
  });

  for (const wall of placed) {
    wall.ends = [endOf(wall, -1, placed), endOf(wall, 1, placed)];
  }

  // 한쪽으로만 가는 벽이라도 그 벽이 같은 줄로 이어지면 T형이다
  for (const wall of placed) {
    for (const end of wall.ends) {
      const { mate } = end;

      if (
        end.kind === 'corner' &&
        mate?.ends.some(
          (e, k) =>
            e.kind === 'through' &&
            Math.abs((k ? mate.u1 : mate.u0) - wall.c) < wall.measured / 2 + 75,
        )
      ) {
        end.kind = 'tee';
      }
    }
  }

  return placed;
}

const spacingOf = (wall: Placed) =>
  wall.row ? parseBar(wall.row.h).spacing : 0;

// 5.3.7(1): 길이 1m 이하이고 양 끝이 막힌 벽
const isShort = (wall: Placed) =>
  wall.u1 - wall.u0 <= 1000 && wall.ends.every((e) => e.kind !== 'through');

/** start부터 end까지 수직근을 놓는다. 끝에는 항상 하나를 둔다 */
function spread(
  bar: ReturnType<typeof parseBar>,
  layers: number,
  start: number,
  end: number,
) {
  const bars: Bar[] = [];

  if (bar.count) {
    const n = Math.max(1, Math.round(bar.count / layers));

    for (let i = 0; i < n; i++) {
      const at =
        n > 1 ? start + ((end - start) * i) / (n - 1) : (start + end) / 2;
      bars.push({ at, d: bar.d });
    }
  } else {
    // 도면 읽기 오차 20mm 이내로 남는 마지막 칸은 한 칸으로 본다
    for (let at = start; bar.spacing && at < end - 21; at += bar.spacing) {
      bars.push({ at, d: bar.d });
    }

    bars.push({ at: end, d: bar.d });
  }

  return bars;
}

/** 단부 U형 철근. 수평근 바로 위에 얹고 양다리를 수평근과 B급 이음길이만큼 겹친다 */
function uBars(
  wall: Placed,
  length: number,
  cover: number,
  face: number,
  horizontal: Bar[],
  d: number,
  leg: number,
): UBar[] {
  const short = isShort(wall);
  const near = cover + d / 2;
  const spacing = spacingOf(wall);

  return wall.ends.flatMap((end, k): UBar[] => {
    if (end.kind === 'through') {
      return [];
    }

    const { mate } = end;
    // 5.2.3: 두 방향의 수평근 간격이 같으면 한 단씩 걸러서 넣는다
    const alternate =
      !short &&
      end.kind === 'corner' &&
      spacing > 0 &&
      mate?.row !== undefined &&
      !isShort(mate) &&
      spacingOf(mate) === spacing &&
      mate.ends.some((e) => e.kind === 'corner' && e.mate === wall);
    const turn = alternate && mate && wall.id > mate.id ? 1 : 0;
    const at = (u: number) => (k ? length - u : u);

    return [
      {
        end: k ? 1 : 0,
        mate,
        alternate,
        spacing: spacing * (alternate ? 2 : 1),
        levels: horizontal
          .map((h) => (short && k ? h.at : h.at + d))
          .filter((_, i) => !alternate || i % 2 === turn),
        path: [
          [at(near + leg), -face],
          [at(near), -face],
          [at(near), face],
          [at(near + leg), face],
        ],
      },
    ];
  });
}

/** 기둥식 배근의 띠철근 (구조일반사항 5.3.8) */
function columnTies(
  wall: Placed,
  layout: Pick<Layout, 'vertical' | 'horizontal' | 'core' | 'length'>,
  face: number,
  top: number,
  d: number,
): Ties {
  const { vertical, horizontal, core, length } = layout;
  const largest = Math.max(...vertical.map((v) => v.d));
  // 벽 두께, 수직근 지름 기준(HD13 이상 200, HD10 이하 150), 수평근 간격
  const limits: Ties['limits'] = [
    wall.thickness,
    largest >= 12.7 ? 200 : 150,
    spacingOf(wall),
  ];
  const spacing = Math.min(...limits);
  const gaps = vertical.slice(core[0], core[1] + 1).map((v, i, all) => {
    const prev = all[i - 1];
    return prev ? v.at - prev.at - (v.d + prev.d) / 2 : 0;
  });
  const gap = Math.max(...gaps);
  // 순간격 150mm 미만이면 하나 건너 하나, 이상이면 수직근마다
  const every = gap < 150 ? 2 : 1;
  const levels: number[] = [];

  // 수평근 바로 아래에 두고, 수평근이나 U형 철근과 겹치면 그 아래로 내린다
  for (let z = (horizontal[0]?.at ?? 0) - d; z <= top; z += spacing) {
    for (const h of horizontal) {
      if (z > h.at - d + 0.01 && z < h.at + 2 * d - 0.01) {
        z = h.at - d;
      }
    }

    levels.push(z);
  }

  const paths: Path[] = [];
  // 갈고리 연장 6db (5.3.9 준용). 한쪽 135°, 다른 쪽 90°를 번갈아 둔다
  const hook = 8 * d;

  for (let i = every, n = 0; i <= vertical.length - 2; i += every, n++) {
    const v = vertical[i] as Bar;
    const toward = v.at < length / 2 ? -1 : 1;
    const x = v.at - (toward * (v.d + d)) / 2;
    const back = x + toward * (v.d + d);
    const side = n % 2 ? face : -face;
    const slant = Math.SQRT1_2 * hook;
    paths.push([
      [back + toward * slant, side - Math.sign(side) * slant],
      [back, side],
      [x, side],
      [x, -side],
      [x + toward * (hook + v.d), -side],
    ]);
  }

  return { spacing, limits, gap, every, d, levels, paths };
}

export function layoutWall(wall: Placed, params: Params): Layout | undefined {
  if (!wall.row) {
    return undefined;
  }

  // 5.3.8 그림: 2열 배근, 수평근이 바깥쪽
  const tied = isTied(wall);
  const layers = tied ? 2 : params.layers;
  const outside = tied || params.outer === 'h';
  const { cover } = params;
  const length = wall.u1 - wall.u0;
  const clear = params.height - params.slab;
  const v = parseBar(wall.row.v);
  const h = parseBar(wall.row.h);
  const double = layers === 2;
  const [start = 0, end = 0] = wall.ends.map(
    (e) => cover + v.d / 2 + (double && e.kind !== 'through' ? h.d : 0),
  );
  // 5.2.2, 5.2.3 그림: 교차부 안쪽에도 수직근을 두고 간격은 거기서부터 잰다
  let [first = 0, last = 0] = wall.ends.map((e) => {
    if (!double || v.count || !e.mate || e.kind === 'through') {
      return 0;
    }

    const across = e.mate.row ? parseBar(e.mate.row.h).d : h.d;
    return e.mate.measured - cover - across - v.d / 2;
  });

  if (length - (first || start) - (last || end) < 100) {
    first = 0;
    last = 0;
  }

  const vertical = spread(v, layers, first || start, length - (last || end));
  const core: [number, number] = [0, vertical.length - 1];

  if (first) {
    vertical.unshift({ at: start, d: v.d });
    core[0]++;
    core[1]++;
  }

  if (last) {
    vertical.push({ at: length - end, d: v.d });
  }

  // 직각으로 만나는 벽의 수평근과 겹치지 않도록 세로 방향 벽은 조금 올린다
  const horizontal: Bar[] = [];
  const lift = wall.axis === 'v' ? 2 * h.d : 0;

  for (let z = h.spacing / 2 + lift; h.spacing && z <= clear - cover;) {
    horizontal.push({ at: z, d: h.d });
    z += h.spacing;
  }

  const half = wall.thickness / 2 - cover;
  const vFace = half - v.d / 2 - (outside ? h.d : 0);
  const hFace = half - h.d / 2 - (outside ? 0 : v.d);
  const short = double && isShort(wall);
  const lap = lapLength(h.size);
  const leg = short
    ? length - 2 * cover - 50
    : Math.min(lap, length - 2 * cover);

  return {
    length,
    layers,
    vertical,
    horizontal,
    faces: double
      ? [
          [-vFace, -hFace],
          [vFace, hFace],
        ]
      : [[0, (v.d + h.d) / 2]],
    core,
    ubars: double
      ? uBars(wall, length, cover, hFace, horizontal, h.d, leg)
      : [],
    short,
    lap,
    leg,
    ties: tied
      ? columnTies(
          wall,
          { vertical, horizontal, core, length },
          hFace,
          clear - cover,
          h.d,
        )
      : undefined,
  };
}
