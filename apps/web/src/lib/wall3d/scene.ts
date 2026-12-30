import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import {
  type BaseBars,
  layoutBase,
  type PlacedBase,
} from '~/lib/wall3d/base-layout';
import {
  type BeamLayout,
  layoutBeam,
  type PlacedBeam,
} from '~/lib/wall3d/beam-layout';
import {
  type ColumnLayout,
  layoutColumn,
  type PlacedColumn,
} from '~/lib/wall3d/column-layout';
import {
  type Bar,
  type Layout,
  layoutWall,
  type Params,
  parseBar,
  type Placed,
} from '~/lib/wall3d/layout';
import type { Floorplan, Point } from '~/lib/wall3d/types';

// 벽과 철근의 3D 화면. 계산은 mm, 화면은 m 단위다

export interface View {
  walls: Placed[];
  columns: PlacedColumn[];
  beams: PlacedBeam[];
  bases: PlacedBase[];
  params: Params;
  /** 정보를 보고 있는 부재 */
  selected: number;
  /** 고른 부재. 하나씩 볼 때는 selected와 같다 */
  chosen: number[];
  /** 고른 부재만 보기 */
  solo: boolean;
  concrete: boolean;
  /** 철근 표시 굵기 배율 */
  bold: number;
}

type Colors = Record<
  'ink' | 'sub' | 'paper' | 'v' | 'h' | 'tie' | 'u' | 'pick',
  THREE.Color
>;

const FONT = "'Pretendard Variable','Noto Sans KR','Malgun Gothic',sans-serif";

const boundsOf = (
  {
    walls,
    columns,
    beams,
    bases,
  }: Pick<View, 'walls' | 'columns' | 'beams' | 'bases'>,
  top: number,
) => {
  const bounds = new THREE.Box3();

  for (const y of [0, top]) {
    for (const w of walls) {
      bounds.expandByPoint(place(w, 0, y, 0));
      bounds.expandByPoint(place(w, w.u1 - w.u0, y, 0));
    }

    for (const w of columns) {
      bounds.expandByPoint(place(frameOf(w), 0, y, 0));
    }
  }

  for (const w of beams) {
    // 층 전체를 볼 때는 바닥 높이로만 잰다
    const low = top && -w.row.drop - w.row.depth;
    bounds.expandByPoint(place(w, 0, 0, 0));
    bounds.expandByPoint(place(w, w.u1 - w.u0, low, 0));
  }

  for (const w of bases) {
    for (const p of w.outline) {
      bounds.expandByPoint(point(p, 0));
      bounds.expandByPoint(point(p, top && -w.thickness));
    }
  }

  return bounds;
};

function free(object: THREE.Object3D) {
  object.traverse((o) => {
    const { geometry, material } = o as THREE.Mesh;
    geometry?.dispose();

    for (const m of [material].flat() as (THREE.Material | undefined)[]) {
      (m as THREE.SpriteMaterial | undefined)?.map?.dispose();
      m?.dispose();
    }
  });
}

type Frame = Pick<Placed, 'axis' | 'u0' | 'c'>;

/** 기둥은 가운데를 0으로 하는 가로 방향 부재로 본다 */
const frameOf = ({ x, y }: PlacedColumn): Frame => ({
  axis: 'h',
  u0: x,
  c: y,
});

const place = (wall: Frame, u: number, z: number, t: number) =>
  wall.axis === 'h'
    ? new THREE.Vector3((wall.u0 + u) / 1e3, z / 1e3, (wall.c + t) / 1e3)
    : new THREE.Vector3((wall.c + t) / 1e3, z / 1e3, (wall.u0 + u) / 1e3);

/** 평면도 좌표와 높이로 놓는다 */
const point = ([x, y]: Point, z: number) =>
  new THREE.Vector3(x / 1e3, z / 1e3, y / 1e3);

/** 꺾인 철근의 모서리를 둥글린다 */
function rounded(path: [number, number][], d: number) {
  const points: [number, number][] = [];

  for (const [i, b] of path.entries()) {
    const a = path[i - 1];
    const c = path[i + 1];

    if (!a || !c) {
      points.push(b);
      continue;
    }

    const back = Math.hypot(a[0] - b[0], a[1] - b[1]);
    const ahead = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const r = Math.min(2.5 * d, back / 2, ahead / 2);
    const mix = (k: 0 | 1, m: number) =>
      (b[k] + ((a[k] - b[k]) * r) / back) * (1 - m) ** 2 +
      2 * b[k] * m * (1 - m) +
      (b[k] + ((c[k] - b[k]) * r) / ahead) * m * m;

    for (let k = 0; k <= 4; k++) {
      points.push([mix(0, k / 4), mix(1, k / 4)]);
    }
  }

  return points;
}

