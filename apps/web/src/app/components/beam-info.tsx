import type { ReactNode } from 'react';

import {
  type BeamLayout,
  layoutBeam,
  type PlacedBeam,
} from '~/lib/wall3d/beam-layout';
import type { Params } from '~/lib/wall3d/layout';

const mm = (value: number) => Math.round(value).toLocaleString('ko-KR');

/** 보를 길이 방향에서 본 단면 */
function Section({
  beam,
  layout,
  cover,
}: {
  beam: PlacedBeam;
  layout: BeamLayout;
  cover: number;
}) {
  const { width } = beam;
  const { depth, drop } = beam.row;
  const pad = 130;
  const title = '보 단면';
  const text = {
    fontSize: 56,
    fill: 'var(--sub)',
    textAnchor: 'middle',
  } as const;
  const down = (z: number) => -z - drop;
  // 앞의 한 묶음만 그린다. 나머지는 갈고리 위치만 번갈아 바뀐다
  const [hoop, ...rest] = layout.stirrups;
  const front = [
    ...(hoop ? [hoop] : []),
    ...rest.filter((s) => s.kind === 'cross').filter((_, i) => i % 2 === 0),
  ];

  return (
    <figure>
      <figcaption>{title}</figcaption>
      <svg
        viewBox={`${-width / 2 - pad} ${-pad} ${width + pad * 1.4} ${depth + pad * 1.4}`}
        role="img"
        aria-label={`${title}, 피복 ${cover}mm`}
      >
        <text {...text} x={0} y={-40}>
          {width}
        </text>
        <text
          {...text}
          transform={`translate(${-width / 2 - 40} ${depth / 2}) rotate(-90)`}
        >
          {depth}
        </text>
        <rect
          x={-width / 2}
          y={0}
          width={width}
          height={depth}
          fill="var(--cell)"
          stroke="var(--ink)"
          strokeWidth={6}
        />
        {front.map(({ kind, path }) => (
          <polyline
            key={path.join(' ')}
            points={path.map(([t, z]) => `${t},${down(z)}`).join(' ')}
            fill="none"
            stroke={kind === 'hoop' ? 'var(--bar-tie)' : 'var(--bar-u)'}
            strokeWidth={layout.stirrupD}
            strokeLinejoin="round"
          />
        ))}
        {[
          { bars: layout.main, fill: 'var(--bar-v)' },
          { bars: layout.skin, fill: 'var(--bar-h)' },
        ].flatMap(({ bars, fill }) =>
          bars.map(({ t, z, d }) => (
            <circle
              key={`${t},${z}`}
              cx={t}
              cy={down(z)}
              r={d / 2}
              fill={fill}
            />
          )),
        )}
      </svg>
    </figure>
  );
}

const tiers = (lines: number[][]) =>
  lines.length > 1
    ? ` (바깥 단부터 ${lines.map((l) => l.length).join(' + ')})`
    : '';

export function BeamInfo({
  beam,
  params,
}: {
  beam: PlacedBeam;
  params: Params;
}) {
  const { row, width } = beam;
  const layout = layoutBeam(beam, params);
  const off = Math.abs(row.width - width) > 15;
  const legs = row.legs.length + 2;
  const items: [string, ReactNode, string?][] = [
    ['상부근', `${row.top}${tiers(row.upper)}`, 'v'],
    ['하부근', `${row.bottom}${tiers(row.lower)}`, 'v'],
    ['스터럽', row.stirrup, 'tie'],
    [
      '스터럽 다리',
      `${legs}개${row.legs.length ? `. 안쪽 ${row.legs.length}개는 연결철근으로 표시` : ''}`,
      row.legs.length ? 'u' : undefined,
    ],
    ...(row.skin
      ? [
          ['표피철근', `${row.skin} (양쪽 합계)`, 'h'] as [
            string,
            string,
            string,
          ],
        ]
      : []),
    [
      '단면',
      `일람표 ${row.width} × ${mm(row.depth)}mm, 도면 폭 ${mm(width)}mm${off ? ' (불일치, 확인 필요)' : ''}`,
    ],
    ['길이', `약 ${mm(beam.u1 - beam.u0)}mm (받침면 사이, 도면 선 기준)`],
    [
      '스터럽 개수',
      `${layout.count}개. 첫 개는 받침면에서 ${layout.spacing / 2}mm`,
    ],
  ];

  if (row.vary) {
    items.push([
      '보 윗면',
      row.drop
        ? `바닥에서 약 ${mm(row.drop)}mm 아래 (일람표 그림의 비율로 어림, 실제 높이 확인 필요)`
        : '바닥보다 낮음 (VAR). 높이를 읽지 못해 바닥에 맞춰 그렸으니 확인 필요',
    ]);
  }

  if (!row.drawn) {
    items.push([
      '철근 배치',
      '일람표 단면 그림을 읽지 못해 개수만 맞춰 고르게 놓았습니다. 확인 필요',
    ]);
  }

  items.push(['근거', `${row.source}, ${row.mark} 칸`]);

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
        <Section beam={beam} layout={layout} cover={params.beamCover} />
      </div>
    </>
  );
}
