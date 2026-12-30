export type Axis = 'h' | 'v';

/** 도면에서 꺼낸 선분: x0, y0, x1, y1, 레이어 */
export type Segment = [number, number, number, number, string];

/** 도면 글자. x·y는 글자 가운데, y는 아래로 갈수록 커진다 */
export interface Label {
  s: string;
  x: number;
  y: number;
  /** 글자 높이와 폭 */
  h: number;
  w: number;
  /** 시계 방향 각도(도) */
  angle: number;
  layer: string;
}

/** PDF 한 쪽 또는 DWG 모형공간 전체 */
export interface Sheet {
  name: string;
  segments: Segment[];
  labels: Label[];
  /** 도면 단위 1당 mm. PDF는 치수선에서 구하므로 비워 둔다 */
  scale?: number;
}

export interface Row {
  mark: string;
  /** 층 범위 (지하 1층은 -1, 0층은 없음) */
  from: number;
  to: number;
  floors: string;
  thickness: number;
  v: string;
  h: string;
  source: string;
}

export interface Wall {
  mark: string;
  axis: Axis;
  /** 길이 방향 시작과 끝, 두께 방향 가운데 (mm) */
  u0: number;
  u1: number;
  c: number;
  /** 도면에서 잰 두께 */
  measured: number;
  /** 겹쳐 배근하는 기둥. drawn은 기둥 밖으로 나온 벽 윤곽을 찾았는지 */
  column?: { mark: string; drawn: boolean };
}

/** 바닥에 까는 평면도 (mm) */
export interface Floorplan {
  wall: number[];
  line: number[];
  /** 글자, x, y, 폭, 높이, 각도 */
  text: [string, number, number, number, number, number][];
  /** 기초 평면도에만 있다: 기초를 그린 선, 말뚝 가운데, 주기에 적힌 매트 배근 */
  base?: { line: number[]; piles: Point[]; mats: MatRow[] };
}

export interface Plan {
  id: string;
  title: string;
  source: string;
  from: number;
  to: number;
  /** 도면 단위 1당 mm. 치수선에서 구하지 못하면 0 */
  scale: number;
  floorplan: Floorplan;
}

export interface ColumnRow {
  mark: string;
  from: number;
  to: number;
  floors: string;
  /** 일람표 단면 그림의 가로와 세로 */
  width: number;
  height: number;
  main: string;
  /** 상·하단부와 중앙부 띠철근 */
  end: string;
  middle: string;
  /** 주근 위치. 바깥 주근 중심선을 0~1로 본 비율 */
  bars: [number, number][];
  /** 보조 띠철근이 거는 주근의 위치: x는 세로 방향, y는 가로 방향 띠철근 */
  cross: { x: number[]; y: number[] };
  /** 단면 그림에서 주근 배치를 읽었는지. 아니면 개수로 고르게 나눈 값이다 */
  drawn: boolean;
  source: string;
}

export interface Column {
  mark: string;
  /** 평면도에서 찾은 가운데와 크기 (mm) */
  x: number;
  y: number;
  width: number;
  height: number;
  /** 평면도에서 일람표 그림을 90도 돌려 놓은 기둥 */
  turned: boolean;
}

export interface BeamRow {
  mark: string;
  width: number;
  depth: number;
  /** 바닥 윗면에서 보 윗면까지. 일람표에 VAR로 적힌 보는 단면 그림의 비율로 잰 값 */
  drop: number;
  vary: boolean;
  top: string;
  bottom: string;
  stirrup: string;
  /** 표피철근(X). 양쪽을 합친 개수로 적혀 있다 */
  skin: string;
  /** 바깥 단부터 단마다 주근의 가로 위치. 바깥 주근 중심을 0~1로 본 비율 */
  upper: number[][];
  lower: number[][];
  /** 바깥 스터럽 안쪽에 있는 다리의 가로 위치 */
  legs: number[];
  drawn: boolean;
  source: string;
}

export interface Beam {
  mark: string;
  axis: Axis;
  /** 받침부 사이의 길이 방향 시작과 끝, 폭 방향 가운데 (mm) */
  u0: number;
  u1: number;
  c: number;
  width: number;
}

/** 기초일람표 한 칸 */
export interface BaseRow {
  mark: string;
  /** 독립기초(말뚝 포함), 줄기초, 매트 안 기둥 밑 보강 */
  kind: 'pad' | 'strip' | 'mat';
  /** 일람표 그림의 가로와 세로. 줄기초의 세로와 건축치수로 정하는 세로는 0 */
  width: number;
  length: number;
  thickness: number;
  /** 기둥에서 기초 끝까지 먼 쪽 거리: 가로, 세로 */
  reach: [number, number];
  /** 그림에서 가로로 놓인 철근과 세로로 놓인 철근 */
  across: BaseBar[];
  down: BaseBar[];
  /** 말뚝기초인지 */
  piled: boolean;
  /** 단면 그림에서 하부근 끝을 위로 꺾었는지 */
  hooked: boolean;
  source: string;
}

export interface BaseBar {
  text: string;
  side: 'top' | 'bottom';
  /** B.ADD: 기본 배근에 더하는 철근 */
  extra: boolean;
}

/** 평면도 주기에 적힌 매트기초의 두께와 기본 배근 */
export interface MatRow {
  marks: string[];
  thickness: number;
  bars: BaseBar[];
}

export type Point = [number, number];

/** 평면도에서 찾은 기초 (mm). angle은 도면 오른쪽에서 시계 방향으로 잰 각도(라디안) */
export interface Base {
  mark: string;
  /** 부호 글자가 있는지. 없으면 크기로 일람표를 찾은 것이다 */
  marked: boolean;
  kind: 'pad' | 'strip' | 'mat' | 'inner';
  x: number;
  y: number;
  angle: number;
  /** angle 방향의 폭과 직각 방향의 길이 */
  width: number;
  length: number;
  /** 윤곽 */
  outline: Point[];
  piles: Point[];
}
