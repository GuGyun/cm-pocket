import type { ReactNode } from 'react';

import type { Drawing } from '~/lib/details/types';

const anchors: Record<string, 'start' | 'end'> = { ts: 'start', te: 'end' };
const paths = new Set(['c', 'z', 'x', 'g', 'k', 'b', 'r', 'a', 's']);

function Words({
  x,
  y,
  anchor,
  text,
  className,
}: {
  x: number;
  y: number;
  anchor: 'start' | 'middle' | 'end';
  text: string;
  className?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={className}>
      {text.split('|').map((line, i) => (
        <tspan key={line} x={x} dy={i ? 14 : 0}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

const lines = (text: string) => text.split('|').length - 1;

function shape(row: string): ReactNode {
  const [kind = '', ...rest] = row.split(' ');

  if (paths.has(kind)) {
    return <path className={`d-${kind}`} d={rest.join(' ')} />;
  }

  if (kind.startsWith('m')) {
    const [x = 0, y = 0] = rest.slice(0, 2).map(Number);
    const text = rest.slice(2).join(' ');
    const side = { mr: -1, ml: 1 }[kind];

    return side ? (
      <>
        <path
          className="d-m"
          d={`M${x + side} ${y}L${x + side * 8} ${y - 5}V${y + 5}Z`}
        />
        <Words
          className="d-n"
          x={x + side * 11}
          y={y + 4}
          anchor={side > 0 ? 'start' : 'end'}
          text={text}
        />
      </>
    ) : (
      <>
        <path
          className="d-m"
          d={`M${x} ${y - 1}L${x - 5} ${y - 8}H${x + 5}Z`}
        />
        <Words
          className="d-n"
          x={x}
          y={y - 12 - lines(text) * 14}
          anchor="middle"
          text={text}
        />
      </>
    );
  }

  if (kind.startsWith('o') || kind.startsWith('p')) {
    return rest.map((point) => {
      const [x, y] = point.split(',');

      return (
        <circle
          key={point}
          className={`d-o${kind.slice(1)}`}
          cx={x}
          cy={y}
          r={kind.startsWith('p') ? 2.2 : 3.2}
        />
      );
    });
  }

  if (kind.startsWith('t')) {
    const [x = 0, y = 0] = rest.slice(0, 2).map(Number);
    const anchor = anchors[kind] ?? 'middle';

    return <Words x={x} y={y} anchor={anchor} text={rest.slice(2).join(' ')} />;
  }

  const [p = 0, q = 0, r = 0] = rest.slice(0, 3).map(Number);

  if (kind === 'l') {
    const y2 = Number(rest[3]);
    const text = rest.slice(4).join(' ');
    const right = r >= p;

    return (
      <>
        <path className="d-l" d={`M${p} ${q}L${r} ${y2}`} />
        <circle className="d-l" cx={p} cy={q} r="2" />
        <Words
          x={r + (right ? 4 : -4)}
          y={y2 + 4 - lines(text) * 7}
          anchor={right ? 'start' : 'end'}
          text={text}
        />
      </>
    );
  }

  const text = rest.slice(3).join(' ');

  if (kind === 'h' || kind === 'j') {
    return (
      <>
        <path
          className="d-h"
          d={`M${p} ${r}H${q}M${p} ${r - 4}V${r + 4}M${q} ${r - 4}V${r + 4}`}
        />
        <Words
          className="d-n"
          x={(p + q) / 2}
          y={kind === 'h' ? r - 7 - lines(text) * 14 : r + 16}
          anchor="middle"
          text={text}
        />
      </>
    );
  }

  return (
    <>
      <path
        className="d-h"
        d={`M${r} ${p}V${q}M${r - 4} ${p}H${r + 4}M${r - 4} ${q}H${r + 4}`}
      />
      <Words
        className="d-n"
        x={r + (kind === 'v' ? 7 : -7)}
        y={(p + q) / 2 + 4 - lines(text) * 7}
        anchor={kind === 'v' ? 'start' : 'end'}
        text={text}
      />
    </>
  );
}

export function DrawingView({ caption, height, art }: Drawing) {
  return (
    <figure>
      <svg viewBox={`0 0 340 ${height}`} role="img" aria-label={caption}>
        {art
          .split('\n')
          .map((row) => row.trim())
          .filter(Boolean)
          .map((row, i) => (
            // oxlint-disable-next-line react/no-array-index-key
            <g key={i}>{shape(row)}</g>
          ))}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
