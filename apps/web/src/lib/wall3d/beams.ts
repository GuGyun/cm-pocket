import { compact, type Dot, dotsOf, pretty } from '~/lib/wall3d/columns';
import type {
  Beam,
  BeamRow,
  Column,
  Floorplan,
  Label,
  Segment,
  Sheet,
} from '~/lib/wall3d/types';

// 보 부호 앞의 숫자는 층이다: -1G101은 지하 1층 바닥, 3AG1은 3층 바닥의 보
const MARK = /^(?:-?\d+)?[A-Z]{0,3}[GB]\d+[A-Z]?(?:\([^)]+\))?$/iu;
const MAIN = /^\d+-S?H?DS?\d+$/iu;
const STIRRUP = /^(?:\d+-)?S?H?DS?\d+@\d+$/iu;
const SKIN = /^X:?(?<bars>\d+-S?H?DS?\d+)$/iu;

/** 일람표 그림에서 콘크리트 면부터 바깥 주근 중심까지의 거리 */
const EDGE = 60;
/** PDF에서는 숨은선이 토막 난 선으로 나온다. 이만큼 떨어진 토막은 한 선으로 본다 */
const DASH = 230;
const LEFTOVER = 600;

const beamMarks = (text: string) =>
  text
    .replaceAll(' ', '')
    .toUpperCase()
    .split(',')
    .filter((s) => MARK.test(s));

