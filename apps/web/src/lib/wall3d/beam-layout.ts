import { beamRowFor } from '~/lib/wall3d/beams';
import { diameters, type Params } from '~/lib/wall3d/layout';
import type { Beam, BeamRow } from '~/lib/wall3d/types';

// 보 하나의 철근 위치 계산. 단위 mm. 보 폭 가운데와 그 층 바닥 윗면이 0이고 아래가 음수다

export interface PlacedBeam extends Beam {
  id: number;
  name: string;
  row: BeamRow;
}

type Point = [number, number];

/** 길이 방향으로 곧게 놓는 철근의 폭 방향과 높이 방향 위치 */
interface Spot {
  t: number;
  z: number;
  d: number;
}

interface Stirrup {
  kind: 'hoop' | 'cross';
  /** 폭 방향과 높이 방향 좌표 */
  path: Point[];
  /** 길이 방향 위치 */
  at: number[];
}

export interface BeamLayout {
  main: Spot[];
  skin: Spot[];
  stirrups: Stirrup[];
  stirrupD: number;
  spacing: number;
  count: number;
}

const sizeOf = (text: string) =>
  Number(/D\D?(?<size>\d+)/u.exec(text)?.groups?.size ?? 10);

const diameterOf = (text: string) => diameters[sizeOf(text)] ?? sizeOf(text);

const spot = (b: Beam) =>
  b.axis === 'h' ? [b.c, b.u0] : [(b.u0 + b.u1) / 2, b.c];

// 두 단으로 놓은 주근의 순간격은 25mm로 본다
const tier = (bar: number) => bar + Math.max(25, bar);

const odd = (_: number, i: number) => i % 2 === 1;

const even = (_: number, i: number) => i % 2 === 0;

export function placeBeams(
  beams: Beam[],
  rows: BeamRow[],
  firstId: number,
): PlacedBeam[] {
  const seen = new Map<string, number>();
  const sorted = [...beams].sort((a, b) => {
    const [p, q] = [spot(a), spot(b)];
    return (p[0] ?? 0) - (q[0] ?? 0) || (p[1] ?? 0) - (q[1] ?? 0);
  });

  return sorted.flatMap((beam, i): PlacedBeam[] => {
    const row = beamRowFor(rows, beam.mark);
    const n = (seen.get(beam.mark) ?? 0) + 1;
    const same = beams.filter((b) => b.mark === beam.mark).length;
    seen.set(beam.mark, n);

    return row
      ? [
          {
            ...beam,
            id: firstId + i,
            name: beam.mark + (same > 1 ? ` (${n}번째)` : ''),
            row,
          },
        ]
      : [];
  });
}

/** 양 끝에서 간격의 절반을 띄우고, 그 사이를 간격 이하로 고르게 나눈다 (구조일반사항 3.1) */
function positions(length: number, spacing: number) {
  const inner = length - spacing;

  if (!spacing || inner <= 0) {
    return [length / 2];
  }

  const n = Math.ceil(inner / spacing - 0.01);

  return Array.from({ length: n + 1 }, (_, i) => spacing / 2 + (inner * i) / n);
}

export function layoutBeam(beam: PlacedBeam, params: Params): BeamLayout {
  const { row, width } = beam;
  const d = diameterOf(row.top);
  const lowD = diameterOf(row.bottom);
  const stirrupD = diameterOf(row.stirrup);
  const skinD = diameterOf(row.skin);
  const spacing = Number(/@(?<at>\d+)/u.exec(row.stirrup)?.groups?.at ?? 0);
  const half = width / 2 - params.beamCover - stirrupD / 2;
  const high = -row.drop - params.beamCover - stirrupD / 2;
  const low = -row.drop - row.depth + params.beamCover + stirrupD / 2;
  const reach = half - (stirrupD + d) / 2;
  const across = (f: number) => (f * 2 - 1) * reach;
  const main = [
    ...row.upper.flatMap((bars, i) =>
      bars.map((f) => ({
        t: across(f),
        z: high - (stirrupD + d) / 2 - i * tier(d),
        d,
      })),
    ),
    ...row.lower.flatMap((bars, i) =>
      bars.map((f) => ({
        t: across(f),
        z: low + (stirrupD + lowD) / 2 + i * tier(lowD),
        d: lowD,
      })),
    ),
  ];
  const perSide = Math.floor(Number(row.skin.split('-')[0] || 0) / 2);
  const from = high - stirrupD - d - (row.upper.length - 1) * tier(d);
  const to = low + stirrupD + lowD + (row.lower.length - 1) * tier(lowD);
  const edge = half - (stirrupD + skinD) / 2;
  const skin = Array.from(
    { length: perSide },
    (_, i) => from + ((to - from) * (i + 1)) / (perSide + 1),
  ).flatMap((z) => [
    { t: -edge, z, d: skinD },
    { t: edge, z, d: skinD },
  ]);

  // 후프철근의 135° 갈고리 여유길이는 6db, 75mm 이상 (3.3)
  const tail = Math.max(6 * stirrupD, 75);
  const slant = Math.SQRT1_2 * tail;
  const wrap = d + stirrupD;
  const hoop: Point[] = [
    [half - wrap - slant, high - slant],
    [half - wrap, high],
    [half, high],
    [half, low],
    [-half, low],
    [-half, high],
    [half, high],
    [half, high - wrap],
    [half - slant, high - wrap - slant],
  ];
  const at = positions(beam.u1 - beam.u0, spacing);
  const flip = (path: Point[]) => path.map(([t, z]): Point => [-t, z]);
  // 135° 갈고리의 자리는 위쪽 두 모서리에 번갈아 둔다
  const stirrups: Stirrup[] = [
    { kind: 'hoop', path: hoop, at: at.filter(even) },
    { kind: 'hoop', path: flip(hoop), at: at.filter(odd) },
  ];
  // 연결철근은 한쪽 135°, 다른 쪽 90°이고 그 위치를 위아래로 번갈아 놓는다 (3.3)
  const cross = (f: number, square: 'top' | 'bottom'): Point[] => {
    const outer = row.upper[0] ?? [];
    const [bar] = [...outer].sort((p, q) => Math.abs(p - f) - Math.abs(q - f));
    const near = across(bar ?? f);
    // 주근 옆을 지나 그 주근을 감는다. 옆자리는 일람표 그림을 따른다
    const side = across(f) < near ? 1 : -1;
    const line = near - (side * wrap) / 2;
    const back = line + side * wrap;

    return [
      ...(square === 'top'
        ? [[back + side * tail, high] satisfies Point]
        : [
            [back + side * slant, high - slant] satisfies Point,
            [back, high] satisfies Point,
          ]),
      [line, high],
      [line, low],
      ...(square === 'bottom'
        ? [[back + side * tail, low] satisfies Point]
        : [
            [back, low] satisfies Point,
            [back + side * slant, low + slant] satisfies Point,
          ]),
    ];
  };

  for (const f of row.legs) {
    // 후프철근과 겹치지 않게 옆에 붙인다
    const beside = (keep: typeof odd) =>
      at.filter(keep).map((u) => u + stirrupD);
    stirrups.push(
      { kind: 'cross', path: cross(f, 'top'), at: beside(even) },
      { kind: 'cross', path: cross(f, 'bottom'), at: beside(odd) },
    );
  }

  return {
    main,
    skin,
    stirrups,
    stirrupD,
    spacing,
    count: at.length,
  };
}
