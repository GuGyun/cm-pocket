import { isWallMark, normalize } from '~/lib/wall3d/schedule';
import { apply, identity, type Matrix, multiply } from '~/lib/wall3d/transform';
import type { Label, Segment, Sheet } from '~/lib/wall3d/types';

// libredwg-web이 돌려주는 자료 가운데 쓰는 부분만 적었다
interface Point {
  x: number;
  y: number;
}

interface Entity {
  type: string;
  layer?: string;
  isVisible?: boolean;
  startPoint?: Point;
  endPoint?: Point;
  vertices?: (Point & { bulge?: number })[];
  flag?: number;
  center?: Point;
  radius?: number;
  startAngle?: number;
  endAngle?: number;
  extrusionDirection?: { z: number };
  text?: string;
  textHeight?: number;
  rotation?: number;
  halign?: number;
  valign?: number;
  insertionPoint?: Point;
  attachmentPoint?: number;
  direction?: Point;
  name?: string;
  xScale?: number;
  yScale?: number;
  ownerDictionaryHardId?: string | number;
  solidFill?: number;
  boundaryPaths?: { edges?: { start?: Point }[]; vertices?: Point[] }[];
}

interface Block {
  name: string;
  basePoint?: Point;
  entities?: Entity[];
}

interface Dictionary {
  handle: string | number;
  entries?: Record<string, string | number>;
}

interface Filter {
  handle: string | number;
  vertices?: Point[];
  invertBlockMatrix?: number[];
}

export interface DwgData {
  entities: Entity[];
  tables?: {
    LAYER?: {
      entries: {
        name: string;
        off?: boolean;
        frozen?: boolean;
        colorIndex?: number;
      }[];
    };
    BLOCK_RECORD?: { entries: Block[] };
  };
  objects?: { DICTIONARY?: Dictionary[]; SPATIAL_FILTER?: Filter[] };
}

type Polygon = [number, number][];

const cleanText = (text: string) =>
  normalize(
    text
      .replaceAll('\\P', ' ')
      .replaceAll(/\\[A-Za-z][^;\\]*;/gu, '')
      .replaceAll(/%%[a-z]/giu, '')
      .replaceAll(/[{}]/gu, ''),
  );

// 한글은 높이와 비슷한 폭, 영문과 숫자는 그보다 좁게 본다
const textWidth = (text: string, h: number) =>
  [...text].reduce(
    (sum, c) => sum + ((c.codePointAt(0) ?? 0) > 0x2_ff ? 1.1 : 0.8),
    0,
  ) * h;

const inside = (polygon: Polygon, [x, y]: [number, number]) => {
  let hit = false;

  for (const [i, [x1, y1]] of polygon.entries()) {
    const [x0, y0] = polygon.at(i - 1) ?? [0, 0];

    if (y0 > y !== y1 > y && x < ((x1 - x0) * (y - y0)) / (y1 - y0) + x0) {
      hit = !hit;
    }
  }

  return hit;
};

/** INSERT에 걸린 잘라내기(XCLIP) 경계를 블록 좌표로 */
function clipOf(
  entity: Entity,
  dictionaries: Map<string | number, Dictionary>,
  filters: Map<string | number, Filter>,
): Polygon | undefined {
  const root = dictionaries.get(entity.ownerDictionaryHardId ?? '');
  const filter = dictionaries.get(root?.entries?.ACAD_FILTER ?? '');
  const spatial = filters.get(filter?.entries?.SPATIAL ?? '');
  const points = spatial?.vertices ?? [];
  const [a, b] = points;

  if (!a || !b) {
    return undefined;
  }

  const polygon: Polygon =
    points.length === 2
      ? [
          [a.x, a.y],
          [b.x, a.y],
          [b.x, b.y],
          [a.x, b.y],
        ]
      : points.map((p) => [p.x, p.y]);
  const m = spatial?.invertBlockMatrix;

  if (!m || m.length < 8) {
    return polygon;
  }

  const [m0 = 1, m1 = 0, , m3 = 0, m4 = 0, m5 = 1, , m7 = 0] = m;

  return polygon.map(([x, y]) => [m0 * x + m1 * y + m3, m4 * x + m5 * y + m7]);
}