const plain = (mark: string) => mark.replace(/\(.*$/u, '');

/** "1AG1A(목보)"처럼 덧붙인 말은 한쪽에만 적히기도 하므로, 똑같은 부호가 없을 때만 떼고 찾는다 */
export const beamRowFor = (rows: BeamRow[], mark: string) =>
  rows.find((r) => r.mark === mark) ??
  rows.find((r) => plain(r.mark) === plain(mark));

/** 높이가 같은 점끼리 한 단으로 묶는다. from이 1이면 위에서, -1이면 아래에서부터 센다 */
function tiersOf(dots: Dot[], size: number, from: 1 | -1) {
  const tiers: Dot[][] = [];

  for (const dot of [...dots].sort((a, b) => (a.y - b.y) * from)) {
    const last = tiers.at(-1);

    if (last?.[0] && Math.abs(dot.y - last[0].y) < size / 2) {
      last.push(dot);
    } else {
      tiers.push([dot]);
    }
  }

  return tiers;
}

/** 칸 안의 단면 그림에서 주근 단과 안쪽 스터럽 다리의 위치를 읽는다 */
function readSection(
  segments: Segment[],
  counts: [number, number],
  size: number,
  depth: number,
) {
  for (const layer of new Set(segments.map((s) => s[4]))) {
    const dots = dotsOf(
      segments.filter((s) => s[4] === layer),
      size,
    );
    const largest = Math.max(0, ...dots.map((d) => d.size));
    const main = dots.filter((d) => d.size > largest * 0.8);

    if (main.length !== counts[0] + counts[1]) {
      continue;
    }

    const x0 = Math.min(...main.map((d) => d.x));
    const x1 = Math.max(...main.map((d) => d.x));
    const y0 = Math.min(...main.map((d) => d.y));
    const y1 = Math.max(...main.map((d) => d.y));
    const upper = main.filter((d) => d.y < (y0 + y1) / 2);

    if (upper.length !== counts[0] || x1 - x0 < largest) {
      continue;
    }

    const across = (x: number) =>
      Math.round(((x - x0) / (x1 - x0)) * 1000) / 1000;
    const lines = (list: Dot[], from: 1 | -1) =>
      tiersOf(list, largest, from).map((tier) =>
        tier.map((d) => across(d.x)).sort((a, b) => a - b),
      );
    // 위아래 주근 사이를 세로로 지나는 선이 안쪽 다리다
    const legs = segments
      .filter(
        ([ax, ay, bx, by, name]) =>
          name !== layer &&
          Math.abs(ax - bx) < largest * 0.05 &&
          Math.abs(ay - by) > (y1 - y0) * 0.8 &&
          ax > x0 + largest / 2 &&
          ax < x1 - largest / 2,
      )
      .map((s) => across(s[0]))
      .sort((a, b) => a - b)
      .filter(
        (v, i, all) => !i || v - (all[i - 1] ?? 0) > largest / (x1 - x0) / 2,
      );

    // 보 옆면의 선이 윗면을 지나거나 윗면에서 이어져 올라가면 바닥보다 내려 놓은 보다. 그림의 비율로 그 높이를 잰다
    const mm = (depth - 2 * EDGE) / (y1 - y0);
    const rise = Math.max(
      0,
      ...segments
        .filter(
          ([ax, ay, bx, by]) =>
            Math.abs(ax - bx) < largest * 0.05 &&
            (y0 - Math.max(ay, by)) * mm < EDGE * 1.6 &&
            Math.min(Math.abs(ax - x0), Math.abs(ax - x1)) * mm < EDGE * 1.6,
        )
        .map((s) => (y0 - Math.min(s[1], s[3])) * mm - EDGE),
    );

    return {
      drop: rise > 150 ? rise : 0,
      upper: lines(upper, 1),
      lower: lines(
        main.filter((d) => !upper.includes(d)),
        -1,
      ),
      legs,
    };
  }
}

const spread = (count: number) =>
  Array.from({ length: count }, (_, i) => (count > 1 ? i / (count - 1) : 0.5));

/** 기준 글자 아래에서 가장 가까운 글자 */
const below = (list: Label[], from: Label, x: number, reach: number) =>
  list
    .filter((l) => l.y > from.y + from.h && Math.abs(l.x - x) < reach)
    .sort((a, b) => a.y - b.y)[0];

const upright = (l: Label) => Math.abs(Math.abs(l.angle) - 90) < 5;

const count = (l: Label) => Number(compact(l).split('-')[0]);

/** 보일람표에서 부호별 단면, 주근, 스터럽을 읽는다. 전 구간이 같은(ALL) 칸만 다룬다 */
export function parseBeams(sheet: Sheet): { rows: BeamRow[]; bad: string[] } {
  const rows: BeamRow[] = [];
  const bad: string[] = [];
  const flat = sheet.labels.filter((l) => Math.abs(l.angle) < 5);
  const mains = flat.filter((l) => MAIN.test(compact(l)));
  const stirrups = flat.filter((l) => STIRRUP.test(compact(l)));

  if (!mains.length || !stirrups.length) {
    return { rows, bad };
  }

  for (const head of flat) {
    const marks = beamMarks(head.s);
    const top = marks.length
      ? below(mains, head, head.x, Math.max(head.w, head.h * 5))
      : undefined;
    const bottom = top && below(mains, top, top.x, head.h * 2);
    const stirrup = bottom && below(stirrups, bottom, bottom.x, head.h * 3);

    if (
      !top ||
      !bottom ||
      !stirrup ||
      bottom.y - top.y > head.h * 5 ||
      stirrup.y - bottom.y > head.h * 5
    ) {
      continue;
    }

    const pitch = Math.min(
      ...mains
        .filter((l) => l !== top && Math.abs(l.y - top.y) < head.h)
        .map((l) => Math.abs(l.x - top.x)),
      head.h * 24,
    );
    const inCell = (x: number) => Math.abs(x - top.x) < pitch / 2;
    const cell = sheet.labels.filter(
      (l) => inCell(l.x) && l.y > head.y && l.y < top.y,
    );
    const sizes = cell.filter((l) => /^\d{3,4}$/u.test(compact(l)));
    const across = sizes.find((l) => !upright(l));
    const down = sizes.find(upright);
    const width = Number(across?.s);
    const depth = Number(down?.s);

    if (!down || !width || !depth) {
      bad.push(head.s);
      continue;
    }

    const section = readSection(
      sheet.segments.filter(
        ([x0, y0, x1, y1]) =>
          inCell(x0) &&
          inCell(x1) &&
          Math.min(y0, y1) > head.y + head.h &&
          Math.max(y0, y1) < top.y - head.h / 2,
      ),
      [count(top), count(bottom)],
      head.h * 1.5,
      depth,
    );
    const varied = cell.some((l) => upright(l) && compact(l).startsWith('VAR'));
    const drop = section?.drop ?? 0;
    const legCount = Number(/^(?<n>\d+)-/u.exec(compact(stirrup))?.groups?.n);
    const inner = Math.max(0, (legCount || 2) - 2);
    const skin = cell
      .map((l) => SKIN.exec(compact(l))?.groups?.bars)
      .find(Boolean);

    for (const mark of marks) {
      rows.push({
        mark,
        width,
        depth,
        drop: Math.round(drop / 50) * 50,
        vary: varied || drop > 0,
        top: pretty(compact(top)),
        bottom: pretty(compact(bottom)),
        stirrup: pretty(compact(stirrup)),
        skin: skin ? pretty(skin) : '',
        upper: section?.upper ?? [spread(count(top))],
        lower: section?.lower ?? [spread(count(bottom))],
        legs:
          section?.legs.length === inner
            ? section.legs
            : spread(inner + 2).slice(1, -1),
        drawn: section?.legs.length === inner,
        source: sheet.name,
      });
    }
  }

  return { rows, bad };
}

type Span = [number, number];

/** 가까운 구간을 잇는다 */
function joined(spans: Span[], gap: number) {
  const result: Span[] = [];

  for (const [lo, hi] of [...spans].sort((a, b) => a[0] - b[0])) {
    const last = result.at(-1);

    if (last && lo <= last[1] + gap) {
      last[1] = Math.max(last[1], hi);
    } else {
      result.push([lo, hi]);
    }
  }

  return result;
}

interface Edge {
  at: number;
  spans: Span[];
  /** 그 가운데 벽 윤곽이 아닌 구간 */
  free: Span[];
  /** 벽 윤곽이 아닌 선의 길이 비율. 보는 대개 벽과 다른 레이어에 그린다 */
  own: number;
}

/** 부호 둘레에서 보와 나란한 선을 위치별로 모은다 */
function edgesNear(
  floorplan: Floorplan,
  axis: Beam['axis'],
  v: number,
  reach: number,
) {
  const lines = new Map<number, Omit<Edge, 'at'> & { all: number }>();

  for (const list of [floorplan.wall, floorplan.line]) {
    for (let i = 0; i + 3 < list.length; i += 4) {
      const [x0 = 0, y0 = 0, x1 = 0, y1 = 0] = list.slice(i, i + 4);
      const [p, q, r, s] = axis === 'h' ? [y0, y1, x0, x1] : [x0, x1, y0, y1];

      if (Math.abs(p - q) > 3 || Math.abs(p - v) > reach) {
        continue;
      }

      const line = lines.get(p) ?? { spans: [], free: [], own: 0, all: 0 };
      const length = Math.abs(r - s);
      const span: Span = [Math.min(r, s), Math.max(r, s)];
      line.spans.push(span);
      line.all += length;

      if (list === floorplan.line) {
        line.free.push(span);
        line.own += length;
      }

      lines.set(p, line);
    }
  }

  const at = [...lines.keys()].sort((a, b) => a - b);

  return at.map((value): Edge => {
    // 같은 줄이라도 도면마다 몇 mm씩 어긋난다
    const same = at
      .filter((o) => Math.abs(o - value) <= 6)
      .flatMap((o) => lines.get(o) ?? []);
    const all = same.reduce((sum, l) => sum + l.all, 0);

    return {
      at: value,
      spans: joined(
        same.flatMap((l) => l.spans),
        DASH,
      ),
      free: joined(
        same.flatMap((l) => l.free),
        DASH,
      ),
      own: all ? same.reduce((sum, l) => sum + l.own, 0) / all : 0,
    };
  });
}

const overlap = (a: Span[], b: Span[]) =>
  a.flatMap(([p, q]) =>
    b.flatMap(([r, s]): Span[] => {
      const [lo, hi] = [Math.max(p, r), Math.min(q, s)];
      return hi - lo > 20 ? [[lo, hi]] : [];
    }),
  );

/** 기둥이 막은 구간을 뺀다 */
function without(spans: Span[], blocks: Span[]) {
  let rest = spans;

  for (const [lo, hi] of blocks) {
    rest = rest.flatMap(([a, b]): Span[] =>
      hi <= a || lo >= b
        ? [[a, b]]
        : (
            [
              [a, lo],
              [hi, b],
            ] satisfies Span[]
          ).filter(([p, q]) => q - p > 20),
    );
  }

  return rest;
}

/** 부호 하나에 맞는 보 자리를 좋은 순서로 돌려준다 */
function options(
  floorplan: Floorplan,
  columns: Column[],
  { mark, width }: BeamRow,
  axis: Beam['axis'],
  [u, v]: [number, number],
  slack: number,
) {
  const edges = edgesNear(floorplan, axis, v, width + 700);
  const found: { beam: Beam; score: number }[] = [];

  for (const a of edges) {
    for (const b of edges) {
      if (Math.abs(b.at - a.at - width) > slack) {
        continue;
      }

      const blocks = columns.flatMap((c): Span[] => {
        const [at, across, along, wide] =
          axis === 'h'
            ? [c.x, c.y, c.width / 2, c.height / 2]
            : [c.y, c.x, c.height / 2, c.width / 2];
        return across + wide > a.at + 50 && across - wide < b.at - 50
          ? [[at - along, at + along]]
          : [];
      });
      // 두 선이 모두 벽 윤곽인 구간은 보가 아니다
      const both = without(
        overlap(overlap(a.spans, b.spans), joined([...a.free, ...b.free], 0)),
        blocks,
      );
      const single = without(joined([...a.spans, ...b.spans], 0), blocks);
      // 작은 보가 걸리는 쪽은 선이 끊긴다. 다른 쪽 선이 이어져 있으면 한 보로 본다
      const whole = single.flatMap(([lo, hi]) =>
        joined(
          both.filter(([p, q]) => p >= lo - 1 && q <= hi + 1),
          1000,
        ),
      );
      const [span] = whole
        .map(([lo, hi]) => ({
          lo,
          hi,
          away: Math.max(lo - u, u - hi, 0),
        }))
        .sort((p, q) => p.away - q.away);

      if (!span || span.away > 600 || span.hi - span.lo < 300) {
        continue;
      }

      const aside = Math.max(a.at - v, v - b.at, 0);
      const off = Math.abs((a.at + b.at) / 2 - v);
      found.push({
        score:
          Math.min(span.hi - span.lo, 2000) / 2000 +
          (a.own + b.own) / 2 -
          aside / 700 -
          off / 3000 -
          span.away / 300 -
          Math.abs(b.at - a.at - width) / 300,
        beam: {
          mark,
          axis,
          u0: span.lo,
          u1: span.hi,
          c: (a.at + b.at) / 2,
          width: slack > 12 ? b.at - a.at : width,
        },
      });
    }
  }

  return found.sort((a, b) => b.score - a.score);
}

const clash = (a: Beam, b: Beam) =>
  a.axis === b.axis &&
  Math.abs(a.c - b.c) < (a.width + b.width) / 2 - 60 &&
  Math.min(a.u1, b.u1) - Math.max(a.u0, b.u0) > 100;

interface Wanted {
  mark: string;
  u: number;
  v: number;
  options: { beam: Beam; score: number }[];
}

/**
 * 직각 방향 보와 만나는 곳마다 나누어 부호가 있는 토막을 찾는다.
 * 옆 토막에도 같은 부호가 적혀 있으면 이어진 보로 본다
 */
function cutAt(
  beam: Beam,
  { mark, u }: Wanted,
  all: Wanted[],
  columns: Column[],
) {
  const ends = columns.flatMap((c) =>
    beam.axis === 'h'
      ? [c.x - c.width / 2, c.x + c.width / 2]
      : [c.y - c.height / 2, c.y + c.height / 2],
  );
  const half = beam.width / 2;
  const joints = all.flatMap(({ options: [first] }) => {
    const o = first?.beam;

    if (
      !o ||
      o.axis === beam.axis ||
      o.u0 > beam.c + half + 100 ||
      o.u1 < beam.c - half - 100 ||
      o.c < beam.u0 - o.width / 2 ||
      o.c > beam.u1 + o.width / 2
    ) {
      return [];
    }

    const through = o.u0 < beam.c - half + 60 && o.u1 > beam.c + half - 60;
    const mutual =
      beam.u0 < o.c - o.width / 2 + 60 && beam.u1 > o.c + o.width / 2 - 60;
    const wins = o.width === beam.width ? o.axis === 'h' : o.width > beam.width;

    return [
      {
        lo: o.c - o.width / 2,
        hi: o.c + o.width / 2,
        // 만나는 자리를 상대 보에 내줄지
        give: through && (!mutual || wins),
        through,
      },
    ];
  });
  const marked = (lo: number, hi: number) =>
    all.some(
      (w) =>
        w.mark === mark &&
        w.options[0]?.beam.axis === beam.axis &&
        Math.abs(w.v - beam.c) < half + 700 &&
        w.u > lo &&
        w.u < hi,
    );
  // 한쪽 끝을 정한다. sign이 -1이면 좌표를 뒤집어 같은 방법으로 찾는다
  const reach = (sign: 1 | -1) => {
    const end = sign > 0 ? beam.u1 : -beam.u0;
    const ahead = joints
      .map((j) => (sign > 0 ? j : { ...j, lo: -j.hi, hi: -j.lo }))
      .filter((j) => j.lo > u * sign && j.lo < end)
      .sort((p, q) => p.lo - q.lo);
    const open = (hi: number) =>
      sign > 0 ? !marked(hi, end) : !marked(-end, -hi);
    const stop = ahead.find((j) => j.through && open(j.hi));

    if (stop) {
      return Math.min(end, stop.give ? stop.lo : stop.hi) * sign;
    }

    // 걸리는 보만 있으면 계속 간다. 마지막 보를 지나 기둥도 없이 길게 남은 선은 벽이나 마감선이다
    const last = ahead.at(-1);
    const held = ends.some((e) => Math.abs(e - end * sign) < 5);

    return last && !held && open(last.hi) && end - last.hi > LEFTOVER
      ? last.hi * sign
      : end * sign;
  };

  return { ...beam, u0: reach(-1), u1: reach(1) };
}

/** 평면도의 보 부호마다 보 위치를 찾는다. 못 찾은 부호는 missing, 일람표에 없는 부호는 unknown */
export function findBeams(
  floorplan: Floorplan,
  rows: BeamRow[],
  columns: Column[],
) {
  const seen = new Set<string>();
  const unknown = new Set<string>();
  const wanted: Wanted[] = [];

  for (const label of floorplan.text) {
    const [text, x, y] = label;
    const [angle] = label.slice(5) as [number];
    const [mark] = beamMarks(text);
    const key = `${mark} ${Math.round(x / 50)},${Math.round(y / 50)}`;

    if (!mark || seen.has(key)) {
      continue;
    }

    seen.add(key);
    const row = beamRowFor(rows, mark);

    if (!row) {
      unknown.add(mark);
      continue;
    }

    const axis = Math.abs((Math.abs(angle) % 180) - 90) < 45 ? 'v' : 'h';
    const [u, v] = axis === 'h' ? [x, y] : [y, x];
    const exact = options(floorplan, columns, row, axis, [u, v], 12);
    wanted.push({
      mark: row.mark,
      u,
      v,
      // 평면도와 일람표의 폭이 다른 보는 그린 폭대로 찾고 화면에서 알린다
      options: exact.length
        ? exact
        : options(floorplan, columns, row, axis, [u, v], 220),
    });
  }

  const beams: Beam[] = [];
  const owners = new Map<Beam, number>();
  const missing: string[] = [];

  for (const want of [...wanted].sort(
    (a, b) => (b.options[0]?.score ?? -9) - (a.options[0]?.score ?? -9),
  )) {
    const { mark } = want;
    const list = want.options.flatMap(({ beam, score }) => {
      const cut = cutAt(beam, want, wanted, columns);
      // 먼저 놓은 보와 겹치면 부호가 있는 쪽의 남은 토막만 쓴다
      const rest = without(
        [[cut.u0, cut.u1]],
        beams.filter((o) => clash(o, cut)).map((o): Span => [o.u0, o.u1]),
      ).find(
        ([lo, hi]) => hi - lo > 400 && want.u > lo - 300 && want.u < hi + 300,
      );

      return rest
        ? [{ score, beam: { ...cut, u0: rest[0], u1: rest[1] } }]
        : [];
    });
    const [spot] = list;
    // 긴 보 하나에 같은 부호를 여러 번 적기도 한다
    const again = want.options
      .slice(0, 1)
      .some(({ beam }) =>
        beams.some(
          (o) =>
            o.mark === mark &&
            clash(o, beam) &&
            want.u > o.u0 &&
            want.u < o.u1 &&
            Math.abs(want.u - (owners.get(o) ?? 0)) > 1000,
        ),
      );

    if (spot && !again) {
      beams.push(spot.beam);
      owners.set(spot.beam, want.u);
    } else if (!again) {
      missing.push(mark);
    }
  }

  return { beams, missing, unknown: [...unknown] };
}
