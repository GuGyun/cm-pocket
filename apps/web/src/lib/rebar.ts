import {
  hookCoverTable,
  hookTable,
  lapTable,
  straightTable,
} from '~/lib/rebar-table';

// 철근 정착·이음길이. 직선 정착과 이음은 현장 구조일반사항(S-101~S-103)
// 표 값을 우선 쓰고, 표에 없는 조건만 같은 식(KDS 14 20 52)으로 구한다.

type Rule = 'simple' | 'slab' | 'found';

export interface Member {
  name: string;
  fck: number;
  rule: Rule;
  // 표의 행 묶음 번호. 상부철근 표가 없으면 top 생략
  rows: { normal: number; top?: number };
}

interface Step {
  label: string;
  text: string;
}

export interface Length {
  // 화면에 보여 줄 값
  value: number;
  calc: number;
  table?: number;
}

export interface HookOptions {
  angle: 90 | 180;
  // 측면 피복 70mm 이상 (90°는 갈고리 넘어선 부분 피복 50mm 이상)
  cover: boolean;
  // 띠철근·스터럽으로 3db 이하 간격 둘러쌈
  ties: boolean;
}

// 공칭지름 (mm)
const diameters: Record<number, number> = {
  10: 9.53,
  13: 12.7,
  16: 15.9,
  19: 19.1,
  22: 22.2,
  25: 25.4,
  29: 28.6,
  32: 31.8,
};

export const sizes = Object.keys(diameters).map(Number);

export const grades = [
  { name: 'SD400', fy: 400 },
  { name: 'SD500', fy: 500 },
  { name: 'SD600', fy: 600 },
];

const tableStrengths = [21, 24, 27, 30, 35];

export const strengths = [...tableStrengths, 40];

export const members: Member[] = [
  { name: '기둥', fck: 27, rule: 'simple', rows: { normal: 0 } },
  { name: '보', fck: 27, rule: 'simple', rows: { normal: 0, top: 1 } },
  { name: '슬래브', fck: 27, rule: 'slab', rows: { normal: 2 } },
  { name: '벽체', fck: 27, rule: 'slab', rows: { normal: 2 } },
  { name: '기초', fck: 24, rule: 'found', rows: { normal: 3, top: 4 } },
];

// 구조재료강도: HD16 이하 SD500, HD19 이상 SD600
export function siteGrade(d: number) {
  return d <= 16 ? 'SD500' : 'SD600';
}

// SD600 사용 시 최소 피복두께 (1.3 피복두께와 비교해 큰 값)
export function minimumCover(rule: Rule, d: number) {
  if (rule === 'simple') {
    return { 29: 50, 32: 60 }[d] ?? 40;
  }

  return { 10: 20, 13: 30, 16: 40, 19: 40, 22: 50, 25: 50, 29: 60 }[d] ?? 70;
}

const ceil = (x: number, min: number) =>
  Math.ceil(Math.max(x, min) / 10 - 1e-9) * 10;

const f = (x: number, digits = 1) =>
  x.toLocaleString('ko-KR', { maximumFractionDigits: digits });

function length(calc: number, table?: number | null): Length {
  return { value: table ?? calc, calc, table: table ?? undefined };
}

export function straight(
  member: Member,
  top: boolean,
  d: number,
  fy: number,
  fck: number,
) {
  const db = diameters[d] ?? d;
  const alpha = top ? 1.3 : 1;
  const size = d <= 19 ? 0.8 : 1;
  const root = Math.sqrt(fck);
  const steps: Step[] = [];
  let raw = (0.6 * db * fy * alpha * size) / root;

  if (member.rule === 'simple') {
    steps.push({
      label: '정착 ld',
      text: `0.6·db·fy/√fck × α × ${size} = 0.6 × ${f(db, 2)} × ${fy} / ${f(root, 3)} × ${alpha} × ${size} = ${f(raw)}mm`,
    });
  } else {
    const c = member.rule === 'found' ? 50 : 20 + db / 2;
    const ratio = Math.min(2.5, c / db);

    raw = (0.9 * db * fy * alpha * size) / root / ratio;
    steps.push(
      {
        label: 'c/db',
        text: `${f(c, 2)} / ${f(db, 2)} = ${f(c / db, 2)}${c / db > 2.5 ? ' → 상한 2.5' : ''}`,
      },
      {
        label: '정착 ld',
        text: `0.9·db·fy/√fck × α·γ ÷ (c/db) = 0.9 × ${f(db, 2)} × ${fy} / ${f(root, 3)} × ${alpha} × ${size} ÷ ${f(ratio, 2)} = ${f(raw)}mm`,
      },
    );
  }

  const block = top ? member.rows.top : member.rows.normal;
  const row = tableStrengths.indexOf(fck);
  const column = sizes.indexOf(d);
  const pick = (table: typeof straightTable) =>
    block === undefined ? undefined : table[fy]?.[block]?.[row]?.[column];

  const ld = length(ceil(raw, 300), pick(straightTable));
  const lap = length(ceil(1.3 * raw, 300), pick(lapTable));

  steps.push({
    label: 'B급 이음',
    text: `1.3 × ${f(raw)} = ${f(1.3 * raw)}mm`,
  });

  return { ld, lap, steps };
}

// 갈고리 정착은 현행 KDS 14 20 52 식 (4.1-4)의 계수 0.24로 계산한다.
// 현장 표(S-101)는 0.25로 작성돼 약 4% 길어서, 비교할 수 있게 함께 돌려준다.
export function hook(d: number, fy: number, fck: number, options: HookOptions) {
  const db = diameters[d] ?? d;
  const root = Math.sqrt(fck);
  // fy 550MPa 초과 철근은 0.8 보정 불가 (KDS 14 20 52 4.1.5(6))
  const tiesAllowed = fy <= 550;
  const ties = options.ties && tiesAllowed;
  const factor = (options.cover ? 0.7 : 1) * (ties ? 0.8 : 1);
  const base = (db * fy) / root;
  const basic = 0.24 * base;
  const raw = basic * factor;
  const min = Math.max(8 * db, 150);
  const table = options.cover ? hookCoverTable : hookTable;
  const site = ties
    ? undefined
    : table[fy]?.[tableStrengths.indexOf(fck)]?.[sizes.indexOf(d)];

  const steps: Step[] = [
    {
      label: '기본 lhb',
      text: `0.24·β·db·fy/(λ√fck) = 0.24 × ${f(db, 2)} × ${fy} / ${f(root, 3)} = ${f(basic)}mm`,
    },
    {
      label: '갈고리 ldh',
      text: `${f(basic)} × ${f(factor, 2)} = ${f(raw)}mm (최소 ${f(min)}mm)`,
    },
  ];
  const calc = ceil(raw, min);
  const ldh: Length = { value: calc, calc, table: site ?? undefined };
  // 구부린 끝에서 더 연장하는 길이 (KDS 14 20 50 4.1.1)
  const tail = Math.ceil(options.angle === 90 ? 12 * db : Math.max(4 * db, 60));

  return { ldh, tail, tiesAllowed, steps };
}
