import type { ReactNode } from 'react';

// 구조일반사항 1.5.1의 그림을 휴대폰에서 읽기 쉽게 다시 그린 것.
// 파란 치수는 정착길이, 주황 치수는 갈고리 끝 연장길이.

function Dimension({
  from,
  to,
  className,
}: {
  from: [number, number];
  to: [number, number];
  className: string;
}) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const [dx, dy] = y1 === y2 ? [0, 6] : [6, 0];

  return (
    <path
      className={className}
      d={`M${x1} ${y1}L${x2} ${y2}M${x1 - dx} ${y1 - dy}L${x1 + dx} ${y1 + dy}M${x2 - dx} ${y2 - dy}L${x2 + dx} ${y2 + dy}`}
    />
  );
}

function Figure({
  title,
  height,
  children,
}: {
  title: string;
  height: number;
  children: ReactNode;
}) {
  return (
    <figure>
      <svg viewBox={`0 0 340 ${height}`} role="img" aria-label={title}>
        {children}
      </svg>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

function Hook90({ length, tail }: { length: string; tail: string }) {
  return (
    <Figure title="90° 표준갈고리" height={208}>
      <path className="face" d="M60 48V178" />
      <path
        className="hatch"
        d="M60 52L46 66M60 70L46 84M60 88L46 102M60 106L46 120M60 124L46 138M60 142L46 156M60 160L46 174"
      />
      <path className="bar" d="M42 76H240A34 34 0 0 1 274 110V192" />
      <path className="guide" d="M280 24V72M214 110H268M214 192H268" />
      <Dimension className="ld" from={[60, 34]} to={[280, 34]} />
      <text className="ld" x="170" y="25" textAnchor="middle">
        ldh {length}
      </text>
      <Dimension className="tail" from={[226, 110]} to={[226, 192]} />
      <text className="tail" x="214" y="148" textAnchor="end">
        12db 이상
      </text>
      <text className="tail" x="214" y="168" textAnchor="end">
        {tail}
      </text>
      <text x="46" y="198">
        위험단면
      </text>
    </Figure>
  );
}

function Hook180({ length, tail }: { length: string; tail: string }) {
  return (
    <Figure title="180° 표준갈고리" height={208}>
      <path className="face" d="M60 48V178" />
      <path
        className="hatch"
        d="M60 52L46 66M60 70L46 84M60 88L46 102M60 106L46 120M60 124L46 138M60 142L46 156M60 160L46 174"
      />
      <path className="bar" d="M42 76H246A28 28 0 0 1 246 132H186" />
      <path className="guide" d="M280 24V100M246 138V164M186 138V164" />
      <Dimension className="ld" from={[60, 34]} to={[280, 34]} />
      <text className="ld" x="170" y="25" textAnchor="middle">
        ldh {length}
      </text>
      <Dimension className="tail" from={[186, 156]} to={[246, 156]} />
      <text className="tail" x="216" y="180" textAnchor="middle">
        4db, 60mm 이상
      </text>
      <text className="tail" x="216" y="199" textAnchor="middle">
        {tail}
      </text>
      <text x="46" y="198">
        위험단면
      </text>
    </Figure>
  );
}

function EndColumn({ hooked }: { hooked: boolean }) {
  return (
    <Figure title="단부기둥에 정착하는 경우" height={186}>
      <path
        className="face"
        d="M90 14V176M200 14V76M320 76H200M320 136H200V176"
      />
      <path
        className="bar"
        d={hooked ? 'M320 90H122A16 16 0 0 0 106 106V160' : 'M320 90H100'}
      />
      <path className="guide" d="M100 40V84M200 40V76" />
      <Dimension className="ld" from={[100, 48]} to={[200, 48]} />
      <text className="ld" x="150" y="38" textAnchor="middle">
        {hooked ? 'ldh' : 'ld'}
      </text>
      {hooked && (
        <>
          <Dimension className="tail" from={[74, 106]} to={[74, 160]} />
          <text className="tail" x="64" y="138" textAnchor="end">
            12db
          </text>
        </>
      )}
      <text x="208" y="56">
        기둥 면 = 위험단면
      </text>
      <text x="260" y="122" textAnchor="middle">
        보
      </text>
      <text x="150" y="172" textAnchor="middle">
        기둥
      </text>
    </Figure>
  );
}

function AdjacentBeam() {
  return (
    <Figure title="인접보에 정착하는 경우" height={186}>
      <path
        className="face"
        d="M20 76H120V14M200 14V76H320M20 136H120V176M200 176V136H320"
      />
      <path className="bar" d="M320 90H66" />
      <path className="guide" d="M66 40V84M200 40V76" />
      <Dimension className="ld" from={[66, 48]} to={[200, 48]} />
      <text className="ld" x="96" y="38" textAnchor="middle">
        ld
      </text>
      <text x="208" y="56">
        기둥 면 = 위험단면
      </text>
      <text x="260" y="122" textAnchor="middle">
        보
      </text>
      <text x="160" y="172" textAnchor="middle">
        기둥
      </text>
    </Figure>
  );
}

export function RebarFigure({
  hooked,
  angle,
  length,
  tail,
}: {
  hooked: boolean;
  angle: 90 | 180;
  length: number;
  tail: number;
}) {
  const size = {
    length: `${length.toLocaleString('ko-KR')}mm`,
    tail: `= ${tail.toLocaleString('ko-KR')}mm`,
  };

  if (!hooked) {
    return (
      <div className="rbfig">
        <AdjacentBeam />
        <EndColumn hooked={false} />
      </div>
    );
  }

  return (
    <div className="rbfig">
      {angle === 90 ? <Hook90 {...size} /> : <Hook180 {...size} />}
      {angle === 90 && <EndColumn hooked />}
    </div>
  );
}