function arc(c: Point, r: number, from: number, to: number) {
  const sweep = to > from ? to - from : to - from + Math.PI * 2;
  const n = Math.max(2, Math.ceil(sweep / (Math.PI / 12)));

  return Array.from({ length: n + 1 }, (_, i): [number, number] => {
    const t = from + (sweep * i) / n;
    return [c.x + r * Math.cos(t), c.y + r * Math.sin(t)];
  });
}

function outline(e: Entity): [number, number][] {
  if (e.type === 'LINE' && e.startPoint && e.endPoint) {
    return [
      [e.startPoint.x, e.startPoint.y],
      [e.endPoint.x, e.endPoint.y],
    ];
  }

  if (/^(?:LWPOLYLINE|POLYLINE2D)$/u.test(e.type) && e.vertices?.length) {
    const points = e.vertices.map((v): [number, number] => [v.x, v.y]);
    const closed = (e.flag ?? 0) & (e.type === 'LWPOLYLINE' ? 512 : 1);
    return closed && points[0] ? [...points, points[0]] : points;
  }

  if (e.type === 'HATCH' && e.solidFill) {
    // 오픈 구간은 네모를 칠해 표시한다. PDF처럼 대각선 하나로 남긴다
    const [path] = e.boundaryPaths ?? [];
    const corners = path?.vertices ?? path?.edges?.map((edge) => edge.start);
    const [a, , b] = corners ?? [];

    return corners?.length === 4 && a && b
      ? [
          [a.x, a.y],
          [b.x, b.y],
        ]
      : [];
  }

  if (e.type === 'CIRCLE' && e.center) {
    return arc(e.center, e.radius ?? 0, 0, Math.PI * 2);
  }

  if (e.type === 'ARC' && e.center) {
    return arc(e.center, e.radius ?? 0, e.startAngle ?? 0, e.endAngle ?? 0);
  }

  return [];
}

function readText(e: Entity, m: Matrix, layer: string): Label | undefined {
  const s = cleanText(e.text ?? '');
  const h = e.textHeight ?? 0;
  const multi = e.type === 'MTEXT';
  const anchored = !multi && Boolean(e.halign || e.valign) && e.endPoint;
  const p = multi ? e.insertionPoint : anchored || e.startPoint;

  if (!s || !p || !h) {
    return undefined;
  }

  const turn = e.direction
    ? Math.atan2(e.direction.y, e.direction.x)
    : (e.rotation ?? 0);
  const w = textWidth(s, h);
  const spot = (e.attachmentPoint ?? 1) - 1;
  let across = 0;
  let up = 0;

  if (multi) {
    across = spot % 3;
    up = 2 - Math.floor(spot / 3);
  } else if (anchored) {
    // 정렬 4는 정가운데, 1·2는 가운데·오른쪽
    across = e.halign === 4 ? 1 : Math.min(2, e.halign ?? 0);
    up = e.halign === 4 ? 1 : Math.max(0, (e.valign ?? 0) - 1);
  }

  const dx = ((1 - across) * w) / 2;
  const dy = ((1 - up) * h) / 2;
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const at = apply(m, p.x + cos * dx - sin * dy, p.y + sin * dx + cos * dy);
  const angle = Math.atan2(m[1] * cos + m[3] * sin, m[0] * cos + m[2] * sin);
  const k = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));

  return {
    s,
    x: at[0],
    y: -at[1],
    h: h * k,
    w: w * k,
    angle: Math.round((-angle * 180) / Math.PI),
    layer,
  };
}

