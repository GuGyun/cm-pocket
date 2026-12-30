import { diameters, type Params } from '~/lib/wall3d/layout';
import type { Base, BaseBar, BaseRow, MatRow, Point } from '~/lib/wall3d/types';

// 기초 하나의 철근 위치 계산. 단위 mm. 기초 윗면이 0이고 아래가 음수다

export interface PlacedBase extends Base {
  id: number;
  name: string;
  row?: BaseRow;
  mat?: MatRow;
  thickness: number;
  /** 이 기초를 품은 매트의 두께와 하부근 두 단의 높이. 매트 안 기둥 밑에만 있다 */
  host?: { thickness: number; rise: number };
}

export interface BaseBars extends BaseBar {
  d: number;
  spacing: number;
  /** 철근이 놓인 방향: 폭(angle) 방향인지 그 직각인지 */
  along: 'width' | 'length';
  z: number;
  /** 양 끝을 위로 꺾은 길이. 꺾지 않으면 0 */
  hook: number;
  /** 평면에서 본 양 끝 */
  lines: [Point, Point][];
}

/** 말뚝머리가 기초에 묻히는 길이와 그 위에서 하부근까지의 간격 (6.2, 6.4) */
const PILE_EMBED = 100;
const PILE_GAP = 50;

const rotate = ([x, y]: Point, angle: number): Point => {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  return [x * c - y * s, x * s + y * c];
};

export function placeBases(
  bases: Base[],
  rows: BaseRow[],
  mats: MatRow[],
): PlacedBase[] {
  const seen = new Map<string, number>();
  const [host] = mats;
  const sorted = [...bases].sort(
    (a, b) =>
      Number(a.kind === 'inner') - Number(b.kind === 'inner') ||
      a.x - b.x ||
      a.y - b.y,
  );

  return sorted.map((base, id) => {
    const n = (seen.get(base.mark) ?? 0) + 1;
    const same = bases.filter((b) => b.mark === base.mark).length;
    seen.set(base.mark, n);
    const row = rows.find(
      (r) =>
        r.mark === base.mark &&
        (r.kind === 'strip' ||
          (Math.abs(r.width - base.width) < 1 &&
            (!r.length || Math.abs(r.length - base.length) < 1))),
    );
    const mat =
      base.kind === 'mat'
        ? mats.find((m) => m.marks.includes(base.mark))
        : undefined;
    const placed: PlacedBase = {
      ...base,
      id,
      name: base.mark + (same > 1 ? ` (${n}번째)` : ''),
      row,
      mat,
      thickness: row?.thickness ?? (mat?.thickness || 900),
    };

    if (base.kind === 'inner' && host) {
      const bottom = host.bars.find((b) => b.side === 'bottom');
      placed.host = {
        thickness: host.thickness || 900,
        rise: bottom ? sizeOf(bottom.text).d * 2 : 0,
      };
    }

    return placed;
  });
}

function sizeOf(text: string) {
  const found = /D\D?(?<size>\d+)\s*@(?<at>\d+)/u.exec(text)?.groups;
  const size = Number(found?.size ?? 10);

  return { d: diameters[size] ?? size, size, spacing: Number(found?.at ?? 0) };
}

/** 양 끝 피복 안쪽을 간격 이하로 고르게 나눈다 */
function spots(from: number, to: number, spacing: number) {
  const n = Math.max(1, Math.ceil((to - from) / spacing - 0.01));

  return to > from && spacing
    ? Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n)
    : [];
}

/** 높이가 v인 가로선이 다각형 안을 지나는 구간 */
function chords(polygon: Point[], v: number) {
  const cuts: number[] = [];

  for (const [i, [x0, y0]] of polygon.entries()) {
    const [x1, y1] = polygon.at(i - 1) ?? [0, 0];

    if (y0 > v !== y1 > v) {
      cuts.push(x0 + ((x1 - x0) * (v - y0)) / (y1 - y0));
    }
  }

  cuts.sort((a, b) => a - b);

  return cuts.flatMap((a, i): [number, number][] => {
    const b = cuts[i + 1];
    return i % 2 === 0 && b !== undefined ? [[a, b]] : [];
  });
}

/** 윤곽 안에 한 방향 철근을 간격대로 놓는다 */
function fill(
  base: PlacedBase,
  along: BaseBars['along'],
  spacing: number,
  inset: number,
): [Point, Point][] {
  const angle = base.angle + (along === 'length' ? Math.PI / 2 : 0);
  const local = base.outline.map((p) => rotate(p, -angle));
  const ys = local.map((p) => p[1]);
  const at = spots(Math.min(...ys) + inset, Math.max(...ys) - inset, spacing);

  return at.flatMap((v) =>
    chords(local, v).flatMap(([a, b]): [Point, Point][] =>
      b - a > inset * 2 + 200
        ? [[rotate([a + inset, v], angle), rotate([b - inset, v], angle)]]
        : [],
    ),
  );
}

export function layoutBase(base: PlacedBase, params: Params): BaseBars[] {
  const { row, mat, thickness, host } = base;
  // 말뚝이 있으면 말뚝머리 위에, 없으면 바닥 피복 위에 놓는다
  const piled = row?.piled ?? base.piles.length > 0;
  const own = -thickness + (piled ? PILE_EMBED + PILE_GAP : params.baseCover);
  // 매트와 두께가 같은 기둥 밑 보강근은 매트의 기본 하부근 위에 겹쳐 놓는다
  const low = own + (host && host.thickness >= thickness ? host.rise : 0);
  // 기둥에서 기초 끝까지 먼 쪽 철근이 가장 아래다. 줄기초는 벽의 직각 철근 (6.1, 6.2)
  const widthFirst =
    !row || row.kind === 'strip' || row.reach[0] >= row.reach[1];
  const order = widthFirst
    ? (['width', 'length'] as const)
    : (['length', 'width'] as const);

  return (['bottom', 'top'] as const).flatMap((side) => {
    let used = 0;

    return order.flatMap((along) => {
      const list =
        mat?.bars ?? (along === 'width' ? row?.across : row?.down) ?? [];

      return list
        .filter((b) => b.side === side)
        .map((bar): BaseBars => {
          const { d, spacing } = sizeOf(bar.text);
          const depth = used + d / 2;
          used += d;

          return {
            ...bar,
            d,
            spacing,
            along,
            z: side === 'bottom' ? low + depth : -params.baseTop - depth,
            hook: side === 'bottom' && row?.hooked ? 12 * d : 0,
            lines: fill(base, along, spacing, params.baseCover + d / 2),
          };
        });
    });
  });
}
