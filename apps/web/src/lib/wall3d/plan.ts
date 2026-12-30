import { parseFloors } from '~/lib/wall3d/floors';
import { isWallMark } from '~/lib/wall3d/schedule';
import type {
  Floorplan,
  Label,
  Plan,
  Segment,
  Sheet,
} from '~/lib/wall3d/types';

const TITLE = /층.*평면도|평면도.*층/u;
const OUTLINE = /(?:A-CON|CONC(?:RETE)?|콘크리트)$/iu;
const SKIP = /DIM|CEN|HID|치수/iu;
/** 아래층이나 주차장 도면을 겹쳐 넣은 레이어 */
const UNDERLAY = /지하주차장|하부벽/u;
const HATCH = /HATCH|(?:^|\$)HAT$/iu;
const MARGIN = 9000;

/** "101동 3층"에서 동 번호를 뗀다 */
const withoutBuilding = (text: string) => text.replace(/^.*동\s*/u, '');

type Box = [number, number, number, number];

const boxOf = (points: { x: number; y: number }[]): Box => [
  Math.min(...points.map((p) => p.x)),
  Math.min(...points.map((p) => p.y)),
  Math.max(...points.map((p) => p.x)),
  Math.max(...points.map((p) => p.y)),
];

const distance = (box: Box, p: { x: number; y: number }) =>
  Math.hypot(
    Math.max(box[0] - p.x, p.x - box[2], 0),
    Math.max(box[1] - p.y, p.y - box[3], 0),
  );

/** 1% 안에 가장 많이 모인 값의 가운데 */
function densest(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  let best = [0, 0];

  for (let i = 0, k = 0; i < sorted.length; i++) {
    while (k < sorted.length && (sorted[k] ?? 0) <= (sorted[i] ?? 0) * 1.01) {
      k++;
    }

    if (k - i > (best[1] ?? 0) - (best[0] ?? 0)) {
      best = [i, k];
    }
  }

  const [from = 0, to = 0] = best;

  return { count: to - from, value: sorted[Math.floor((from + to) / 2)] ?? 0 };
}

/** 치수 글자와 그 글자가 가운데 놓인 치수선의 길이 */
function dimensions({ segments, labels }: Sheet) {
  const pairs: [number, number][] = [];
  const lines = segments.filter(
    ([x0, y0, x1, y1]) =>
      Math.hypot(x1 - x0, y1 - y0) > 4 &&
      (Math.abs(x0 - x1) < 0.1 || Math.abs(y0 - y1) < 0.1),
  );

  for (const l of labels) {
    if (!/^\d{1,3}(?:,\d{3})+$|^\d{3,5}$/u.test(l.s)) {
      continue;
    }

    const value = Number(l.s.replaceAll(',', ''));
    const flat = Math.abs(l.angle % 180) < 5;
    const [u, v] = flat ? [l.x, l.y] : [l.y, l.x];

    for (const [x0, y0, x1, y1] of lines) {
      const [a, b, c, d] = flat ? [x0, x1, y0, y1] : [y0, y1, x0, x1];

      if (
        Math.abs(c - d) < 0.1 &&
        Math.abs((a + b) / 2 - u) < l.h * 0.1 &&
        Math.abs(c - v) < l.h * 2
      ) {
        pairs.push([value, Math.abs(a - b)]);
      }
    }
  }

  return pairs;
}

/** 기초 평면도처럼 짧은 치수가 겹쳐 적힌 도면은 기둥 간격 같은 긴 치수로만 축척을 구한다 */
export function measureLong(sheet: Sheet): number | undefined {
  const long = dimensions(sheet).filter((p) => p[0] >= 3000 && p[1] > 4);
  const { count, value } = densest(long.map(([mm, n]) => mm / n));
  const near = long
    .filter(([mm, n]) => Math.abs(mm / n / value - 1) < 0.08)
    .sort((a, b) => b[0] - a[0]);
  const [best] = near;
  const usual = near.find(([mm, n]) => Math.abs(mm / n / value - 1) < 0.005);

  if (!best || !usual || count < 4) {
    return;
  }

  // 치수선이 끝 기호만큼 일정하게 짧은 것은 두 치수의 차이로 없앤다
  return best[0] > usual[0] * 2
    ? (best[0] - usual[0]) / (best[1] - usual[1])
    : value;
}

/**
 * 치수 글자와 치수선 길이로 도면 단위 1당 mm를 구한다.
 * 치수선은 끝 기호만큼 일정하게 짧을 수 있어, 길이 대신 두 치수의 차이끼리 비교한다.
 */
