import type { ReactNode } from 'react';

import {
  type BaseBars,
  layoutBase,
  type PlacedBase,
} from '~/lib/wall3d/base-layout';
import type { Params } from '~/lib/wall3d/layout';

const mm = (value: number) => Math.round(value).toLocaleString('ko-KR');

const kinds = {
  pad: '독립기초',
  strip: '줄기초',
  mat: '매트기초',
  inner: '매트 안 기둥 밑 보강',
} as const;

/** 철근 하나의 곧은 부분 길이 */
function lengthOf({ lines: [first] }: BaseBars) {
  if (!first) {
    return 0;
  }

  const [[x0, y0], [x1, y1]] = first;

  return Math.hypot(x1 - x0, y1 - y0);
}

function tint({ side, extra }: BaseBars) {
  if (side === 'top') {
    return 'h';
  }

  return extra ? 'u' : 'v';
}

/** 위에서 본 하부근 배치 */
function Top({ base, bars }: { base: PlacedBase; bars: BaseBars[] }) {
  const { width, length, x, y, angle } = base;
  const pad = 260;
  const title = '하부근 평면 (위에서 본 모습)';
  const text = {
    fontSize: 130,
    fill: 'var(--sub)',
    textAnchor: 'middle',
  } as const;
  const [c, s] = [Math.cos(-angle), Math.sin(-angle)];
  const local = ([px, py]: [number, number]) =>
    [(px - x) * c - (py - y) * s, (px - x) * s + (py - y) * c] as const;

  return (
    <figure>
      <figcaption>{title}</figcaption>
      <svg
        viewBox={`${-width / 2 - pad} ${-length / 2 - pad} ${width + pad * 1.4} ${length + pad * 1.4}`}
        role="img"
        aria-label={title}
      >
        <text {...text} x={0} y={-length / 2 - 70}>
          {mm(width)}
        </text>
        <text
          {...text}
          transform={`translate(${-width / 2 - 70} 0) rotate(-90)`}
        >
          {mm(length)}
        </text>
        <rect
          x={-width / 2}
          y={-length / 2}
          width={width}
          height={length}
          fill="var(--cell)"
          stroke="var(--ink)"
          strokeWidth={14}
        />
        {base.piles.map((p) => {
          const [px, py] = local(p);
          return (
            <circle
              key={p.join(',')}
              cx={px}
              cy={py}
              r={250}
              fill="none"
              stroke="var(--sub)"
              strokeWidth={14}
            />
          );
        })}
        {bars
          .filter((b) => b.side === 'bottom')
          .flatMap((b) =>
            b.lines.map(([p, q]) => {
              const [a0, a1] = local(p);
              const [b0, b1] = local(q);
              return (
                <line
                  key={`${b.along} ${p.join(',')}`}
                  x1={a0}
                  y1={a1}
                  x2={b0}
                  y2={b1}
                  stroke={b.extra ? 'var(--bar-u)' : 'var(--bar-v)'}
                  strokeWidth={b.d}
                />
              );
            }),
          )}
      </svg>
    </figure>
  );
}

export function BaseInfo({
  base,
  params,
}: {
  base: PlacedBase;
  params: Params;
}) {
  const { row, mat, kind } = base;
  const bars = layoutBase(base, params);
  const direction = (along: BaseBars['along']) => {
    if (kind === 'strip') {
      return along === 'width' ? '벽 직각 방향' : '벽 길이 방향';
    }

    if (kind === 'mat' || Math.abs(base.width - base.length) < 1) {
      return along === 'width' ? '한 방향' : '직각 방향';
    }

    return `${mm(along === 'width' ? base.width : base.length)}mm 변 방향`;
  };
  const sized = kind === 'pad' || kind === 'inner';
  const items: [string, ReactNode, string?][] = bars.map((b) => [
    `${b.side === 'top' ? '상부근' : '하부근'}${b.extra ? ' 추가' : ''}`,
    `${b.text}, ${sized ? `${mm(lengthOf(b))}mm ` : ''}${b.lines.length}개 (${direction(b.along)})`,
    tint(b),
  ]);
  const wide = kind === 'strip' && row && Math.abs(row.width - base.width) > 70;

  items.push(['종류', kinds[kind]], ['두께', `${mm(base.thickness)}mm`]);

  if (kind === 'strip') {
    items.push([
      '크기',
      `폭 일람표 ${mm(row?.width ?? 0)}mm, 도면 ${mm(base.width)}mm${wide ? ' (불일치, 확인 필요)' : ''}, 길이 약 ${mm(base.length)}mm`,
    ]);
  } else if (kind !== 'mat') {
    items.push(['크기', `${mm(base.width)} × ${mm(base.length)}mm`]);
  }

  if (base.piles.length) {
    items.push(['말뚝', `${base.piles.length}개 (도면의 동그라미 기준)`]);
  }

  items.push([
    '하부근 높이',
    (row?.piled ?? base.piles.length > 0)
      ? '기초 바닥에서 150mm 위 (말뚝머리 100mm + 50mm, 6.2)'
      : `기초 바닥에서 ${params.baseCover}mm 위 (6.1)`,
  ]);

  if (base.host && base.host.thickness >= base.thickness) {
    items.push([
      '추가근 위치',
      '매트 하부근과 겹쳐 보이지 않게 바로 위에 그렸습니다. 매트 하부근 사이에 놓는지는 시공상세도 확인 필요',
    ]);
  }

  if (row?.hooked) {
    items.push([
      '하부근 끝',
      '일람표 단면처럼 위로 꺾음. 길이는 90° 표준갈고리 12db (6.6)',
    ]);
  }

  if (!base.marked) {
    items.push([
      '부호',
      '도면에 부호가 없어 크기가 같은 일람표 칸으로 그렸습니다. 확인 필요',
    ]);
  }

  if (mat) {
    items.push(['근거', `평면도 주기의 ${mat.marks.join(', ')} 기본배근`]);
  } else if (row) {
    items.push(['근거', `${row.source}, ${row.mark} 칸`]);
  } else {
    items.push(['배근', '일람표나 주기에서 배근을 찾지 못했습니다. 확인 필요']);
  }

  return (
    <>
      <dl className="w3info">
        {items.map(([name, value, color], i) => (
          <div key={`${name}${i < bars.length ? i : ''}`}>
            <dt>{name}</dt>
            <dd data-bar={color}>{value}</dd>
          </div>
        ))}
      </dl>
      {sized && (
        <div className="w3cuts">
          <Top base={base} bars={bars} />
        </div>
      )}
    </>
  );
}