/** DWG 모형공간을 블록까지 펼쳐 선과 글자로 바꾼다. y는 아래로 갈수록 커지게 뒤집는다 */
export function readDwgData(data: DwgData, name: string): Sheet {
  const blocks = new Map(
    data.tables?.BLOCK_RECORD?.entries.map((b) => [b.name, b]),
  );
  const hidden = new Set(
    data.tables?.LAYER?.entries
      .filter((l) => l.off || l.frozen || (l.colorIndex ?? 0) < 0)
      .map((l) => l.name),
  );
  const dictionaries = new Map(
    data.objects?.DICTIONARY?.map((d) => [d.handle, d]),
  );
  const filters = new Map(
    data.objects?.SPATIAL_FILTER?.map((f) => [f.handle, f]),
  );
  const model = blocks.get('*Model_Space')?.entities ?? data.entities;
  // 벽 부호는 모형공간에 있다. 부호 둘레만 남겨 큰 외부참조의 나머지를 버린다
  const cell = 10_000;
  const near = new Set<string>();

  for (const e of model) {
    const p = e.startPoint ?? e.insertionPoint;

    if (e.type.endsWith('TEXT') && p && isWallMark(cleanText(e.text ?? ''))) {
      for (let i = -1; i <= 1; i++) {
        for (let k = -1; k <= 1; k++) {
          near.add(
            `${Math.floor(p.x / cell) + i},${Math.floor(p.y / cell) + k}`,
          );
        }
      }
    }
  }

  const close = ([x, y]: [number, number]) =>
    !near.size || near.has(`${Math.floor(x / cell)},${Math.floor(y / cell)}`);
  const segments: Segment[] = [];
  const labels: Label[] = [];

  const walk = (
    entities: Entity[],
    m: Matrix,
    parent: string,
    clips: Polygon[],
    depth: number,
  ) => {
    for (const e of entities) {
      const layer = !e.layer || e.layer === '0' ? parent : e.layer;

      if (hidden.has(e.layer ?? '') || e.isVisible === false) {
        continue;
      }

      const own: Matrix =
        (e.extrusionDirection?.z ?? 1) < 0
          ? multiply(m, [-1, 0, 0, 1, 0, 0])
          : m;

      if (e.type === 'INSERT' || e.type === 'DIMENSION') {
        const block = blocks.get(e.name ?? '');

        if (!block?.entities || depth > 12) {
          continue;
        }

        if (e.type === 'DIMENSION') {
          walk(block.entities, m, layer, clips, depth + 1);
          continue;
        }

        const r = e.rotation ?? 0;
        const [sx, sy] = [e.xScale ?? 1, e.yScale ?? 1];
        const placed = multiply(
          multiply(own, [
            Math.cos(r) * sx,
            Math.sin(r) * sx,
            -Math.sin(r) * sy,
            Math.cos(r) * sy,
            e.insertionPoint?.x ?? 0,
            e.insertionPoint?.y ?? 0,
          ]),
          [1, 0, 0, 1, -(block.basePoint?.x ?? 0), -(block.basePoint?.y ?? 0)],
        );
        const clip = clipOf(e, dictionaries, filters);
        const next = clip
          ? [...clips, clip.map(([x, y]) => apply(placed, x, y))]
          : clips;
        walk(block.entities, placed, layer, next, depth + 1);
      } else if (e.type === 'TEXT' || e.type === 'MTEXT') {
        const label = readText(e, own, layer);

        if (
          label &&
          layer !== 'Defpoints' &&
          clips.every((c) => inside(c, [label.x, -label.y]))
        ) {
          labels.push(label);
        }
      } else if (layer !== 'Defpoints') {
        const points = outline(e).map(([x, y]) => apply(own, x, y));

        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1] as [number, number];
          const b = points[i] as [number, number];
          const mid: [number, number] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

          if ((close(a) || close(b)) && clips.every((c) => inside(c, mid))) {
            segments.push([a[0], -a[1], b[0], -b[1], layer]);
          }
        }
      }
    }
  };

  walk(model, identity, '0', [], 0);

  return { name, segments, labels, scale: 1 };
}