function measureScale(sheet: Sheet): number | undefined {
  const pairs = dimensions(sheet);
  const slopes: number[] = [];

  for (const [i, [value, length]] of pairs.slice(0, 400).entries()) {
    for (const [v, n] of pairs.slice(i + 1, 400)) {
      if (Math.abs(v - value) > 800 && Math.abs(n - length) > 4) {
        slopes.push((v - value) / (n - length));
      }
    }
  }

  const { count, value } = densest(slopes.filter((s) => s > 0));

  return count >= 10 ? value : undefined;
}

/** 가까운 부호끼리 묶는다. 한 파일에 여러 층 평면도가 나란히 있을 때 나누는 기준 */
function clusters(marks: Label[], gap: number) {
  const rest = new Set(marks);
  const groups: Label[][] = [];

  for (const first of marks) {
    if (!rest.delete(first)) {
      continue;
    }

    const group = [first];

    for (const m of group) {
      for (const o of rest) {
        if (Math.abs(o.x - m.x) < gap && Math.abs(o.y - m.y) < gap) {
          rest.delete(o);
          group.push(o);
        }
      }
    }

    groups.push(group);
  }

  return groups;
}

export function outlineLayers(segments: Segment[]) {
  const names = [...new Set(segments.map((s) => s[4]))];
  const all = names.filter((n) => OUTLINE.test(n) && !SKIP.test(n));
  const own = all.filter((n) => !UNDERLAY.test(n));
  const found = own.length ? own : all;

  // 레이어가 없는 PDF는 치수, 해치를 뺀 모든 선에서 찾는다
  return new Set(
    found.length ? found : names.filter((n) => !SKIP.test(n) && !HATCH.test(n)),
  );
}

/** 층 평면도마다 벽 윤곽과 바닥 도면을 mm로 정리한다. titled면 제목이 있는 평면도만 읽는다 */
export function readPlans(sheet: Sheet, titled = false): Plan[] {
  const scale = sheet.scale ?? measureScale(sheet);
  const marks = sheet.labels.filter((l) => isWallMark(l.s));

  const titles = sheet.labels.filter(
    (l) => TITLE.test(l.s) && parseFloors(withoutBuilding(l.s)),
  );

  if (marks.length < 3 || (titled && !titles.length)) {
    return [];
  }

  const k = scale ?? 1;
  const biggest = Math.max(0, ...titles.map((t) => t.h));
  const main = titles.filter((t) => t.h > biggest * 0.8);
  const groups = new Map<Label | undefined, Label[]>();

  for (const group of clusters(marks, 12_000 / k)) {
    const box = boxOf(group);
    const [title] = [...main].sort(
      (a, b) => distance(box, a) - distance(box, b),
    );
    groups.set(title, [...(groups.get(title) ?? []), ...group]);
  }

  return [...groups].map(([title, group], index) => {
    const box = boxOf(group);
    const pad = MARGIN / k;
    const inside = (x: number, y: number) =>
      x > box[0] - pad &&
      x < box[2] + pad &&
      y > box[1] - pad &&
      y < box[3] + pad;
    const cx = (box[0] + box[2]) / 2;
    const cy = (box[1] + box[3]) / 2;
    const mm = (v: number, c: number) => Math.round((v - c) * k);
    const floorplan: Floorplan = { wall: [], line: [], text: [] };
    const seen = new Set<string>();

    const near = sheet.segments.filter(
      ([x0, y0, x1, y1, layer]) =>
        !HATCH.test(layer) && inside(x0, y0) && inside(x1, y1),
    );
    const outline = outlineLayers(near);

    for (const [x0, y0, x1, y1, layer] of near) {
      const p = [mm(x0, cx), mm(y0, cy), mm(x1, cx), mm(y1, cy)];
      const kind = outline.has(layer) ? 'wall' : 'line';
      const key = kind + p.join(',');

      if ((p[0] === p[2] && p[1] === p[3]) || seen.has(key)) {
        continue;
      }

      seen.add(key);
      floorplan[kind].push(...p);
    }

    for (const l of sheet.labels) {
      if (inside(l.x, l.y)) {
        floorplan.text.push([
          l.s,
          mm(l.x, cx),
          mm(l.y, cy),
          Math.round(l.w * k),
          Math.round(l.h * k),
          l.angle,
        ]);
      }
    }

    const name = title?.s ?? sheet.name;
    const floors = parseFloors(
      withoutBuilding(title ? name : (/[^\s_]*층/u.exec(name)?.[0] ?? '')),
    ) ?? [1, 1];

    return {
      id: `${sheet.name}#${index}`,
      title: name,
      source: sheet.name,
      from: floors[0],
      to: floors[1],
      scale: scale ?? 0,
      floorplan,
    };
  });
}
