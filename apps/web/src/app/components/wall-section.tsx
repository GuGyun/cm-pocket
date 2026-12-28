import type { ReactNode } from 'react';

import {
  type EndKind,
  type Layout,
  layoutWall,
  type Params,
  type Placed,
} from '~/lib/wall3d/layout';

export const endNames: Record<EndKind, string> = {
  free: '일자형 (5.2.1)',
  tee: 'T형 (5.2.2)',
  corner: '모서리 (5.2.3)',
  through: '같은 줄 벽으로 이어짐',
};

export const sideName = (wall: Placed, end: number) =>
  (wall.axis === 'h' ? ['왼쪽', '오른쪽'] : ['위쪽', '아래쪽'])[end] ?? '';

type Point = [number, number];

const onPlan = (wall: Placed, [u, t]: Point): Point =>
  wall.axis === 'h' ? [wall.u0 + u, wall.c + t] : [wall.c + t, wall.u0 + u];

const outlineOf = (wall: Placed) => {
  const [x, y] = onPlan(wall, [0, -wall.measured / 2]);
  const [x1, y1] = onPlan(wall, [wall.u1 - wall.u0, wall.measured / 2]);

  return { x, y, width: x1 - x, height: y1 - y };
};

function Path({
  wall,
  points,
  color,
  width,
  dashed = false,
}: {
  wall: Placed;
  points: Point[];
  color: string;
  width: number;
  dashed?: boolean;
}) {
  return (
    <polyline
      points={points
        .map((p) => onPlan(wall, p).map(Math.round).join(','))
        .join(' ')}
      fill="none"
      stroke={`var(${color})`}
      strokeWidth={width}
      strokeLinejoin="round"
      strokeDasharray={dashed ? '34 22' : undefined}
    />
  );
}

/** 벽 밖으로 나온 부분의 가운데. 만나는 벽 이름을 쓰는 자리 */
function nameSpot(wall: Placed, other: Placed, view: number[]): Point {
  const [x = 0, y = 0, w = 0, h = 0] = view;
  const o = outlineOf(other);
  const [x0, x1] = [Math.max(o.x, x), Math.min(o.x + o.width, x + w)];
  const [y0, y1] = [Math.max(o.y, y), Math.min(o.y + o.height, y + h)];

  if (other.axis === wall.axis) {
    return [(x0 + x1) / 2, (y0 + y1) / 2];
  }

  const [lo, hi] = other.axis === 'v' ? [y0, y1] : [x0, x1];
  const [a, b] = [wall.c - wall.measured / 2, wall.c + wall.measured / 2];
  const at = a - lo > hi - b ? (lo + a) / 2 : (b + hi) / 2;

  return other.axis === 'v' ? [(x0 + x1) / 2, at] : [at, (y0 + y1) / 2];
}

function Cut({
  title,
  wall,
  walls,
  layout,
  params,
  from,
  to,
}: {
  title: string;
  wall: Placed;
  walls: Placed[];
  layout: Layout;
  params: Params;
  from: number;
  to: number;
}) {
  const side = wall.measured / 2 + 330;
  const [x, y] = onPlan(wall, [from, -side]);
  const [x1, y1] = onPlan(wall, [to, side]);
  const view = [x, y, x1 - x, y1 - y];
  const near = walls.filter((w) => {
    const o = outlineOf(w);
    return o.x < x1 && o.x + o.width > x && o.y < y1 && o.y + o.height > y;
  });
  const hFace = layout.faces.at(-1)?.[1] ?? 0;
  const { cover } = params;
  const mates: ReactNode[] = layout.ubars.flatMap((bar) => {
    const other = bar.mate && layoutWall(bar.mate, params);

    return (other?.ubars ?? [])
      .filter((b) => b.mate === wall && wall.ends[bar.end].kind === 'corner')
      .map((b) => (
        <Path
          key={`${bar.end}-${b.end}`}
          wall={bar.mate as Placed}
          points={b.path}
          color="--bar-u"
          width={14}
          dashed
        />
      ));
  });

  return (
    <figure>
      <figcaption>{title}</figcaption>
      <svg viewBox={view.join(' ')} role="img" aria-label={title}>
        {near.map((w) => (
          <rect
            key={w.id}
            {...outlineOf(w)}
            fill="none"
            stroke="var(--ink)"
            strokeWidth={12}
          />
        ))}
        {near.map((w) => (
          <rect
            key={w.id}
            {...outlineOf(w)}
            fill={w === wall ? 'var(--cell)' : 'var(--fill)'}
          />
        ))}
        {near
          .filter((w) => w !== wall && w.mark)
          .map((w) => {
            const [tx, ty] = nameSpot(wall, w, view);
            return (
              <text
                key={w.id}
                x={tx}
                y={ty}
                fontSize={60}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="var(--sub)"
              >
                {w.mark}
              </text>
            );
          })}
        {!layout.short &&
          [-hFace, hFace].map((t) => (
            <Path
              key={t}
              wall={wall}
              points={[
                [cover, t],
                [layout.length - cover, t],
              ]}
              color="--bar-h"
              width={14}
            />
          ))}
        {mates}
        {layout.ubars.map((bar) => (
          <Path
            key={bar.end}
            wall={wall}
            points={bar.path}
            color="--bar-u"
            width={18}
          />
        ))}
        {layout.ties?.paths.map((path) => (
          <Path
            key={path.join(' ')}
            wall={wall}
            points={path}
            color="--bar-tie"
            width={14}
          />
        ))}
        {layout.vertical.flatMap((bar) =>
          layout.faces.map(([t]) => {
            const [cx, cy] = onPlan(wall, [bar.at, t]);
            return (
              <circle
                key={`${bar.at},${t}`}
                cx={cx}
                cy={cy}
                r={Math.max(13, bar.d / 2 + 3)}
                fill="var(--bar-v)"
              />
            );
          }),
        )}
      </svg>
    </figure>
  );
}

/** 선택한 벽의 끝을 평면도와 같은 방향으로 자른 단면 */
export function WallSection({
  wall,
  walls,
  layout,
  params,
}: {
  wall: Placed;
  walls: Placed[];
  layout: Layout;
  params: Params;
}) {
  const common = { wall, walls, layout, params };
  const { length } = layout;

  if (length <= 1300) {
    return (
      <div className="w3cuts">
        <Cut
          {...common}
          title="수평 단면 (평면도와 같은 방향)"
          from={-60}
          to={length + 60}
        />
      </div>
    );
  }

  return (
    <div className="w3cuts">
      {([0, 1] as const).map((end) => (
        <Cut
          key={end}
          {...common}
          title={`${sideName(wall, end)} 끝, ${endNames[wall.ends[end].kind]}`}
          from={end ? length - 1000 : -60}
          to={end ? length + 60 : 1000}
        />
      ))}
    </div>
  );
}