/** 꺾은선을 따라가는 관 모양. 같은 모양을 높이마다 반복해 놓는다 */
function bentBars(
  wall: Frame,
  path: [number, number][],
  d: number,
  bold: number,
  levels: number[],
  color: THREE.Color,
  /** 보처럼 세워서 감는 철근. 이때 levels는 길이 방향 위치다 */
  upright = false,
) {
  const sides = 8;
  const points = rounded(path, d);
  const origin = place(wall, 0, 0, 0);
  const radius = (d * bold) / 2;
  const position: number[] = [];
  const index: number[] = [];

  for (const [i, p] of points.entries()) {
    const a = points[Math.max(0, i - 1)] ?? p;
    const c = points[Math.min(points.length - 1, i + 1)] ?? p;
    const l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1;
    const [nu, nt] = [-(c[1] - a[1]) / l, (c[0] - a[0]) / l];

    for (let k = 0; k < sides; k++) {
      const turn = (k / sides) * 2 * Math.PI;
      const side = radius * Math.cos(turn);
      const [a0, a1] = [p[0] + nu * side, p[1] + nt * side];
      const out = radius * Math.sin(turn);
      const v = (
        upright ? place(wall, out, a1, a0) : place(wall, a0, out, a1)
      ).sub(origin);
      position.push(v.x, v.y, v.z);

      if (i) {
        const n = (i - 1) * sides;
        const m = i * sides;
        const j = (k + 1) % sides;
        index.push(n + k, m + k, n + j, n + j, m + k, m + j);
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(position, 3),
  );
  geometry.setIndex(index);
  geometry.computeVertexNormals();

  const mesh = new THREE.InstancedMesh(
    geometry,
    new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide }),
    levels.length,
  );
  const matrix = new THREE.Matrix4();

  for (const [i, z] of levels.entries()) {
    const {
      x,
      y,
      z: depth,
    } = upright ? place(wall, z, 0, 0) : place(wall, 0, z, 0);
    mesh.setMatrixAt(i, matrix.makeTranslation(x, y, depth));
  }

  mesh.frustumCulled = false;

  return mesh;
}

interface Rod {
  at: THREE.Vector3;
  d: number;
  length: number;
  along: 'x' | 'y' | 'z';
}

function rods(list: Rod[], bold: number, color: THREE.Color) {
  const mesh = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
    new THREE.MeshLambertMaterial({ color }),
    list.length,
  );
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const euler = new THREE.Euler();
  for (const [i, { at, d, length, along }] of list.entries()) {
    euler.set(
      along === 'z' ? Math.PI / 2 : 0,
      0,
      along === 'x' ? Math.PI / 2 : 0,
    );
    turn.setFromEuler(euler);
    const w = (d * bold) / 1e3;
    matrix.compose(at, turn, new THREE.Vector3(w, length / 1e3, w));
    mesh.setMatrixAt(i, matrix);
  }
  mesh.frustumCulled = false;

  return mesh;
}

/** 방향이 자유로운 곧은 철근: 양 끝과 지름 */
type Stick = [THREE.Vector3, THREE.Vector3, number];

function sticks(list: Stick[], bold: number, color: THREE.Color) {
  const mesh = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
    new THREE.MeshLambertMaterial({ color }),
    list.length,
  );
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);

  for (const [i, [a, b, d]] of list.entries()) {
    const along = b.clone().sub(a);
    const length = along.length();
    const w = (d * bold) / 1e3;
    turn.setFromUnitVectors(up, along.normalize());
    matrix.compose(
      a.clone().add(b).multiplyScalar(0.5),
      turn,
      new THREE.Vector3(w, length, w),
    );
    mesh.setMatrixAt(i, matrix);
  }

  mesh.frustumCulled = false;

  return mesh;
}

/** 평면 윤곽을 아래로 두께만큼 늘린 덩어리 */
function slabOf(outline: Point[], thickness: number) {
  const shape = new THREE.Shape(
    outline.map(([x, y]) => new THREE.Vector2(x / 1e3, -y / 1e3)),
  );

  return new THREE.ExtrudeGeometry(shape, {
    depth: thickness / 1e3,
    bevelEnabled: false,
  }).rotateX(-Math.PI / 2);
}

