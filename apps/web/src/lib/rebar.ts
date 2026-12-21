// 철근 정착·이음길이 계산 (KDS 14 20 52, 인장 이형철근)
// 기준값은 '일람표/도면 변환기'(INNO PreCheck 주석 도구 v2.9)의 계산식과
// 현장 구조일반사항 표(117동 14F 수직재 도면 표제란)를 그대로 옮겼다.

export type Rule = 'simple' | 'slab' | 'found';

export interface Member {
  name: string;
  fck: number;
  rule: Rule;
  top: boolean;
  // 현장 구조일반사항 표 값 (D10~D25, 없는 칸은 null)
  ld: (number | null)[];
  ls: (number | null)[];
}

export interface Grade {
  name: string;
  fy: number;
}

interface Step {
  label: string;
  text: string;
}

export interface Result {
  db: number;
  ldRaw: number;
  ld: number;
  lsA: number;
  lsB: number;
  steps: Step[];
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

// 현장 표의 철근 열
export const tableSizes = [10, 13, 16, 19, 22, 25];

export const grades: Grade[] = [
  { name: 'SD400', fy: 400 },
  { name: 'SD500', fy: 500 },
  { name: 'SD600', fy: 600 },
];

export const strengths = [21, 24, 27, 30, 35, 40];

// 현장 강종: D16 이하 SD500(SHD), D19 이상 SD600(UHD)
export function siteGrade(d: number) {
  return d <= 16 ? 'SD500' : 'SD600';
}

export function mark(d: number, grade: string) {
  const prefix: Record<string, string> = {
    SD400: 'HD',
    SD500: 'SHD',
    SD600: 'UHD',
  };

  return `${prefix[grade] ?? 'D'}${d}`;
}

export const rules: Record<Rule, string> = {
  simple: '약산식',
  slab: '정밀식, c = 피복 20 + db/2',
  found: '정밀식, c = 50',
};

export const members: Member[] = [
  {
    name: '기초 상부근',
    fck: 24,
    rule: 'found',
    top: true,
    ld: [null, 490, 610, 880, 1420, 1850],
    ls: [null, 640, 790, 1140, 1840, 2410],
  },
  {
    name: '기초 하부근',
    fck: 24,
    rule: 'found',
    top: false,
    ld: [null, 380, 470, 680, 1090, 1430],
    ls: [null, 490, 610, 880, 1420, 1850],
  },
  {
    name: '슬래브',
    fck: 27,
    rule: 'slab',
    top: false,
    ld: [300, 430, 630, 1030, 1650, 2050],
    ls: [350, 560, 820, 1340, 2150, 2670],
  },
  {
    name: '보 상부근',
    fck: 27,
    rule: 'simple',
    top: true,
    ld: [580, 770, 960, 1380, 2000, 2000],
    ls: [750, 1000, 1250, 1790, 2600, 2980],
  },
  {
    name: '보 하부근',
    fck: 27,
    rule: 'simple',
    top: false,
    ld: [440, 590, 740, 1060, 1540, 1760],
    ls: [580, 770, 960, 1380, 2000, 2290],
  },
  {
    name: '기둥',
    fck: 27,
    rule: 'simple',
    top: false,
    ld: [440, 590, 740, 1060, 1540, 1760],
    ls: [580, 770, 960, 1380, 2000, 2290],
  },
  {
    name: '벽체',
    fck: 27,
    rule: 'slab',
    top: false,
    ld: [300, 430, 630, 1030, 1650, 2050],
    ls: [350, 560, 820, 1340, 2150, 2670],
  },
];

// 300mm 이상, 10mm 단위 올림
function round(x: number) {
  return Math.max(300, Math.ceil(x / 10 - 1e-9) * 10);
}

const f = (x: number, digits = 1) =>
  x.toLocaleString('ko-KR', { maximumFractionDigits: digits });

export function calculate(
  rule: Rule,
  top: boolean,
  d: number,
  fy: number,
  fck: number,
): Result {
  const db = diameters[d] ?? d;
  const alpha = top ? 1.3 : 1;
  const gamma = d <= 19 ? 0.8 : 1;
  const root = Math.sqrt(fck);
  const steps: Step[] = [
    {
      label: '입력',
      text: `db = ${f(db, 2)}mm, fy = ${fy}MPa, fck = ${fck}MPa, √fck = ${f(root, 3)}`,
    },
    {
      label: '계수',
      text: `α = ${alpha}${top ? ' (상부근)' : ''}, β = 1, λ = 1, ${rule === 'simple' ? '크기계수' : 'γ'} = ${gamma}${d <= 19 ? ' (D19 이하)' : ''}`,
    },
  ];
  let ldRaw: number;

  if (rule === 'simple') {
    ldRaw = (0.6 * db * fy * alpha * gamma) / root;
    steps.push({
      label: '약산식',
      text: `ld = 0.6·db·fy·α·β/(λ√fck) × ${gamma} = 0.6 × ${f(db, 2)} × ${fy} × ${alpha} / ${f(root, 3)} × ${gamma} = ${f(ldRaw)}mm`,
    });
  } else {
    const c = rule === 'found' ? 50 : 20 + db / 2;
    const ratio = Math.min(2.5, c / db);
    ldRaw = (0.9 * db * fy * alpha * gamma) / root / ratio;
    steps.push(
      {
        label: '(c+Ktr)/db',
        text: `c = ${rule === 'found' ? '50' : `20 + ${f(db, 2)}/2 = ${f(c, 2)}`}mm, Ktr = 0 → ${f(c / db, 3)}${c / db > 2.5 ? ' → 상한 2.5' : ''}`,
      },
      {
        label: '정밀식',
        text: `ld = 0.9·db·fy·α·β·γ/(λ√fck) ÷ ${f(ratio, 3)} = 0.9 × ${f(db, 2)} × ${fy} × ${alpha} × ${gamma} / ${f(root, 3)} / ${f(ratio, 3)} = ${f(ldRaw)}mm`,
      },
    );
  }

  const ld = round(ldRaw);
  const lsA = round(ldRaw);
  const lsB = round(1.3 * ldRaw);

  steps.push(
    { label: '정착길이', text: `${f(ldRaw)} → ${ld}mm (300 이상, 10mm 올림)` },
    {
      label: '이음길이',
      text: `B급 1.3 × ${f(ldRaw)} = ${f(1.3 * ldRaw)} → ${lsB}mm, A급 1.0ld → ${lsA}mm`,
    },
  );

  return { db, ldRaw, ld, lsA, lsB, steps };
}

export interface HookOptions {
  angle: 90 | 180;
  // ① 측면 피복 70mm 이상 (90°는 갈고리 넘어선 부분 피복 50mm 이상)
  cover: boolean;
  // ②·③ 띠철근·스터럽으로 3db 이하 간격 둘러쌈
  ties: boolean;
}

export interface HookResult {
  lhb: number;
  factor: number;
  ldhRaw: number;
  ldh: number;
  tiesAllowed: boolean;
  steps: Step[];
}

// KDS 14 20 52 4.1.5 표준갈고리를 갖는 인장 이형철근 (β = 1, λ = 1)
export function hook(
  d: number,
  fy: number,
  fck: number,
  options: HookOptions,
): HookResult {
  const db = diameters[d] ?? d;
  const root = Math.sqrt(fck);
  const lhb = (0.24 * db * fy) / root;
  // fy 550MPa 초과 철근은 0.8 보정 불가 (4.1.5(6))
  const tiesAllowed = fy <= 550;
  const coverOk = options.cover && d <= 35;
  const tiesOk = options.ties && tiesAllowed && d <= 35;
  const factor = (coverOk ? 0.7 : 1) * (tiesOk ? 0.8 : 1);
  const ldhRaw = lhb * factor;
  const min = Math.max(8 * db, 150);
  const ldh = Math.ceil(Math.max(ldhRaw, min) / 10 - 1e-9) * 10;
  const used = [coverOk && '피복 0.7', tiesOk && `띠철근 0.8`].filter(Boolean);

  return {
    lhb,
    factor,
    ldhRaw,
    ldh,
    tiesAllowed,
    steps: [
      {
        label: '입력',
        text: `db = ${f(db, 2)}mm, fy = ${fy}MPa, fck = ${fck}MPa, √fck = ${f(root, 3)}`,
      },
      {
        label: '기본정착길이',
        text: `lhb = 0.24·β·db·fy/(λ√fck) = 0.24 × ${f(db, 2)} × ${fy} / ${f(root, 3)} = ${f(lhb)}mm`,
      },
      {
        label: '보정계수',
        text: used.length
          ? `${used.join(' × ')} = ${f(factor, 2)} → ${f(ldhRaw)}mm`
          : '적용 안 함 (1.0)',
      },
      {
        label: '정착길이',
        text: `최소 max(8db = ${f(8 * db)}, 150) = ${f(min)}mm → ldh = ${ldh}mm (10mm 올림)`,
      },
    ],
  };
}
