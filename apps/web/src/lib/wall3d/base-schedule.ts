import { compact } from '~/lib/wall3d/columns';
import type {
  BaseBar,
  BaseRow,
  Label,
  MatRow,
  Segment,
  Sheet,
} from '~/lib/wall3d/types';

// 기초일람표와 기초 평면도 주기의 해석

const MARK = /^(?:P?W?F|MF)\d+[A-Z]?$/iu;
const INNER = /^MAT기초내부기둥보강$/iu;
const BARS = /S?H?DS?\d+@\d+\((?:T&B|[TB](?:\.?ADD)?)\)/giu;
const THICKNESS = /THK\.?=(?<mm>\d+)/iu;

export const isBaseMark = (text: string) => MARK.test(text.trim());

/** 매트 안에서 기둥 밑을 보강하는 칸의 이름 */
export const INNER_MARK = '매트 내부 기둥보강';

/** "HD16@300(T) HD19@300(B)"를 철근마다 나눈다 */
function parseBaseBars(text: string): BaseBar[] {
  return (text.replaceAll(/\s/gu, '').match(BARS) ?? []).flatMap((bar) => {
    const [size = '', where = ''] = bar.toUpperCase().split('(');
    const pretty = size.replace('@', ' @');
    const extra = where.includes('ADD');
    const top: BaseBar = { text: pretty, side: 'top', extra };
    const bottom: BaseBar = { text: pretty, side: 'bottom', extra };

    if (where.startsWith('T&B')) {
      return [top, bottom];
    }

    return [where.startsWith('T') ? top : bottom];
  });
}

const upright = (l: Label) => Math.abs(Math.abs(l.angle) - 90) < 5;

const number = (l: Label) =>
  /^\d{1,2},?\d{3}$|^\d{3}$/u.test(compact(l))
    ? Number(compact(l).replace(',', ''))
    : 0;

/** 전체 치수와 그것을 둘로 나눈 치수를 찾는다 */
function sizeOf(values: number[]) {
  const total = Math.max(0, ...values);

  for (const a of [...values].sort((p, q) => q - p)) {
    if (a < total && values.includes(total - a)) {
      return { total, reach: a };
    }
  }

  return { total, reach: total / 2 };
}

const foot = (s: Segment) => Math.max(s[1], s[3]);

/** 단면 그림에서 양 끝을 위로 꺾은 하부근이 있는지 본다 */
function hasHooks(segments: Segment[], unit: number) {
  const ends = segments.filter(([x0, y0, x1, y1]) => {
    const length = Math.abs(y1 - y0) * unit;
    return Math.abs(x0 - x1) * unit < 15 && length > 80 && length < 400;
  });
  return ends.some((a) =>
    ends.some((b) => {
      const gap = (b[0] - a[0]) * unit;

      return (
        gap > 600 &&
        Math.abs(foot(a) - foot(b)) * unit < 15 &&
        segments.some(
          ([x0, y0, x1, y1]) =>
            Math.abs(y0 - y1) * unit < 15 &&
            Math.abs(y0 - foot(a)) * unit < 30 &&
            Math.abs(Math.min(x0, x1) - a[0]) * unit < 30 &&
            Math.abs(Math.max(x0, x1) - b[0]) * unit < 30,
        )
      );
    }),
  );
}

/** 표 안에서 부호 칸 아래의 형태 칸과 단면 칸 범위를 찾는다 */
function cellOf(head: Label, segments: Segment[]) {
  const long = head.h * 5;
  const xs = segments
    .filter(
      ([x0, y0, x1, y1]) =>
        Math.abs(x0 - x1) < 0.5 &&
        Math.abs(y0 - y1) > long &&
        Math.min(y0, y1) < head.y &&
        Math.max(y0, y1) > head.y,
    )
    .map((s) => s[0]);
  const left = Math.max(...xs.filter((x) => x < head.x));
  const right = Math.min(...xs.filter((x) => x > head.x));
  const ys = segments
    .filter(
      ([x0, y0, x1, y1]) =>
        Math.abs(y0 - y1) < 0.5 &&
        Math.min(x0, x1) < left + 1 &&
        Math.max(x0, x1) > right - 1 &&
        y0 > head.y,
    )
    .map((s) => s[1])
    .sort((a, b) => a - b)
    .filter((y, i, all) => !i || y - (all[i - 1] ?? 0) > 1);
  const [top, middle, bottom] = ys;

  return Number.isFinite(right - left) && top && middle && bottom
    ? { left, right, top, middle, bottom }
    : undefined;
}

const barsOf = (list: Label[]) => list.flatMap((l) => parseBaseBars(l.s));

/** 위쪽 글자는 세로 철근, 아래쪽 글자는 가로 철근의 규격이다 */
function splitBars(labels: Label[]) {
  const sorted = [...labels].sort((a, b) => a.y - b.y);
  let cut = 0;
  let widest = 0;

  for (const [i, l] of sorted.entries()) {
    const gap = l.y - (sorted[i - 1]?.y ?? l.y);

    if (gap > widest) {
      widest = gap;
      cut = i;
    }
  }

  return {
    down: barsOf(sorted.slice(0, cut)),
    across: barsOf(sorted.slice(cut)),
  };
}

