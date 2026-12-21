export const boardKey = 'gamri-board-v1';
export const quickKey = 'gamri-quick-v1';

export const fields = {
  bSite: '현장명',
  bWork: '공종',
  bLoc: '위치',
  bText: '내용',
  bDate: '날짜',
};

export const quickFields = ['bSite', 'bWork'] as const;

export type QuickField = (typeof quickFields)[number];

export type BoardData = Record<
  keyof typeof fields | 'bSize' | 'bStyle' | 'bPos',
  string
>;

export function today() {
  const date = new Date();

  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('-');
}

function read(key: string): Record<string, unknown> {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

export function persist(key: string, value: object) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function initialBoard(): BoardData {
  const data = read(boardKey);

  return {
    bSite: typeof data.bSite === 'string' ? data.bSite : '',
    bWork: typeof data.bWork === 'string' ? data.bWork : '',
    bLoc: '',
    bText: '',
    bDate: today(),
    bSize: data.bSize === 's' || data.bSize === 'l' ? data.bSize : 'm',
    bStyle: data.bStyle === 'green' ? 'green' : 'white',
    bPos:
      typeof data.bPos === 'string' &&
      ['tl', 'tr', 'bl', 'br'].includes(data.bPos)
        ? data.bPos
        : 'br',
  };
}

export function initialQuick(board: BoardData) {
  const data = read(quickKey);

  function values(key: string, selected: string, defaults: string[] = []) {
    const saved = data[key];
    const list = Array.isArray(saved)
      ? saved.filter((s): s is string => typeof s === 'string')
      : defaults;

    return selected && !list.includes(selected) ? [selected, ...list] : list;
  }

  return {
    bSite: values('site', board.bSite),
    bWork: values('work', board.bWork, [
      '가설공사(비계)',
      '거푸집·동바리',
      '철근공사',
      '콘크리트공사',
      '한중 콘크리트',
      '방수공사',
      '조적공사',
      '창호공사',
      '안전시설',
      '자재 반입',
    ]),
  };
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const out = [];

  for (const para of text.split('\n')) {
    let line = '';

    for (const ch of para) {
      const t = line + ch;

      if (ctx.measureText(t).width > maxW && line) {
        out.push(line);
        line = ch;
      } else {
        line = t;
      }
    }

    out.push(line);
  }

  return out;
}

export function drawBoard(
  ctx: CanvasRenderingContext2D,
  W: number,
  Hh: number,
  board: BoardData,
) {
  const rs = Object.entries(fields)
    .map(([key, label]): [string, string] => [
      label,
      key === 'bDate'
        ? board.bDate.replaceAll('-', '.')
        : board[key as keyof BoardData].trim(),
    ])
    .filter(([, value]) => value);

  if (!rs.length) {
    return;
  }

  const scale =
    ({ s: 0.4, m: 0.52, l: 0.66 } as Record<string, number>)[board.bSize] ??
    0.52;
  const green = board.bStyle === 'green';
  const base = Math.min(W, Hh);
  const bw = Math.round(base * scale);
  const fs = bw / 15;
  const lh = fs * 1.32;
  const px = fs * 0.45;
  const py = fs * 0.32;

  const font = `500 ${fs}px "Noto Sans KR",system-ui,sans-serif`;
  const bold = `700 ${fs}px "Noto Sans KR",system-ui,sans-serif`;
  const lw = Math.max(1.5, fs * 0.07);
  const labW = fs * 3.6;
  const valW = bw - labW - px * 2;

  ctx.font = font;
  const laid = rs.map(([a, b]): [string, string[], number] => {
    let ls = wrap(ctx, b, valW);
    const max = a === '내용' ? 4 : 2;

    if (ls.length > max) {
      ls = ls.slice(0, max);
      ls[max - 1] = (ls[max - 1] ?? '').replace(/.$/u, '…');
    }

    return [a, ls, ls.length * lh + py * 2];
  });

  const pos = board.bPos || 'br';
  const bh = laid.reduce((s, r) => s + r[2], 0);
  const x = pos[1] === 'r' ? W - bw : 0;
  const y0 = pos[0] === 'b' ? Hh - bh : 0;

  ctx.fillStyle = green ? '#1f4a36' : '#ffffff';
  ctx.fillRect(x, y0, bw, bh);

  ctx.fillStyle = green ? '#173a2a' : '#eef1f5';
  ctx.fillRect(x, y0, labW, bh);

  ctx.strokeStyle = green ? '#e8efe9' : '#111111';
  ctx.lineWidth = lw;
  ctx.strokeRect(x + lw / 2, y0 + lw / 2, bw - lw, bh - lw);

  ctx.beginPath();
  ctx.moveTo(x + labW, y0);
  ctx.lineTo(x + labW, y0 + bh);

  let y = y0;

  for (const [i, r] of laid.entries()) {
    if (i) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + bw, y);
    }
    y += r[2];
  }

  ctx.stroke();

  ctx.fillStyle = green ? '#ffffff' : '#111111';
  ctx.textBaseline = 'middle';
  y = y0;

  for (const [a, ls, h] of laid) {
    ctx.font = bold;
    ctx.textAlign = 'center';
    ctx.fillText(a, x + labW / 2, y + h / 2);

    ctx.font = font;
    ctx.textAlign = 'left';

    for (const [j, l] of ls.entries()) {
      ctx.fillText(l, x + labW + px, y + py + lh * j + lh / 2);
    }

    y += h;
  }
}