function floorMesh(plan: Floorplan, colors: Colors) {
  const floor = new THREE.Group();
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];

  const base = plan.base?.line ?? [];

  for (const points of [plan.wall, plan.line, base]) {
    for (let i = 0; i < points.length; i += 2) {
      const [x = 0, y = 0] = [points[i], points[i + 1]];
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
  }

  const paper = new THREE.Mesh(
    new THREE.PlaneGeometry((x1 - x0) / 1e3 + 2, (y1 - y0) / 1e3 + 2).rotateX(
      -Math.PI / 2,
    ),
    new THREE.MeshBasicMaterial({ color: colors.paper, depthWrite: false }),
  );
  paper.position.set((x0 + x1) / 2e3, 0, (y0 + y1) / 2e3);
  paper.renderOrder = -9;
  floor.add(paper);

  const lines = (points: number[], color: THREE.Color, opacity: number) => {
    const flat = new Float32Array((points.length / 2) * 3);

    for (let i = 0, k = 0; i < points.length; i += 2) {
      flat[k++] = (points[i] ?? 0) / 1e3;
      flat[k++] = 0.002;
      flat[k++] = (points[i + 1] ?? 0) / 1e3;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(flat, 3));
    const mesh = new THREE.LineSegments(
      geometry,
      new THREE.LineBasicMaterial({
        color,
        opacity,
        transparent: true,
        depthWrite: false,
      }),
    );
    mesh.renderOrder = -8;
    floor.add(mesh);
  };

  lines(plan.line, colors.sub, 0.6);
  lines(plan.wall, colors.ink, plan.base ? 0.4 : 1);
  lines(base, colors.ink, 1);

  // 글자는 한 장의 글자판에 모아 그린다
  const size = 2048;
  const row = 58;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');

  if (!context) {
    return floor;
  }

  context.font = `600 44px ${FONT}`;
  context.textBaseline = 'middle';
  context.fillStyle = colors.ink.getStyle();
  const spots = new Map<string, [number, number, number]>();
  let [left, top] = [4, 0];
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];

  for (const [text, x, y, w, h, angle] of plan.text) {
    let spot = spots.get(text);

    if (!spot) {
      const width = Math.min(2000, Math.ceil(context.measureText(text).width));

      if (left + width + 8 > size) {
        left = 4;
        top += row;
      }

      if (top + row > size) {
        continue;
      }

      spot = [left, top, width];
      spots.set(text, spot);
      context.fillText(text, left, top + row / 2, 2000);
      left += width + 8;
    }

    const turn = (angle * Math.PI) / 180;
    const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
    const n = position.length / 3;

    for (const [i, j] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ] as const) {
      const [u, v] = [(i * w) / 2, j * h * 0.66];
      position.push(
        (x + u * cos - v * sin) / 1e3,
        0.004,
        (y + u * sin + v * cos) / 1e3,
      );
      uv.push(
        (spot[0] + ((i + 1) / 2) * spot[2]) / size,
        1 - (spot[1] + ((j + 1) / 2) * row) / size,
      );
    }

    index.push(n, n + 2, n + 1, n, n + 3, n + 2);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(position, 3),
  );
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const letters = new THREE.Mesh(
    geometry,
    new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  letters.renderOrder = -7;
  floor.add(letters);

  return floor;
}

const pair = (bars: Bar[], from: number, to: number) => {
  const i = Math.min(to - 1, Math.floor((from + to) / 2));
  return [bars[Math.max(0, i)], bars[i + 1]] as const;
};
const level = (levels: number[], f: number) =>
  levels[Math.min(levels.length - 1, Math.floor(levels.length * f))] ?? 0;

const TOUCH_ROTATE = 0.25;
const TOUCH_PAN = 0.6;

/** 추가 하부근은 기본 배근과 다른 색으로 그린다 */
const colorOf = ({ side, extra }: BaseBars, c: Colors) => {
  if (side === 'top') {
    return c.h;
  }

  return extra ? c.u : c.v;
};

const pilesOf = ({ thickness }: PlacedBase, piles: Point[]) =>
  piles.map((p): Stick => [
    point(p, -thickness - 900),
    point(p, -thickness + 100),
    500,
  ]);

