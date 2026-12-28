import type { ReactNode } from 'react';

import { layoutColumn, type PlacedColumn } from '~/lib/wall3d/column-layout';
import type { Params } from '~/lib/wall3d/layout';

const mm = (value: number) => Math.round(value).toLocaleString('ko-KR');

/** 평면도와 같은 방향으로 자른 기둥 단면 */
function Section({
  column,
  layout,
  cover,
}: {
  column: PlacedColumn;
  layout: ReturnType<typeof layoutColumn>;
  cover: number;
}) {
  const { width, height } = column;
  const pad = 130;
  const title = '수평 단면 (평면도와 같은 방향)';
  const text = {
    fontSize: 56,
    fill: 'var(--sub)',
    textAnchor: 'middle',
  } as const;

  return (
    <figure>
      <figcaption>{title}</figcaption>
      <svg
        viewBox={`${-width / 2 - pad} ${-height / 2 - pad} ${width + pad * 1.4} ${height + pad * 1.4}`}
        role="img"
        aria-label={`${title}, 피복 ${cover}mm`}
      >
        <text {...text} x={0} y={-height / 2 - 40}>
          {width}
        </text>
        <text
          {...text}
          transform={`translate(${-width / 2 - 40} 0) rotate(-90)`}
        >
          {height}
        </text>
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          fill="var(--cell)"
          stroke="var(--ink)"
          strokeWidth={6}
        />
        {layout.ties
          .filter((t, i) => t.kind === 'cross' || i === 0)
          .map(({ kind, path }) => (
            <polyline
              key={path.join(' ')}
              points={path.map((p) => p.join(',')).join(' ')}
              fill="none"
              stroke={kind === 'hoop' ? 'var(--bar-tie)' : 'var(--bar-u)'}
              strokeWidth={layout.tie.d}
              strokeLinejoin="round"
            />
          ))}
        {layout.main.bars.map(([x, y]) => (
          <circle
            key={`${x},${y}`}
            cx={x}
            cy={y}
            r={layout.main.d / 2}
            fill="var(--bar-v)"
          />
        ))}
      </svg>
    </figure>
  );
}

export function ColumnInfo({
  column,
  params,
}: {
  column: PlacedColumn;
  params: Params;
}) {
  const { row, width, height } = column;
  const layout = layoutColumn(column, params);
  const { cross } = row;
  const crossTies = cross.x.length + cross.y.length;
  const items: [string, ReactNode, string?][] = [
    ['주근', row.main, 'v'],
    ['띠철근', `상·하단부 ${row.end}, 중앙부 ${row.middle}`, 'tie'],
    [
      '보조 띠철근',
      crossTies
        ? `한 단에 ${crossTies}개 (일람표 단면 그림 기준)`
        : '없음 (일람표 단면 그림 기준)',
      'u',
    ],
    ['단면', `평면도 방향 가로 ${mm(width)} × 세로 ${mm(height)}mm`],
    [
      '띠철근 단 수',
      `${layout.levels.length}단. 첫 단은 바닥에서 ${layout.tie.end / 2}mm`,
    ],
    ...(layout.zone
      ? [
          [
            '상·하단부 길이',
            `${mm(layout.zone)}mm (4.2.1: 순경간의 1/6, 단면 최대치수, 450mm 중 최댓값)`,
          ] as [string, string],
        ]
      : []),
    ['주근 순간격', `최대 약 ${mm(layout.gap)}mm`],
    ['근거', `${row.source}, ${row.mark}의 ${row.floors} 칸`],
  ];

  if (!row.drawn) {
    items[2] = [
      '주근 배치',
      '일람표 단면 그림을 읽지 못해 개수만 맞춰 고르게 놓았습니다. 보조 띠철근도 빠져 있으니 확인 필요',
    ];
  }

  return (
    <>
      <dl className="w3info">
        {items.map(([name, value, color]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd data-bar={color}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="w3cuts">
        <Section column={column} layout={layout} cover={params.columnCover} />
      </div>
    </>
  );
}
