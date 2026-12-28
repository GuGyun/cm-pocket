import { floorRange, parseFloors } from '~/lib/wall3d/floors';
import type { Label, Row, Sheet } from '~/lib/wall3d/types';

const MARK = /^(?:C|H|T|TH)?W\d+[A-Z]?(?:\([A-Z0-9]+\))?$/iu;
const HEAD = /^(?:WALL(?:NO\.?|MARK)?|부호|벽체?부호|MARK)$/iu;
const BAR = String.raw`(?:\d+-S?H?D\d+|S?H?D\d+@\d+)`;
const LINE = new RegExp(
  String.raw`^(?<floors>(?:지하)?B?\d+(?:F|층)?(?:~(?:지하)?B?\d+(?:F|층)?)?)(?<th>[1-9]\d0)(?<v>${BAR})(?<h>S?H?D\d+@\d+(?:\(\*\))?)$`,
  'iu',
);

export const isWallMark = (text: string) => MARK.test(text);

export const normalize = (text: string) =>
  text
    .replaceAll(/[！-～]/gu, (c) =>
      String.fromCodePoint((c.codePointAt(0) ?? 0) - 0xfe_e0),
    )
    .replaceAll(/[〜∼⁓]/gu, '~')
    .replaceAll(/[‐-―−]/gu, '-')
    .replaceAll(/\s+/gu, ' ')
    .trim();

const pretty = (bar: string) =>
  bar
    .toUpperCase()
    .replace(/^(?<n>\d+)-/u, '$<n> - ')
    .replace('@', ' @');

const left = (label: Label) => label.x - label.w / 2;

/** 벽체일람표에서 부호별 층·두께·배근 행을 읽는다. 읽지 못한 행은 bad로 돌려준다 */
export function parseSchedule(sheet: Sheet): { rows: Row[]; bad: string[] } {
  const labels = sheet.labels.filter((l) => Math.abs(l.angle) < 5);
  const heads = labels
    .filter((l) => HEAD.test(l.s.replaceAll(' ', '')))
    .sort((a, b) => left(a) - left(b));
  const rows: Row[] = [];
  const bad: string[] = [];

  for (const head of heads) {
    const size = head.h;
    // 같은 높이에 있는 오른쪽 머리글까지가 이 칸, 아래쪽 머리글까지가 이 표
    const next = heads.find(
      (o) => left(o) > left(head) + size * 4 && Math.abs(o.y - head.y) < size,
    );
    const below = heads
      .filter(
        (o) =>
          o.y > head.y + size * 4 && Math.abs(left(o) - left(head)) < size * 8,
      )
      .map((o) => o.y);
    const x0 = left(head) - size * 3;
    const x1 = next ? left(next) - size * 1.5 : Number.POSITIVE_INFINITY;
    const y1 = Math.min(...below, Number.POSITIVE_INFINITY) - size;
    const lines: Label[][] = [];

    for (const l of labels
      .filter(
        (o) =>
          left(o) >= x0 &&
          left(o) < x1 &&
          o.y > head.y + size * 0.7 &&
          o.y < y1,
      )
      .sort((a, b) => a.y - b.y)) {
      const last = lines.at(-1);

      if (last?.[0] && Math.abs(last[0].y - l.y) < size * 0.5) {
        last.push(l);
      } else {
        lines.push([l]);
      }
    }

    let mark = '';

    for (const line of lines) {
      const cells = line.sort((a, b) => left(a) - left(b)).map((l) => l.s);
      let text = cells.join('').replaceAll(' ', '');
      const own =
        /^(?<mark>(?:C|H|T|TH)?W\d+[A-Z]?(?:\([A-Z0-9]+\))?)(?<rest>.*)$/iu;
      const first = cells[0]?.replaceAll(' ', '') ?? '';

      if (isWallMark(first)) {
        mark = first.toUpperCase();
        text = text.slice(first.length);
      } else if (own.test(text) && !LINE.test(text)) {
        const { groups } = own.exec(text) ?? {};
        mark = (groups?.mark ?? '').toUpperCase();
        text = groups?.rest ?? '';
      }

      if (!text) {
        continue;
      }

      const cell = LINE.exec(text)?.groups;
      const floors = cell && parseFloors(cell.floors ?? '');

      if (mark && cell && floors) {
        rows.push({
          mark,
          from: floors[0],
          to: floors[1],
          floors: floorRange(...floors),
          thickness: Number(cell.th),
          v: pretty(cell.v ?? ''),
          h: pretty(cell.h ?? ''),
          source: sheet.name,
        });
      } else if (/D\d+/u.test(text)) {
        bad.push(`${mark} ${text}`.trim());
      }
    }
  }

  return { rows, bad };
}

export const rowFor = (rows: Row[], mark: string, floor: number) =>
  rows.find((r) => r.mark === mark && r.from <= floor && r.to >= floor);