export function createScene(box: HTMLElement, onPick: (id: number) => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const canvas = renderer.domElement;
  box.prepend(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 600);
  const controls = new OrbitControls(camera, canvas);
  const sun = new THREE.DirectionalLight(0xff_ff_ff, 1.9);
  sun.position.set(20, 40, 10);
  scene.add(new THREE.HemisphereLight(0xff_ff_ff, 0x88_90_a8, 3), sun);
  controls.mouseButtons = {
    LEFT: THREE.MOUSE.ROTATE,
    MIDDLE: THREE.MOUSE.PAN,
    RIGHT: THREE.MOUSE.PAN,
  };

  let root = new THREE.Group();
  let floor = new THREE.Group();
  let plan: Floorplan | undefined;
  let view: View | undefined;
  let boxes: THREE.Mesh[] = [];
  let notes: THREE.Sprite[] = [];
  let pending = 0;
  scene.add(root, floor);

  const draw = () => {
    pending ||= requestAnimationFrame(() => {
      pending = 0;
      renderer.render(scene, camera);
    });
  };

  const colors = (): Colors => {
    const probe = document.createElement('i');
    box.append(probe);
    const read = (name: string) => {
      probe.style.color = `var(${name})`;
      return new THREE.Color(getComputedStyle(probe).color);
    };
    const found = {
      ink: read('--ink'),
      sub: read('--sub'),
      paper: read('--cell'),
      v: read('--bar-v'),
      h: read('--bar-h'),
      tie: read('--bar-tie'),
      u: read('--bar-u'),
      pick: read('--bar-pick'),
    };
    probe.remove();

    return found;
  };

  /** 화면에서 크기가 일정한 글자표 */
  const fit = (sprite: THREE.Sprite) => {
    const { px, ratio } = sprite.userData as { px: number; ratio: number };
    const k =
      (px / box.clientHeight) *
      2 *
      Math.tan(((camera.fov / 2) * Math.PI) / 180);
    sprite.scale.set(k * ratio, k, 1);
  };

  const label = (
    text: string,
    color: THREE.Color,
    paper: THREE.Color,
    at: THREE.Vector3,
    center: [number, number],
  ) => {
    const image = document.createElement('canvas');
    const context = image.getContext('2d');

    if (!context) {
      return;
    }

    const font = `800 48px ${FONT}`;
    context.font = font;
    image.width = Math.ceil(context.measureText(text).width) + 36;
    image.height = 76;
    context.fillStyle = paper.getStyle();
    context.fillRect(0, 0, image.width, 76);
    context.strokeStyle = color.getStyle();
    context.fillStyle = color.getStyle();
    context.lineWidth = 4;
    context.strokeRect(2, 2, image.width - 4, 72);
    context.font = font;
    context.textBaseline = 'middle';
    context.fillText(text, 18, 40);
    const map = new THREE.CanvasTexture(image);
    map.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map,
        depthTest: false,
        sizeAttenuation: false,
      }),
    );
    sprite.center.set(...center);
    sprite.position.copy(at);
    sprite.renderOrder = 9;
    sprite.userData = {
      px: box.clientWidth < 600 ? 24 : 30,
      ratio: image.width / 76,
    };
    notes.push(sprite);
    fit(sprite);
    root.add(sprite);
  };

  // 고른 것만 볼 때는 그 가운데 정보를 보고 있는 부재를 강조한다
  const marked = (id: number) =>
    view?.solo ? id === view.selected : Boolean(view?.chosen.includes(id));

  const tag = (
    member: { id: number; mark: string; row?: unknown },
    at: THREE.Vector3,
    ink: THREE.Color,
  ) => {
    const on = marked(member.id);
    const image = document.createElement('canvas');
    image.width = 256;
    image.height = 80;
    const context = image.getContext('2d');

    if (!context) {
      return;
    }

    context.font = `700 52px ${FONT}`;
    context.textAlign = 'center';
    context.fillStyle = ink.getStyle();
    context.globalAlpha = member.row || on ? 1 : 0.55;
    context.fillText(member.mark, 128, 58);
    const map = new THREE.CanvasTexture(image);
    map.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map, depthTest: false }),
    );
    const k = on ? 1.3 : 0.9;
    sprite.scale.set(k * 3.2, k, 1);
    sprite.position.copy(at);
    root.add(sprite);
  };

  const line = (points: THREE.Vector3[], color: THREE.Color) => {
    const mesh = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({
        color,
        depthTest: false,
        transparent: true,
      }),
    );
    mesh.renderOrder = 8;
    root.add(mesh);
  };

  /** 한 벽만 볼 때 철근 종류마다 규격과 간격을 대표로 한 번씩 적는다 */
  const annotate = (wall: Placed, l: Layout, params: Params, c: Colors) => {
    const { row } = wall;
    const front = l.faces.at(-1);

    if (!row || !front) {
      return;
    }

    const narrow = box.clientWidth < 600;
    const away = wall.axis === 'h' ? 1 : -1;
    const near = away > 0 ? l.length : 0;
    const far = l.length - near;
    const gap = Math.max(90, Math.max(l.length, params.height) * 0.03);
    const [vFace, hFace] = front;
    const at = (u: number, z: number) => place(wall, u, z, hFace);
    const [v1, v2] = pair(l.vertical, ...l.core);

    if (v1 && v2) {
      const top = (u: number, z: number) => place(wall, u, z, vFace);
      const z = params.height + gap;
      const mid = (v1.at + v2.at) / 2;
      line(
        [
          top(v1.at, params.height),
          top(v1.at, z + gap * 0.3),
          top(v2.at, params.height),
          top(v2.at, z + gap * 0.3),
          top(v1.at, z),
          top(v2.at, z),
          top(mid, z),
          top(mid, z + gap * 1.4),
        ],
        c.v,
      );
      const about = parseBar(row.v).count
        ? ` (약 @${Math.round((v2.at - v1.at) / 10) * 10})`
        : '';
      label(
        `수직근 ${row.v}${about}`,
        c.v,
        c.paper,
        top(mid, z + gap * 1.4),
        [0.5, 0],
      );
    }

    const [h1, h2] = pair(l.horizontal, 0, l.horizontal.length - 1);

    if (h1 && h2) {
      const u = near + away * gap;
      const s = near - away * params.cover;
      const mid = (h1.at + h2.at) / 2;
      const end = at(u + away * gap * 1.4, mid);
      line(
        [
          at(s, h1.at),
          at(u + away * gap * 0.3, h1.at),
          at(s, h2.at),
          at(u + away * gap * 0.3, h2.at),
          at(u, h1.at),
          at(u, h2.at),
          at(u, mid),
          end,
        ],
        c.h,
      );
      label(
        `수평근 ${row.h}`,
        c.h,
        c.paper,
        end,
        narrow ? [0.75, 1.3] : [0, 0.5],
      );
    }

    const { size } = parseBar(row.h);
    const farBar = l.ubars.find((b) => (b.end ? l.length : 0) === far);
    const nearBar = l.ubars.find((b) => (b.end ? l.length : 0) === near);
    // 양 끝의 간격이 같으면 한 곳만 적는다
    const shown = [
      farBar,
      farBar && nearBar?.spacing === farBar.spacing ? undefined : nearBar,
    ];

    for (const bar of shown) {
      if (!bar) {
        continue;
      }

      const own = bar === farBar;
      const z = level(bar.levels, own ? 0.7 : 0.82);
      const out = own ? -away : away;
      const from = own ? far : near;
      const end = at(from + out * gap * 1.7, z);
      line([at(from - out * params.cover, z), end], c.u);
      let center: [number, number] = own ? [1, 0.5] : [0, 0.5];

      if (narrow) {
        center = [0.5, 1.2];
      }

      label(`U-BAR HD${size} @${bar.spacing}`, c.u, c.paper, end, center);
    }

    const tie = l.ties?.paths[near ? 0 : (l.ties?.paths.length ?? 1) - 1];

    if (l.ties && tie?.[2]) {
      const z = level(l.ties.levels, narrow ? 0.08 : 0.3);
      const end = at(far - away * gap * 1.7, z);
      line([at(tie[2][0], z), end], c.tie);
      label(`띠철근 HD${size} @${l.ties.spacing}`, c.tie, c.paper, end, [
        narrow ? 0.3 : 1,
        0.5,
      ]);
    }
  };

  /** 콘크리트 상자와 모서리 선. 눌러서 고를 수 있다 */
  const solid = (
    id: number,
    size: [number, number, number] | THREE.BufferGeometry,
    at: THREE.Vector3,
    plain: number,
    c: Colors,
  ) => {
    const on = marked(id);
    const geometry = Array.isArray(size)
      ? new THREE.BoxGeometry(size[0] / 1e3, size[1] / 1e3, size[2] / 1e3)
      : size;
    let opacity = 0;

    if (view?.concrete) {
      opacity = on ? 0.2 : plain;
    }

    const body = new THREE.Mesh(
      geometry,
      new THREE.MeshLambertMaterial({
        color: on ? c.pick : 0x9a_a3_b8,
        transparent: true,
        opacity,
        depthWrite: false,
      }),
    );
    body.position.copy(at);
    body.userData.id = id;
    boxes.push(body);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry),
      new THREE.LineBasicMaterial({
        color: c.ink,
        transparent: true,
        opacity: on ? 0.9 : 0.3,
      }),
    );
    edges.position.copy(at);
    root.add(body, edges);
  };

  /** 한 기둥만 볼 때 주근과 띠철근의 규격을 적는다 */
  const annotateColumn = (
    column: PlacedColumn,
    l: ColumnLayout,
    params: Params,
    c: Colors,
  ) => {
    const { row, width, height } = column;
    const narrow = box.clientWidth < 600;
    const at = (u: number, z: number, t: number) =>
      place(frameOf(column), u, z, t);
    const gap = params.height * 0.05;
    const top = at(0, params.height + gap, 0);
    line([at(0, params.height, 0), top], c.v);
    label(`주근 ${row.main}`, c.v, c.paper, top, [0.5, 0]);
    const front = height / 2 - params.columnCover;
    const middle = level(l.levels, 0.5);
    const side = at(width / 2 + gap, middle, front);
    line([at(width / 2 - params.columnCover, middle, front), side], c.tie);
    label(
      l.zone ? `중앙부 ${row.middle}` : `띠철근 ${row.middle}`,
      c.tie,
      c.paper,
      side,
      narrow ? [0.2, 0.5] : [0, 0.5],
    );

    if (l.zone) {
      const low = level(l.levels, 0.06);
      const end = at(width / 2 + gap, low, front);
      line([at(width / 2 - params.columnCover, low, front), end], c.tie);
      label(`상·하단부 ${row.end}`, c.tie, c.paper, end, [
        narrow ? 0.2 : 0,
        0.5,
      ]);
    }
  };

  /** 한 보만 볼 때 주근, 스터럽, 표피철근의 규격을 적는다 */
  const annotateBeam = (beam: PlacedBeam, l: BeamLayout, c: Colors) => {
    const { row, width } = beam;
    const length = beam.u1 - beam.u0;
    // 좁은 화면에서는 위쪽 단추에 가리지 않게 보 가운데에 적는다
    const narrow = box.clientWidth < 600;
    const high = -row.drop - 60;
    const low = -row.drop - row.depth + 60;
    const lines: [
      string,
      THREE.Color,
      [number, number],
      [number, number],
      [number, number],
    ][] = [
      [`상부근 ${row.top}`, c.v, [length * 0.3, high], [0, 450], [0.5, 0]],
      [`하부근 ${row.bottom}`, c.v, [length * 0.3, low], [0, -450], [0.5, 1]],
      [
        `스터럽 ${row.stirrup}`,
        c.tie,
        [length * 0.75, narrow ? (high + low) / 2 : high],
        [0, narrow ? 0 : 900],
        [0.5, narrow ? 0.5 : 0],
      ],
    ];

    if (row.skin && l.skin[1]) {
      lines.push([
        `표피철근 ${row.skin}`,
        c.h,
        [length * 0.72, l.skin.at(-1)?.z ?? low],
        [0, low - (l.skin.at(-1)?.z ?? low) - 450],
        [0.5, 1],
      ]);
    }

    for (const [text, color, [u, z], [du, dz], center] of lines) {
      const end = place(beam, u + du, z + dz, width / 2);
      line([place(beam, u, z, width / 2), end], color);
      label(text, color, c.paper, end, center);
    }
  };

  /** 한 기초만 볼 때 방향마다 철근 규격을 적는다 */
  const annotateBase = (base: PlacedBase, bars: BaseBars[], c: Colors) => {
    for (const bar of bars) {
      const [from, to] = bar.lines[Math.floor(bar.lines.length / 2)] ?? [];

      if (from && to) {
        const start = point(bar.along === 'width' ? to : from, bar.z);
        const end = start.clone();
        end.y = bar.side === 'top' ? 0.7 : -base.thickness / 1e3 - 0.35;

        if (bar.along === 'length') {
          end.y += bar.side === 'top' ? 0.45 : -0.35;
        }

        const color = colorOf(bar, c);
        line([start, end], color);
        label(
          `${bar.side === 'top' ? '상부근' : '하부근'} ${bar.text}`,
          color,
          c.paper,
          end,
          [0.5, bar.side === 'top' ? 0 : 1],
        );
      }
    }
  };

  const drawBases = (bases: PlacedBase[], c: Colors) => {
    if (!view) {
      return;
    }

    const { solo, chosen, selected, params, bold } = view;
    const groups = new Map<THREE.Color, Stick[]>();
    const piles: Stick[] = [];

    for (const base of bases) {
      if (solo && !chosen.includes(base.id)) {
        continue;
      }

      const { thickness, kind } = base;
      // 매트와 겹친 기둥 밑 네모를 먼저 누를 수 있게 조금 올린다
      const lift = kind === 'inner' ? 5 : 0;
      solid(
        base.id,
        slabOf(base.outline, thickness + lift),
        new THREE.Vector3(0, -thickness / 1e3, 0),
        kind === 'mat' ? 0.12 : 0.22,
        c,
      );
      const bars = layoutBase(base, params);

      for (const bar of bars) {
        const color = colorOf(bar, c);
        const list = groups.get(color) ?? [];
        groups.set(color, list);

        for (const [p, q] of bar.lines) {
          list.push([point(p, bar.z), point(q, bar.z), bar.d]);

          if (bar.hook) {
            list.push(
              [point(p, bar.z), point(p, bar.z + bar.hook), bar.d],
              [point(q, bar.z), point(q, bar.z + bar.hook), bar.d],
            );
          }
        }
      }

      // 말뚝은 머리 100mm가 묻힌 짧은 토막으로만 보인다. 매트 안 기둥 밑과 겹치면 한 번만 그린다
      if (kind !== 'mat' || solo || !bases.some((b) => b.kind === 'inner')) {
        piles.push(...pilesOf(base, base.piles));
      } else {
        piles.push(
          ...pilesOf(
            base,
            base.piles.filter(
              (p) =>
                !bases.some((b) => b.kind === 'inner' && b.piles.includes(p)),
            ),
          ),
        );
      }

      if (solo && base.id === selected) {
        annotateBase(base, bars, c);
      } else if (kind !== 'inner') {
        tag(base, point([base.x, base.y], 350), c.ink);
      }
    }

    root.add(sticks(piles, 1, c.sub));

    for (const [color, list] of groups) {
      root.add(sticks(list, bold, color));
    }
  };

  const build = () => {
    notes = [];
    boxes = [];
    scene.remove(root);
    free(root);
    root = new THREE.Group();
    scene.add(root);

    if (!view) {
      return;
    }

    drawBases(view.bases, colors());
    const { walls, columns, beams, params, selected, chosen, solo, bold } =
      view;
    const clear = params.height - params.slab;
    const c = colors();
    const vertical: Rod[] = [];
    const horizontal: Rod[] = [];
    // 모서리에서 두 벽이 함께 쓰는 수직근은 한 번만 놓는다
    const taken = new Set<string>();

    for (const wall of walls) {
      const noted = solo && wall.id === selected;

      if (solo && !chosen.includes(wall.id)) {
        continue;
      }

      const length = wall.u1 - wall.u0;
      const [x, z] =
        wall.axis === 'h' ? [length, wall.thickness] : [wall.thickness, length];
      solid(
        wall.id,
        [x, clear, z],
        place(wall, length / 2, clear / 2, 0),
        wall.row ? 0.16 : 0.42,
        c,
      );

      if (!noted && wall.mark) {
        tag(wall, place(wall, length / 2, params.height + 500, 0), c.ink);
      }

      const l = layoutWall(wall, params);

      if (!l) {
        continue;
      }

      const { d } = parseBar(wall.row?.h ?? '');

      for (const bar of l.ubars) {
        root.add(bentBars(wall, bar.path, d, bold, bar.levels, c.u));
      }

      for (const path of l.ties?.paths ?? []) {
        root.add(bentBars(wall, path, d, bold, l.ties?.levels ?? [], c.tie));
      }

      for (const [v, h] of l.faces) {
        for (const bar of l.vertical) {
          const at = place(wall, bar.at, params.height / 2, v);
          const cell = (i: number, k: number) =>
            `${Math.round(at.x / 0.02) + i},${Math.round(at.z / 0.02) + k}`;

          if (!taken.has(cell(0, 0))) {
            for (const i of [-1, 0, 1]) {
              for (const k of [-1, 0, 1]) {
                taken.add(cell(i, k));
              }
            }

            vertical.push({
              at,
              d: bar.d,
              length: params.height,
              along: 'y',
            });
          }
        }

        if (!l.short) {
          for (const bar of l.horizontal) {
            horizontal.push({
              at: place(wall, length / 2, bar.at, h),
              d: bar.d,
              length: length - 2 * params.cover,
              along: wall.axis === 'h' ? 'x' : 'z',
            });
          }
        }
      }

      if (noted) {
        annotate(wall, l, params, c);
      }
    }

    for (const column of columns) {
      if (solo && !chosen.includes(column.id)) {
        continue;
      }

      const frame = frameOf(column);
      const l = layoutColumn(column, params);
      solid(
        column.id,
        [column.width, clear, column.height],
        place(frame, 0, clear / 2, 0),
        0.22,
        c,
      );

      for (const [u, t] of l.main.bars) {
        vertical.push({
          at: place(frame, u, params.height / 2, t),
          d: l.main.d,
          length: params.height,
          along: 'y',
        });
      }

      for (const { kind, path, levels } of l.ties) {
        root.add(
          bentBars(
            frame,
            path,
            l.tie.d,
            bold,
            levels,
            kind === 'hoop' ? c.tie : c.u,
          ),
        );
      }

      if (solo && column.id === selected) {
        annotateColumn(column, l, params, c);
      } else {
        tag(column, place(frame, 0, params.height + 500, 0), c.ink);
      }
    }

    const main: Rod[] = [];

    for (const beam of beams) {
      if (solo && !chosen.includes(beam.id)) {
        continue;
      }

      const { row, width } = beam;
      const length = beam.u1 - beam.u0;
      const l = layoutBeam(beam, params);
      const flat = beam.axis === 'h';
      solid(
        beam.id,
        [flat ? length : width, row.depth, flat ? width : length],
        place(beam, length / 2, -row.drop - row.depth / 2, 0),
        0.22,
        c,
      );

      for (const { list, bars } of [
        { list: main, bars: l.main },
        { list: horizontal, bars: l.skin },
      ]) {
        for (const { t, z, d } of bars) {
          list.push({
            at: place(beam, length / 2, z, t),
            d,
            length,
            along: flat ? 'x' : 'z',
          });
        }
      }

      for (const { kind, path, at } of l.stirrups) {
        const color = kind === 'hoop' ? c.tie : c.u;
        root.add(bentBars(beam, path, l.stirrupD, bold, at, color, true));
      }

      if (solo && beam.id === selected) {
        annotateBeam(beam, l, c);
      } else {
        tag(beam, place(beam, length / 2, 250, 0), c.ink);
      }
    }

    root.add(
      rods(vertical, bold, c.v),
      rods(main, bold, c.v),
      rods(horizontal, bold, c.h),
    );
    draw();
  };

  const lay = () => {
    scene.remove(floor);
    free(floor);
    floor = plan ? floorMesh(plan, colors()) : new THREE.Group();
    scene.add(floor);
    draw();
  };

  /** 층 전체 또는 고른 부재가 화면에 차도록 시점을 옮긴다 */
  const look = (all: boolean) => {
    const wall = view?.walls.find((w) => w.id === view?.selected);
    const column = view?.columns.find((w) => w.id === view?.selected);
    const beam = view?.beams.find((w) => w.id === view?.selected);
    const base = view?.bases.find((w) => w.id === view?.selected);
    const height = view?.params.height ?? 2900;
    const direction = new THREE.Vector3(0.25, 0.85, 0.75);
    let center = new THREE.Vector3(0, 1, 0);
    let radius = 12;

    if (!all && view?.solo && view.chosen.length > 1) {
      const { chosen } = view;
      const bounds = boundsOf(
        {
          walls: view.walls.filter((w) => chosen.includes(w.id)),
          columns: view.columns.filter((w) => chosen.includes(w.id)),
          beams: view.beams.filter((w) => chosen.includes(w.id)),
          bases: view.bases.filter((w) => chosen.includes(w.id)),
        },
        height,
      );
      bounds.getCenter(center);
      radius = bounds.getSize(new THREE.Vector3()).length() * 0.5;
      direction.set(0.35, 0.55, 1);
    } else if (!all && wall) {
      const narrow = box.clientWidth < 800;
      center = place(wall, (wall.u1 - wall.u0) / 2, height / 2, 0);
      radius =
        (Math.max(wall.u1 - wall.u0, height) / 1e3) *
        (view?.solo && narrow ? 1.3 : 0.9);
      direction.set(
        ...((wall.axis === 'h' ? [0.45, 0.35, 1] : [1, 0.35, 0.45]) as [
          number,
          number,
          number,
        ]),
      );
    } else if (!all && column) {
      center = place(frameOf(column), 0, height / 2, 0);
      radius = (height / 1e3) * (box.clientWidth < 800 ? 0.95 : 0.75);
      direction.set(0.55, 0.4, 1);
    } else if (!all && beam) {
      const { drop, depth } = beam.row;
      const length = beam.u1 - beam.u0;
      center = place(beam, length / 2, -drop - depth / 2, 0);
      radius =
        (Math.max(length, depth * 1.6) / 1e3) *
        (box.clientWidth < 800 ? 0.8 : 0.62);
      direction.set(
        ...((beam.axis === 'h' ? [0.4, 0.35, 1] : [1, 0.35, 0.4]) as [
          number,
          number,
          number,
        ]),
      );
    } else if (!all && base && view) {
      const bounds = boundsOf(
        { walls: [], columns: [], beams: [], bases: [base] },
        1,
      );
      bounds.getCenter(center);
      radius = Math.max(
        1.6,
        bounds.getSize(new THREE.Vector3()).length() *
          (box.clientWidth < 800 ? 0.55 : 0.42),
      );
      direction.set(0.4, 0.6, 1);
    } else if (
      view &&
      view.walls.length +
        view.columns.length +
        view.beams.length +
        view.bases.length
    ) {
      const bounds = boundsOf(view, 0);
      bounds.getCenter(center);
      radius = Math.max(3, bounds.getSize(new THREE.Vector3()).length() * 0.42);
    }

    const distance =
      radius /
      Math.tan(((camera.fov / 2) * Math.PI) / 180) /
      Math.min(1, camera.aspect);
    controls.target.copy(center);
    camera.position
      .copy(center)
      .add(direction.normalize().multiplyScalar(distance));
    controls.update();
    draw();
  };

  const resize = () => {
    const [w, h] = [box.clientWidth, box.clientHeight];

    if (!w || !h) {
      return;
    }

    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    for (const note of notes) {
      fit(note);
    }

    draw();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(box);
  resize();
  controls.addEventListener('change', draw);

  const events = new AbortController();
  const { signal } = events;
  let down: [number, number] | undefined;
  // 휠을 누를 때 브라우저의 자동 스크롤을 막는다
  canvas.addEventListener(
    'mousedown',
    (e) => {
      if (e.button === 1) {
        e.preventDefault();
      }
    },
    { signal },
  );
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      // 손가락은 마우스보다 크게 움직이므로 회전과 이동을 늦춘다. 두 손가락 확대는 그대로 둔다
      const touch = e.pointerType === 'touch';
      controls.rotateSpeed = touch ? TOUCH_ROTATE : 1;
      controls.panSpeed = touch ? TOUCH_PAN : 1;
      down = e.button === 0 ? [e.clientX, e.clientY] : undefined;
    },
    { signal },
  );
  canvas.addEventListener(
    'pointerup',
    (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) {
        return;
      }

      const r = canvas.getBoundingClientRect();
      const ray = new THREE.Raycaster();
      ray.setFromCamera(
        new THREE.Vector2(
          ((e.clientX - r.left) / r.width) * 2 - 1,
          1 - ((e.clientY - r.top) / r.height) * 2,
        ),
        camera,
      );
      const [hit] = ray.intersectObjects(boxes);

      if (hit) {
        onPick(hit.object.userData.id as number);
      }
    },
    { signal },
  );
  matchMedia('(prefers-color-scheme: dark)').addEventListener(
    'change',
    () => {
      build();
      lay();
    },
    { signal },
  );

  return {
    show(next: View) {
      view = next;
      build();
    },
    setPlan(next: Floorplan | undefined) {
      plan = next;
      lay();
    },
    look,
    dispose() {
      events.abort();
      observer.disconnect();
      cancelAnimationFrame(pending);
      controls.dispose();
      free(root);
      free(floor);
      renderer.dispose();
      canvas.remove();
    },
  };
}
