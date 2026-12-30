import { isBaseMark, parseMats } from '~/lib/wall3d/base-schedule';
import { dotsOf } from '~/lib/wall3d/columns';
import { BASE_FLOOR } from '~/lib/wall3d/floors';
import { measureLong, outlineLayers } from '~/lib/wall3d/plan';
import type { Floorplan, Label, Plan, Sheet } from '~/lib/wall3d/types';

// 기초 평면도 읽기. 벽 부호 대신 기초 부호(F, WF, MF, PF)로 도면 범위를 정한다

const TITLE = /기초.*평면도/u;
const BASE = /기초(?:\([^)]*\))?$/u;
const PILE = /파일|PILE|말뚝/iu;
const COLUMN = /COL(?:UMN)?$|기둥$/iu;
const SKIP = /DIM|치수|FORM|\$SH$/iu;
/** 부호에서 이만큼 떨어진 기초 선까지 도면에 넣는다 */
const MARGIN = 60_000;
/** 한 레이어에 선이 이보다 많으면 칠한 무늬로 보고 바닥 도면에서 뺀다 */
const DENSE = 20_000;

/** 묶음 도면을 합친 CAD 파일은 레이어 이름 앞에 파일 이름이 붙는다 */
const layerName = (layer: string) => layer.split('$').at(-1)?.trim() ?? '';

const spread = (values: number[]): [number, number] => {
  let [low, high] = [Infinity, -Infinity];

  for (const v of values) {
    low = Math.min(low, v);
    high = Math.max(high, v);
  }

  return [low, high];
};

/** 기초 평면도마다 기초 선, 말뚝, 벽 윤곽을 mm로 정리한다 */
export function readBasePlans(sheet: Sheet): Plan[] {
  const marks = sheet.labels.filter((l) => isBaseMark(l.s));
  const named = sheet.labels.filter((l) => TITLE.test(l.s));
  const biggest = Math.max(0, ...named.map((t) => t.h));
  const titles = named.filter((t) => t.h > biggest * 0.8);

  if (marks.length < 2 || !titles.length) {
    return [];
  }

  const scale = sheet.scale ?? measureLong(sheet);
  const k = scale ?? 1;
  const groups = new Map<Label, Label[]>();

  for (const mark of marks) {
    const [title] = [...titles].sort(
      (a, b) =>
        Math.hypot(a.x - mark.x, a.y - mark.y) -
        Math.hypot(b.x - mark.x, b.y - mark.y),
    );

    if (title) {
      groups.set(title, [...(groups.get(title) ?? []), mark]);
    }
  }

  const counts = new Map<string, number>();

  for (const { 4: layer } of sheet.segments) {
    counts.set(layer, (counts.get(layer) ?? 0) + 1);
  }

  return [...groups].map(([title, group], index) => {
    const [mx0, mx1] = spread(group.map((m) => m.x));
    const [my0, my1] = spread(group.map((m) => m.y));
    const pad = MARGIN / k;
    const wide = sheet.segments.filter(
      ([x0, y0, x1, y1]) =>
        Math.min(x0, x1) > mx0 - pad &&
        Math.max(x0, x1) < mx1 + pad &&
        Math.min(y0, y1) > my0 - pad &&
        Math.max(y0, y1) < my1 + pad,
    );
    const layered = wide.filter((s) => BASE.test(layerName(s[4])));
    const own = layered.length
      ? layered
      : wide.filter((s) => !SKIP.test(s[4]) && !PILE.test(s[4]));
    const [bx0, bx1] = spread(own.flatMap((s) => [s[0], s[2]]));
    const [by0, by1] = spread(own.flatMap((s) => [s[1], s[3]]));
    const edge = 3000 / k;
    const inside = (x: number, y: number) =>
      x > bx0 - edge && x < bx1 + edge && y > by0 - edge && y < by1 + edge;
    const [cx, cy] = [(bx0 + bx1) / 2, (by0 + by1) / 2];
    const mm = (v: number, c: number) => Math.round((v - c) * k);
    const near = wide.filter(
      ([x0, y0, x1, y1]) => inside(x0, y0) && inside(x1, y1),
    );
    const concrete = outlineLayers(near);
    const base = new Set(own);
    const floorplan: Floorplan = { wall: [], line: [], text: [] };
    const line: number[] = [];
    const seen = new Set<string>();

    for (const segment of near) {
      const [x0, y0, x1, y1, layer] = segment;
      const p = [mm(x0, cx), mm(y0, cy), mm(x1, cx), mm(y1, cy)];
      let list = floorplan.line;

      if (base.has(segment)) {
        list = line;
      } else if (concrete.has(layer) || COLUMN.test(layerName(layer))) {
        list = floorplan.wall;
      } else if ((counts.get(layer) ?? 0) > DENSE) {
        continue;
      }

      const key = `${list === line ? 'b' : ''}${p.join(',')}`;

      if ((p[0] !== p[2] || p[1] !== p[3]) && !seen.has(key)) {
        seen.add(key);
        list.push(...p);
      }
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

    // 말뚝은 짧은 선으로 이어진 지름 300~800mm의 동그라미다
    const piles = dotsOf(
      near.filter(
        (s) =>
          (base.has(s) || PILE.test(layerName(s[4]))) &&
          Math.hypot(s[2] - s[0], s[3] - s[1]) * k < 150,
      ),
      800 / k,
    ).filter((d) => d.size * k > 300);

    floorplan.base = {
      line,
      piles: piles
        .map((d): [number, number] => [mm(d.x, cx), mm(d.y, cy)])
        .filter(
          ([x, y], i, all) =>
            !all.slice(0, i).some(([a, b]) => Math.hypot(a - x, b - y) < 200),
        ),
      mats: parseMats(sheet),
    };

    return {
      id: `${sheet.name}#기초${index}`,
      title: title.s,
      source: sheet.name,
      from: BASE_FLOOR,
      to: BASE_FLOOR,
      scale: scale ?? 0,
      floorplan,
    };
  });
}