/** 기초일람표에서 부호별 크기, 두께, 방향별 배근을 읽는다 */
export function parseBases(sheet: Sheet): { rows: BaseRow[]; bad: string[] } {
  const rows: BaseRow[] = [];
  const bad: string[] = [];

  // 두께와 상·하부 표시가 붙은 철근이 있는 장만 기초일람표로 본다
  if (
    !sheet.labels.some((l) => THICKNESS.test(compact(l))) ||
    !sheet.labels.some((l) => /기초.*일람표/u.test(l.s))
  ) {
    return { rows, bad };
  }

  for (const head of sheet.labels) {
    const text = compact(head);
    const inner = INNER.test(text);

    if (!inner && !isBaseMark(text)) {
      continue;
    }

    const cell = cellOf(head, sheet.segments);

    if (!cell) {
      continue;
    }

    const within = (x: number, y: number, y0: number, y1: number) =>
      x > cell.left && x < cell.right && y > y0 && y < y1;
    const labels = sheet.labels.filter((l) =>
      within(l.x, l.y, cell.top, cell.middle),
    );
    const thickness = Number(
      labels.map((l) => THICKNESS.exec(compact(l))?.groups?.mm).find(Boolean),
    );
    const flat = labels.filter((l) => !upright(l));
    const x = sizeOf(flat.map(number).filter(Boolean));
    const y = sizeOf(labels.filter(upright).map(number).filter(Boolean));
    const { across, down } = splitBars(
      flat.filter((l) => parseBaseBars(l.s).length),
    );
    // 세로 치수 하나가 "건축치수"면 두 기둥을 함께 받치는 기초다
    const open = labels.some((l) => compact(l) === '건축치수');
    const strip = /WF/iu.test(text);

    if (!thickness || !x.total || !across.length || !down.length) {
      bad.push(head.s);
      continue;
    }

    const section = sheet.segments.filter(
      ([x0, y0, x1, y1]) =>
        within(x0, y0, cell.middle, cell.bottom) &&
        within(x1, y1, cell.middle, cell.bottom),
    );
    // 치수선은 끝 기호만큼 짧을 수 있어 어림한 축척이다
    // 치수선의 길이로 단면 그림의 축척을 구한다
    const unit =
      x.total /
      Math.max(
        1,
        ...sheet.segments
          .filter(
            ([x0, y0, x1, y1]) =>
              Math.abs(y0 - y1) < 0.5 &&
              within(x0, y0, cell.top, cell.middle) &&
              within(x1, y1, cell.top, cell.middle) &&
              flat.some(
                (l) =>
                  number(l) === x.total &&
                  y0 > l.y &&
                  y0 - l.y < l.h * 2 &&
                  Math.abs((x0 + x1) / 2 - l.x) < l.h,
              ),
          )
          .map((s) => Math.abs(s[2] - s[0])),
      );

    let kind: BaseRow['kind'] = strip ? 'strip' : 'pad';

    if (inner) {
      kind = 'mat';
    }

    rows.push({
      mark: inner ? INNER_MARK : text.toUpperCase(),
      kind,
      width: x.total,
      length: strip || open ? 0 : y.total,
      thickness,
      reach: [x.reach, y.reach],
      across,
      down,
      piled:
        /^P/iu.test(text) ||
        sheet.labels.some(
          (l) =>
            within(l.x, l.y, cell.middle, cell.bottom) && /파일/u.test(l.s),
        ),
      hooked: hasHooks(section, unit),
      source: sheet.name,
    });
  }

  return { rows, bad };
}

const bare = (l: Label) => l.s.replaceAll(/\s/gu, '');

/** 평면도 주기에서 "MF1,MF3 기본배근"과 매트기초 두께를 읽는다 */
export function parseMats(sheet: Sheet): MatRow[] {
  const thickness = Number(
    sheet.labels
      .map((l) => /매트기초:(?<mm>\d+)mm/u.exec(bare(l))?.groups?.mm)
      .find(Boolean) ?? 0,
  );

  return sheet.labels
    .filter((l) => /MF\d.*기본배근/iu.test(bare(l)))
    .flatMap((head) => {
      const bars =
        [
          head,
          ...sheet.labels
            .filter(
              (l) =>
                l.y > head.y &&
                l.y - head.y < head.h * 4 &&
                Math.abs(l.x - head.x) < head.w + l.w,
            )
            .sort((a, b) => a.y - b.y),
        ]
          .map((l) => parseBaseBars(l.s))
          .find((list) => list.length) ?? [];

      return bars.length
        ? [
            {
              marks: (bare(head).match(/MF\d+[A-Z]?/giu) ?? []).map((m) =>
                m.toUpperCase(),
              ),
              thickness,
              bars,
            },
          ]
        : [];
    });
}
