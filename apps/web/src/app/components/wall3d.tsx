import { CubeIcon, FolderOpenIcon, XIcon } from '@phosphor-icons/react';
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';

import { BaseInfo } from '~/app/components/base-info';
import { BeamInfo } from '~/app/components/beam-info';
import { ColumnInfo } from '~/app/components/column-info';
import { Segments } from '~/app/components/segments';
import { endNames, sideName, WallSection } from '~/app/components/wall-section';
import { findBases } from '~/lib/wall3d/base-find';
import { placeBases } from '~/lib/wall3d/base-layout';
import { placeBeams } from '~/lib/wall3d/beam-layout';
import { findBeams } from '~/lib/wall3d/beams';
import { placeColumns, trimWalls } from '~/lib/wall3d/column-layout';
import { overlapWalls } from '~/lib/wall3d/column-walls';
import { findColumns } from '~/lib/wall3d/columns';
import {
  BASE_FLOOR,
  floorName,
  floorRange,
  floorsIn,
  isBaseFloor,
  parseFloors,
} from '~/lib/wall3d/floors';
import {
  isTied,
  type Layout,
  layoutWall,
  type Params,
  parseBar,
  type Placed,
  placeWalls,
} from '~/lib/wall3d/layout';
import { findWalls } from '~/lib/wall3d/outline';
import { readFiles } from '~/lib/wall3d/read';
import { createScene } from '~/lib/wall3d/scene';
import { rowFor } from '~/lib/wall3d/schedule';
import {
  clearProject,
  loadProject,
  type Project,
  saveProject,
} from '~/lib/wall3d/store';
import type { Plan } from '~/lib/wall3d/types';

const defaults: Params = {
  height: 2900,
  slab: 210,
  cover: 20,
  columnCover: 40,
  beamCover: 40,
  baseCover: 75,
  baseTop: 40,
  layers: 2,
  outer: 'h',
};

const empty: Project = {
  plans: [],
  rows: [],
  columns: [],
  beams: [],
  bases: [],
  floor: 1,
  params: defaults,
};

const mm = (value: number) => Math.round(value).toLocaleString('ko-KR');

type Reading = Pick<Project, 'plans' | 'rows' | 'columns' | 'beams' | 'bases'>;
type Kind = 'wall' | 'column' | 'beam' | 'pad' | 'strip' | 'mat';
type Mode = 'all' | Kind;

/** 고른 부재. many면 여러 개를 골라 group에 모은다 */
interface Choice {
  picked: number;
  many: boolean;
  group: number[];
  solo: boolean;
}

const nothing: Choice = { picked: -1, many: false, group: [], solo: false };

function addMember(old: Choice, id: number): Choice {
  return {
    ...old,
    picked: id,
    group:
      old.many && id >= 0 && !old.group.includes(id)
        ? [...old.group, id]
        : old.group,
  };
}

function keepMembers(old: Choice, keep: (id: number) => boolean): Choice {
  const group = old.group.filter(keep);
  const picked = keep(old.picked) ? old.picked : -1;

  return {
    ...old,
    group,
    picked,
    solo: old.solo && (old.many ? group.length > 0 : picked >= 0),
  };
}

/** 화면에서 부재를 눌렀을 때. 여러 개를 고르는 중에 한 번 더 누르면 뺀다 */
const tapMember = (old: Choice, id: number) =>
  old.many && !old.solo && old.group.includes(id)
    ? keepMembers(old, (m) => m !== id)
    : addMember(old, id);

interface Span {
  mark: string;
  from: number;
  to: number;
}

/** 같은 부호·층의 배근은 새것으로 바꾼다 */
const renew = <T extends Span>(old: T[], added: T[]) => [
  ...old.filter(
    (r) =>
      !added.some((n) => n.mark === r.mark && n.from <= r.to && n.to >= r.from),
  ),
  ...added,
];

/** 기초 평면도는 층이 없으므로 제목마다 번호를 매긴다. 제목이 같으면 바꿔 넣는다 */
function numberBases(old: Plan[], added: Plan[]) {
  const titles = old
    .filter((p) => isBaseFloor(p.from))
    .sort((a, b) => b.from - a.from)
    .map((p) => p.title);

  return added.map((plan) => {
    if (!isBaseFloor(plan.from)) {
      return plan;
    }

    if (!titles.includes(plan.title)) {
      titles.push(plan.title);
    }

    const floor = BASE_FLOOR - titles.indexOf(plan.title);
    return { ...plan, from: floor, to: floor };
  });
}

/** 새로 읽은 도면을 합친다. 같은 층 평면도는 새것으로 바꾼다 */
function merge(
  old: Project,
  { plans: added, rows, columns, beams, bases }: Reading,
) {
  const plans = numberBases(old.plans, added);
  const next: Project = {
    ...old,
    plans: [
      ...old.plans.filter(
        (p) => !plans.some((n) => n.from <= p.to && n.to >= p.from),
      ),
      ...plans,
    ].sort((a, b) => a.from - b.from),
    rows: renew(old.rows, rows),
    columns: renew(old.columns, columns),
    beams: [
      ...old.beams.filter((b) => !beams.some((n) => n.mark === b.mark)),
      ...beams,
    ],
    bases: [
      ...old.bases.filter(
        (b) =>
          !bases.some(
            (n) =>
              n.mark === b.mark && n.width === b.width && n.length === b.length,
          ),
      ),
      ...bases,
    ],
  };
  const covered = (floor: number) =>
    next.plans.some((p) => p.from <= floor && p.to >= floor);

  const [first] = plans;

  // 기초 평면도만 새로 넣었으면 바로 보여 준다
  if (first && plans.every((p) => isBaseFloor(p.from))) {
    next.floor = first.from;
  } else if (!covered(next.floor)) {
    next.floor = covered(1) ? 1 : (next.plans[0]?.from ?? 1);
  }

  return next;
}

function Info({
  wall,
  layout,
  hasSchedule,
  floor,
}: {
  wall: Placed;
  layout?: Layout;
  hasSchedule: boolean;
  floor: number;
}) {
  const items: [string, ReactNode, string?][] = [];
  const { row } = wall;

  if (row && layout) {
    const { ubars, ties, vertical, horizontal, layers } = layout;
    const size = `HD${parseBar(row.h).size}`;
    const count = ubars.reduce((sum, b) => sum + b.levels.length, 0);
    const off = Math.abs(row.thickness - wall.measured) > 15;
    items.push(
      ['수직근', row.v, 'v'],
      ['수평근', row.h, 'h'],
      [
        '두께',
        `일람표 ${row.thickness}mm, 도면 ${wall.measured}mm${off ? ' (불일치, 확인 필요)' : ''}`,
      ],
      ['길이', `약 ${mm(layout.length)}mm (도면 선 기준)`],
      [
        '철근 개수',
        [
          `수직 ${vertical.length * layers}개`,
          !layout.short && `수평 ${horizontal.length * layers}개`,
          count > 0 && `U-BAR ${count}개`,
          ties && `띠철근 ${ties.paths.length * ties.levels.length}개`,
        ]
          .filter(Boolean)
          .join(', '),
      ],
    );

    for (const end of [0, 1] as const) {
      const { kind, mate } = wall.ends[end];
      const bar = ubars.find((b) => b.end === end);
      const with_ = mate ? `, ${mate.mark || '부호 없는 벽'}` : '';
      const skip = bar?.alternate ? ' (간격이 같아 한 단씩 걸러)' : '';
      items.push([
        `${sideName(wall, end)} 끝`,
        `${endNames[kind]}${with_}. ${bar ? `U-BAR ${size} @${bar.spacing}${skip}` : 'U-BAR 없음'}`,
        bar ? 'u' : undefined,
      ]);
    }

    if (count) {
      items.push([
        'U-BAR 겹침',
        layout.short
          ? '길이 1m 이하라 곧은 수평근 대신 마주 보는 2개를 겹침 (5.3.7)'
          : `수평근과 B급 이음 ${mm(layout.lap)}mm${layout.leg < layout.lap ? ` (벽이 짧아 ${mm(layout.leg)}mm)` : ''}`,
      ]);
    }

    if (ties) {
      const [thickness, bar, spacing] = ties.limits;
      items.push(
        ['배근 방식', '기둥식 배근 적용 벽체 (5.3.8)'],
        [
          '띠철근',
          `${size} @${ties.spacing}, ${ties.every === 2 ? '수직근 하나 건너 하나' : '수직근마다'}`,
          'tie',
        ],
        [
          '띠철근 간격',
          `두께 ${thickness}, 수직근 지름 기준 ${bar}, 수평근 간격 ${spacing} 중 최솟값`,
        ],
        [
          '수직근 순간격',
          `최대 약 ${mm(ties.gap)}mm (150mm ${ties.gap < 150 ? '미만' : '이상'})`,
        ],
      );
    }

    if (wall.column) {
      items.push([
        '기둥과 겹침',
        `${wall.column.mark}와 겹쳐 벽 철근과 기둥 철근을 모두 배근. 벽 길이는 ${wall.column.drawn ? '도면의 벽 윤곽(점선 포함) 기준' : '따로 그린 윤곽이 없어 기둥 폭으로 가정, 확인 필요'}`,
      ]);
    }

    items.push(['근거', `${row.source}, ${row.mark}의 ${row.floors} 행`]);
  } else {
    let reason = '평면도에 부호가 없는 벽입니다. 확인 필요';

    if (wall.mark) {
      reason = hasSchedule
        ? `일람표에 ${wall.mark}의 ${floorName(floor)} 배근이 없습니다. 확인 필요`
        : '벽체일람표를 넣으면 배근이 나옵니다';
    }

    items.push(
      ['배근', reason],
      ['두께', `도면 ${wall.measured}mm`],
      ['길이', `약 ${mm(wall.u1 - wall.u0)}mm (도면 선 기준)`],
    );
  }

  return (
    <dl className="w3info">
      {items.map(([name, value, color]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd data-bar={color}>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function NumberField({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const [text, setText] = useState(String(value));

  const commit = () => {
    const next = Math.min(max, Math.max(min, Number(text) || value));
    setText(String(next));
    onChange(next);
  };

  return (
    <label className="w3field">
      <span>{label}</span>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={step}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            commit();
          }
        }}
      />
    </label>
  );
}

function PlanList({
  project,
  onFloors,
}: {
  project: Project;
  onFloors: (id: string, from: number, to: number) => void;
}) {
  return (
    <details className="group">
      <summary>
        읽은 도면 (평면도 {project.plans.length}개, 벽체일람표{' '}
        {project.rows.length}줄, 기둥일람표 {project.columns.length}칸, 보일람표{' '}
        {project.beams.length}개, 기초일람표 {project.bases.length}칸)
      </summary>
      {project.plans.map((plan) =>
        isBaseFloor(plan.from) ? (
          <p className="w3field" key={plan.id}>
            <span>{plan.title}</span>
            {floorName(plan.from)}
          </p>
        ) : (
          <label className="w3field" key={plan.id}>
            <span>{plan.title}</span>
            <input
              defaultValue={floorRange(plan.from, plan.to)}
              key={floorRange(plan.from, plan.to)}
              aria-label={`${plan.title} 층`}
              onBlur={(e) => {
                const floors = parseFloors(e.target.value);

                if (floors) {
                  onFloors(plan.id, ...floors);
                } else {
                  e.target.value = floorRange(plan.from, plan.to);
                }
              }}
            />
          </label>
        ),
      )}
      <p className="foot">
        층을 잘못 읽었으면 칸을 눌러 고치세요. 예: B1, 3, 4~19
      </p>
    </details>
  );
}

export function Wall3d() {
  const [project, setProject] = useState<Project>(empty);
  const [status, setStatus] = useState('');
  const [notes, setNotes] = useState<string[]>([]);
  const [choice, setChoice] = useState(nothing);
  const [mode, setMode] = useState<Mode>('all');
  const [concrete, setConcrete] = useState(true);
  const [bold, setBold] = useState(1);
  const [failed] = useState(
    () => !document.createElement('canvas').getContext('webgl2'),
  );
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createScene>>(null);
  const looked = useRef<Placed[]>(null);
  const { plans, rows, floor, params } = project;
  const { picked, many, group, solo } = choice;
  const plan = plans.find((p) => p.from <= floor && p.to >= floor);

  const placed = useMemo(() => {
    if (!plan) {
      return {
        walls: [],
        columns: [],
        beams: [],
        bases: [],
        missing: [],
        unknownColumns: [],
        unknownBeams: [],
        unknownBases: [],
      };
    }

    if (plan.floorplan.base) {
      const found = findBases(plan.floorplan, project.bases);

      return {
        walls: [],
        columns: [],
        beams: [],
        bases: placeBases(found.bases, project.bases, found.mats),
        missing: found.missing,
        unknownColumns: [],
        unknownBeams: [],
        unknownBases: found.unknown,
      };
    }

    const found = findWalls(
      plan.floorplan,
      (mark) => rowFor(rows, mark, floor)?.thickness,
    );
    const pillars = findColumns(plan.floorplan, project.columns, floor);
    const merged = overlapWalls(
      trimWalls(found.walls, pillars.columns),
      found.missing,
      pillars.columns,
      plan.floorplan,
      (mark) => rowFor(rows, mark, floor)?.thickness,
    );
    const girders = findBeams(plan.floorplan, project.beams, pillars.columns);

    return {
      walls: placeWalls(merged.walls, (mark) => rowFor(rows, mark, floor)),
      columns: placeColumns(
        pillars.columns,
        project.columns,
        floor,
        merged.walls.length,
      ),
      beams: placeBeams(
        girders.beams,
        project.beams,
        merged.walls.length + pillars.columns.length,
      ),
      bases: [],
      missing: [...merged.missing, ...pillars.missing, ...girders.missing],
      unknownColumns: pillars.unknown,
      unknownBeams: project.beams.length ? girders.unknown : [],
      unknownBases: [],
    };
  }, [plan, rows, project.columns, project.beams, project.bases, floor]);
  const {
    walls,
    columns,
    beams,
    bases,
    missing,
    unknownColumns,
    unknownBeams,
    unknownBases,
  } = placed;

  // 고른 종류가 없는 층에서는 모두 보여 준다
  const groups = [
    { kind: 'column', label: '기둥', list: columns },
    { kind: 'beam', label: '보', list: beams },
    {
      kind: 'pad',
      label: '독립기초',
      list: bases.filter((b) => b.kind === 'pad'),
    },
    {
      kind: 'strip',
      label: '줄기초',
      list: bases.filter((b) => b.kind === 'strip'),
    },
    {
      kind: 'mat',
      label: '매트',
      list: bases.filter((b) => b.kind === 'mat' || b.kind === 'inner'),
    },
  ] as const;
  const modes: [string, string][] = [
    ...(walls.length ? ([['wall', '벽체만']] as [string, string][]) : []),
    ...groups
      .filter(({ list }) => list.length)
      .map(({ kind, label }): [string, string] => [kind, `${label}만`]),
  ];
  const showing = modes.some(([kind]) => kind === mode) ? mode : 'all';
  const shows = (kind: Kind) => showing === 'all' || showing === kind;
  const view = useMemo(() => {
    const pick = <T,>(kind: Kind, list: T[]) =>
      showing === 'all' || showing === kind ? list : [];

    return {
      walls: pick('wall', walls),
      columns: pick('column', columns),
      beams: pick('beam', beams),
      bases: bases.filter(
        ({ kind }) =>
          showing === 'all' || showing === (kind === 'inner' ? 'mat' : kind),
      ),
    };
  }, [showing, walls, columns, beams, bases]);

  const [shown, setShown] = useState(walls);

  // 도면이나 층이 바뀌면 고른 벽을 푼다
  if (shown !== walls) {
    setShown(walls);
    setChoice(nothing);
  }

  const wall = walls[picked];
  const column = columns.find((c) => c.id === picked);
  const beam = beams.find((b) => b.id === picked);
  const base = bases.find((b) => b.id === picked);
  const memberOf = (id: number) =>
    walls[id] ?? [...columns, ...beams, ...bases].find((m) => m.id === id);
  const kindOf = (id: number): Kind => {
    if (id < walls.length) {
      return 'wall';
    }

    return (
      groups.find(({ list }) => list.some((m) => m.id === id))?.kind ?? 'column'
    );
  };
  let soloName = '이 벽만 보기';

  if (column) {
    soloName = '이 기둥만 보기';
  } else if (beam) {
    soloName = '이 보만 보기';
  } else if (bases.length) {
    soloName = '이 기초만 보기';
  }

  if (many) {
    soloName = group.length
      ? `고른 ${group.length}개만 보기`
      : '고른 것만 보기';
  }

  const layout = useMemo(
    () => (wall ? layoutWall(wall, params) : undefined),
    [wall, params],
  );

  const update = (next: Project) => {
    setProject(next);
    saveProject(next).catch(() =>
      setNotes((old) => [
        ...old,
        '이 기기에 저장하지 못했습니다. 앱을 닫으면 도면을 다시 넣어야 합니다',
      ]),
    );
  };

  useEffect(() => {
    loadProject()
      .then((saved) => {
        if (saved) {
          setProject({
            ...empty,
            ...saved,
            columns: saved.columns ?? [],
            beams: saved.beams ?? [],
            bases: saved.bases ?? [],
            params: { ...defaults, ...saved.params },
          });
        }
      })
      .catch(() => setNotes(['저장된 도면을 불러오지 못했습니다']));
  }, []);

  useEffect(() => {
    if (!box.current || failed) {
      return;
    }

    scene.current = createScene(box.current, (id) =>
      setChoice((old) => tapMember(old, id)),
    );

    return () => {
      scene.current?.dispose();
      scene.current = null;
      looked.current = null;
    };
  }, [failed]);

  useEffect(() => {
    scene.current?.setPlan(plan?.floorplan);
  }, [plan]);

  useEffect(() => {
    scene.current?.show({
      ...view,
      params,
      selected: picked,
      chosen: many ? group : [picked],
      solo,
      concrete,
      bold,
    });

    // 도면이나 층을 바꿨을 때만 전체가 보이게 하고, 그 밖에는 보던 시점을 지킨다
    if (looked.current !== walls) {
      looked.current = walls;
      scene.current?.look(true);
    }
  }, [view, walls, params, picked, many, group, solo, concrete, bold]);

  async function open(files: File[]) {
    if (!files.length || status) {
      return;
    }

    setStatus('도면을 여는 중');
    const read = await readFiles(files, setStatus);
    setStatus('');
    setNotes(read.notes);

    if (
      read.plans.length ||
      read.rows.length ||
      read.columns.length ||
      read.beams.length ||
      read.bases.length
    ) {
      update(merge(project, read));
    }
  }

  async function clear() {
    try {
      await clearProject();
      setNotes([]);
      setProject(empty);
    } catch {
      setNotes(['저장된 도면을 지우지 못했습니다']);
    }
  }

  const marked = walls.filter((w) => w.mark);
  const drawn = walls.filter((w) => w.row);
  const unknown = [...new Set(marked.filter((w) => !w.row).map((w) => w.mark))];
  const doubtful = drawn.filter((w) => Math.abs(w.thickness - w.measured) > 15);
  const options = [...walls].sort(
    (a, b) =>
      Number(!a.row) - Number(!b.row) ||
      Number(!a.mark) - Number(!b.mark) ||
      a.name.localeCompare(b.name, 'en', { numeric: true }),
  );
  const wide = beams.filter((b) => Math.abs(b.row.width - b.width) > 15);
  const wideBases = bases.filter(
    (b) => b.kind === 'strip' && b.row && Math.abs(b.row.width - b.width) > 70,
  );
  const unmarked = bases.filter((b) => !b.marked);
  const set = (next: Partial<Params>) =>
    update({ ...project, params: { ...params, ...next } });
  let summary = '구조평면도와 벽체·기둥·보·기초일람표를 한꺼번에 넣어 주세요';

  if (plan) {
    summary = rows.length
      ? `${floorName(floor)} 벽 ${marked.length}곳 중 ${drawn.length}곳 배근`
      : `${floorName(floor)} 벽 ${marked.length}곳. 벽체일람표를 넣어 주세요`;

    if (columns.length) {
      summary += `, 기둥 ${columns.length}곳`;
    }

    if (beams.length) {
      summary += `, 보 ${beams.length}곳`;
    }

    if (plan.floorplan.base) {
      const counts = groups
        .filter(({ list }) => list.length)
        .map(({ label, list }) => {
          const inner = bases.filter((b) => b.kind === 'inner').length;
          return label === '매트'
            ? `매트 ${list.length - inner}곳(기둥 밑 보강 ${inner}곳)`
            : `${label} ${list.length}곳`;
        });
      summary = project.bases.length
        ? `${floorName(floor)} 배근: ${counts.join(', ') || '찾은 기초 없음'}`
        : '기초 평면도를 읽었습니다. 기초일람표를 넣어 주세요';
    }
  } else if (
    rows.length ||
    project.columns.length ||
    project.beams.length ||
    project.bases.length
  ) {
    summary = '일람표를 읽었습니다. 구조평면도를 넣어 주세요';
  }

  return (
    <div className="wall3d">
      <div className="cadbar">
        <label className="btn pri cadopen" aria-disabled={Boolean(status)}>
          <input
            type="file"
            multiple
            accept=".pdf,.dwg,application/pdf,application/octet-stream"
            disabled={Boolean(status)}
            onChange={(e) => {
              const files = [...(e.target.files ?? [])];
              e.target.value = '';
              open(files);
            }}
          />
          <FolderOpenIcon weight="fill" size={20} aria-hidden />
          도면 넣기
        </label>
        <output className="cadmeta">
          <b>{status || plan?.title || 'PDF · DWG'}</b>
          <span>{status ? '큰 DWG는 시간이 걸릴 수 있어요' : summary}</span>
        </output>
      </div>

      {notes.length > 0 && (
        <ul className="group w3notes" role="alert">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}

      {plan && (
        <div className="group w3pick">
          <label className="w3field">
            <span>층</span>
            <select
              value={floor}
              onChange={(e) =>
                update({ ...project, floor: Number(e.target.value) })
              }
            >
              {plans
                .flatMap((p) => floorsIn(p.from, p.to))
                .map((f) => (
                  <option key={f} value={f}>
                    {floorName(f)}
                  </option>
                ))}
            </select>
          </label>
          <label className="w3field">
            <span>부재</span>
            <select
              value={picked}
              onChange={(e) => {
                const id = Number(e.target.value);
                setChoice((old) => addMember(old, id));
                // 새로 고른 부재가 그려진 다음 그쪽으로 옮긴다
                requestAnimationFrame(() => scene.current?.look(false));
              }}
            >
              <option value={-1}>부재를 눌러 주세요</option>
              {groups
                .filter(({ kind, list }) => shows(kind) && list.length)
                .map(({ kind, label, list }) => (
                  <optgroup label={label} key={kind}>
                    {list
                      .map(({ id, name }) => ({ id, name }))
                      .sort((a, b) =>
                        a.name.localeCompare(b.name, 'en', { numeric: true }),
                      )
                      .map(({ id, name }) => (
                        <option key={id} value={id}>
                          {name}
                        </option>
                      ))}
                  </optgroup>
                ))}
              {shows('wall') && walls.length > 0 && (
                <optgroup label="벽체">
                  {options.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name}
                      {isTied(w) && ' · 기둥식 (*)'}
                      {w.mark && !w.row && ' · 배근 없음'}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </label>
          {modes.length > 1 && (
            <Segments
              id="w3mode"
              label="표시할 부재"
              value={showing}
              options={[['all', '모두'], ...modes]}
              onSelect={(value) => {
                const next = value as Mode;
                setMode(next);

                // 숨긴 부재는 고른 데서 뺀다. 보던 시점은 그대로 둔다
                setChoice((old) =>
                  keepMembers(
                    old,
                    (id) => id >= 0 && (next === 'all' || kindOf(id) === next),
                  ),
                );
              }}
            />
          )}
          {many && (
            <div className="w3chips">
              {group.map((id) => {
                const { name } = memberOf(id) ?? { name: '' };

                return (
                  <button
                    type="button"
                    key={id}
                    aria-label={`${name} 빼기`}
                    onClick={() =>
                      setChoice((old) => keepMembers(old, (m) => m !== id))
                    }
                  >
                    {name}
                    <XIcon size={14} weight="bold" aria-hidden />
                  </button>
                );
              })}
              {group.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setChoice((old) => keepMembers(old, () => false))
                  }
                >
                  모두 빼기
                </button>
              )}
              {!group.length && (
                <p className="foot">
                  화면이나 부재 목록에서 볼 것을 차례로 고르세요. 화면에서 한 번
                  더 누르면 빠집니다.
                </p>
              )}
            </div>
          )}
        </div>
      )}

      <div className="w3main">
        <div className="w3view" ref={box}>
          {failed && (
            <p className="cadempty" role="alert">
              이 기기에서는 3D 화면을 열 수 없습니다
            </p>
          )}
          {!plan && !failed && (
            <div className="cadempty">
              <CubeIcon size={52} weight="duotone" aria-hidden />
              <b>도면을 넣어 주세요</b>
              여러 층 평면도와 일람표를 함께 고를 수 있어요.
              <br />
              도면은 이 기기에서만 읽고 어디에도 올리지 않아요.
            </div>
          )}
          {plan && (
            <div className="w3tools">
              <button
                type="button"
                aria-pressed={solo}
                disabled={
                  many ? !group.length : !wall && !column && !beam && !base
                }
                onClick={() => {
                  setChoice({ ...choice, solo: !solo });

                  if (!solo) {
                    requestAnimationFrame(() => scene.current?.look(false));
                  }
                }}
              >
                {soloName}
              </button>
              <button
                type="button"
                aria-pressed={many}
                onClick={() =>
                  setChoice({
                    picked,
                    many: !many,
                    group: many || picked < 0 ? [] : [picked],
                    solo: false,
                  })
                }
              >
                여러 개 고르기
              </button>
              <button
                type="button"
                onClick={() => {
                  setChoice({ ...choice, solo: false });
                  scene.current?.look(true);
                }}
              >
                전체 보기
              </button>
              <button
                type="button"
                aria-pressed={concrete}
                onClick={() => setConcrete(!concrete)}
              >
                콘크리트
              </button>
            </div>
          )}
        </div>

        {plan && (
          <div className="w3side">
            {wall && (
              <div className="group">
                <h2 className="cap">{wall.name}</h2>
                <Info
                  wall={wall}
                  layout={layout}
                  hasSchedule={rows.length > 0}
                  floor={floor}
                />
                {layout && (
                  <WallSection
                    wall={wall}
                    walls={walls}
                    layout={layout}
                    params={params}
                  />
                )}
              </div>
            )}

            {column && (
              <div className="group">
                <h2 className="cap">{column.name}</h2>
                <ColumnInfo column={column} params={params} />
              </div>
            )}

            {base && (
              <div className="group">
                <h2 className="cap">{base.name}</h2>
                <BaseInfo base={base} params={params} />
              </div>
            )}

            {beam && (
              <div className="group">
                <h2 className="cap">{beam.name}</h2>
                <BeamInfo beam={beam} params={params} />
              </div>
            )}

            <div className="group">
              <h2 className="cap">직접 넣는 값</h2>
              <NumberField
                label="층고 (mm)"
                key={`h${params.height}`}
                value={params.height}
                min={1000}
                max={8000}
                step={10}
                onChange={(height) => set({ height })}
              />
              <NumberField
                label="상부 슬래브 두께 (mm)"
                key={`s${params.slab}`}
                value={params.slab}
                min={0}
                max={900}
                step={10}
                onChange={(slab) => set({ slab })}
              />
              <NumberField
                label="벽체 피복 (mm)"
                key={`c${params.cover}`}
                value={params.cover}
                min={10}
                max={80}
                step={5}
                onChange={(cover) => set({ cover })}
              />
              <NumberField
                label="기둥 피복 (mm)"
                key={`p${params.columnCover}`}
                value={params.columnCover}
                min={10}
                max={100}
                step={5}
                onChange={(columnCover) => set({ columnCover })}
              />
              <NumberField
                label="보 피복 (mm)"
                key={`b${params.beamCover}`}
                value={params.beamCover}
                min={10}
                max={100}
                step={5}
                onChange={(beamCover) => set({ beamCover })}
              />
              <NumberField
                label="기초 바닥·옆면 피복두께 (mm)"
                key={`f${params.baseCover}`}
                value={params.baseCover}
                min={20}
                max={150}
                step={5}
                onChange={(baseCover) => set({ baseCover })}
              />
              <NumberField
                label="기초 윗면 피복두께 (mm)"
                key={`t${params.baseTop}`}
                value={params.baseTop}
                min={20}
                max={150}
                step={5}
                onChange={(baseTop) => set({ baseTop })}
              />
              <label className="w3field">
                <span>벽체 배근 열 수</span>
                <select
                  value={params.layers}
                  onChange={(e) =>
                    set({ layers: e.target.value === '1' ? 1 : 2 })
                  }
                >
                  <option value={2}>복배근 (2열)</option>
                  <option value={1}>단배근 (1열)</option>
                </select>
              </label>
              <label className="w3field">
                <span>벽체 바깥쪽 철근</span>
                <select
                  value={params.outer}
                  onChange={(e) =>
                    set({ outer: e.target.value === 'v' ? 'v' : 'h' })
                  }
                >
                  <option value="h">수평근</option>
                  <option value="v">수직근</option>
                </select>
              </label>
              <label className="w3field">
                <span>철근 표시 굵기</span>
                <select
                  value={bold}
                  onChange={(e) => setBold(Number(e.target.value))}
                >
                  <option value={1}>실제 굵기</option>
                  <option value={2}>2배</option>
                  <option value={3}>3배</option>
                </select>
              </label>
              <p className="foot">
                층고와 슬래브 두께는 도면에서 읽지 않습니다. 처음 값은
                임시값이니 층마다 확인해 넣으세요.
              </p>
            </div>

            {(unknown.length > 0 ||
              unknownColumns.length > 0 ||
              unknownBeams.length > 0 ||
              unknownBases.length > 0 ||
              wide.length > 0 ||
              wideBases.length > 0 ||
              unmarked.length > 0 ||
              missing.length > 0 ||
              doubtful.length > 0) &&
              rows.length +
                project.columns.length +
                project.beams.length +
                project.bases.length >
                0 && (
                <div className="group">
                  <h2 className="cap">확인할 부재</h2>
                  <dl className="w3info">
                    {unknown.length > 0 && (
                      <div>
                        <dt>벽체일람표에 없음</dt>
                        <dd>{unknown.join(', ')}</dd>
                      </div>
                    )}
                    {unknownColumns.length > 0 && (
                      <div>
                        <dt>기둥일람표에 없음</dt>
                        <dd>{unknownColumns.join(', ')}</dd>
                      </div>
                    )}
                    {unknownBeams.length > 0 && (
                      <div>
                        <dt>보일람표에 없음</dt>
                        <dd>{unknownBeams.join(', ')}</dd>
                      </div>
                    )}
                    {unknownBases.length > 0 && (
                      <div>
                        <dt>기초일람표에 없음</dt>
                        <dd>{unknownBases.join(', ')}</dd>
                      </div>
                    )}
                    {missing.length > 0 && (
                      <div>
                        <dt>윤곽 못 찾음</dt>
                        <dd>{[...new Set(missing)].join(', ')}</dd>
                      </div>
                    )}
                    {doubtful.length > 0 && (
                      <div>
                        <dt>두께 다름</dt>
                        <dd>{doubtful.map((w) => w.name).join(', ')}</dd>
                      </div>
                    )}
                    {wide.length > 0 && (
                      <div>
                        <dt>보 폭 다름</dt>
                        <dd>{wide.map((b) => b.name).join(', ')}</dd>
                      </div>
                    )}
                    {wideBases.length > 0 && (
                      <div>
                        <dt>줄기초 폭 다름</dt>
                        <dd>{wideBases.map((b) => b.name).join(', ')}</dd>
                      </div>
                    )}
                    {unmarked.length > 0 && (
                      <div>
                        <dt>도면에 부호 없음</dt>
                        <dd>{unmarked.map((b) => b.name).join(', ')}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

            <PlanList
              project={project}
              onFloors={(id, from, to) =>
                update({
                  ...project,
                  floor: from,
                  plans: plans
                    .map((p) => (p.id === id ? { ...p, from, to } : p))
                    .sort((a, b) => a.from - b.from),
                })
              }
            />

            <details className="group">
              <summary>배근 기준과 한계</summary>
              <ul className="w3notes">
                <li>
                  검측 판정용이 아닙니다. 최종 확인은 승인된 도면으로 하세요.
                </li>
                <li>
                  벽 끝은 구조일반사항 5.2의 일자형, T형, 모서리로 나누어
                  U-BAR를 넣습니다. 끝 형태는 벽 윤곽으로 자동 판정합니다.
                </li>
                <li>
                  벽 두 면을 잇는 사선은 오픈 구간으로 보고 배근에서 뺍니다.
                </li>
                <li>
                  수평근에 (*)가 붙은 벽은 5.3.8 기둥식 배근, 길이 1m 이하 벽은
                  5.3.7에 따라 U-BAR 2개를 마주 겹칩니다.
                </li>
                <li>
                  U-BAR 겹침은 B급 이음길이(벽체, 27MPa)이고, 띠철근 갈고리
                  길이는 5.3.8에 치수가 없어 5.3.9의 6db를 썼습니다.
                </li>
                <li>
                  기둥의 주근 배치와 보조 띠철근은 기둥일람표의 단면 그림에서
                  읽습니다. 첫 띠철근은 접합면에서 간격의 절반, 갈고리는 135°로
                  위아래를 번갈아 놓습니다 (4.3). 갈고리 여유길이는 6db와 75mm
                  중 큰 값입니다.
                </li>
                <li>
                  기둥 피복 40mm는 구조일반사항 1.3의 흙이나 외기에 접하지 않는
                  기둥 값입니다. 보와 만나는 접합부는 따로 구분하지 않고 슬래브
                  밑까지 띠철근을 넣습니다.
                </li>
                <li>
                  보는 부호가 적힌 평면도의 층 바닥에 매달린 것으로 보고 바닥
                  아래에 그립니다. 주근 단 배치와 안쪽 스터럽은 보일람표의 단면
                  그림에서 읽고, 전 구간 배근이 같은(ALL) 칸만 다룹니다.
                </li>
                <li>
                  보의 첫 스터럽은 받침면에서 간격의 절반입니다 (3.1). 바깥은
                  135° 갈고리의 후프철근, 안쪽 다리는 한쪽이 90°인 연결철근으로
                  위아래를 번갈아 놓습니다 (3.3). 피복은 1.3의 40mm입니다.
                </li>
                <li>
                  보일람표에 높이가 VAR로 적힌 보의 윗면 위치는 단면 그림의
                  비율로 어림한 값입니다.
                </li>
                <li>
                  기초는 윗면을 바닥 높이에 맞춰 그 아래에 그립니다. 하부근은
                  기둥에서 기초 끝까지 먼 쪽을, 줄기초는 벽 직각 방향을 가장
                  아래에 놓고(6.1), 말뚝이 있으면 바닥에서 150mm 위에
                  놓습니다(6.2). 윗면 피복 40mm는 1.5의 최솟값입니다.
                </li>
                <li>
                  매트기초의 외곽은 평면도의 기초선을 따라 자동으로 찾습니다.
                  매트 안의 네모는 부호가 없어도 크기가 같은 기둥 밑 보강 칸으로
                  그립니다. 화살표로 범위를 적은 추가 하부근, 내수압 슬래브,
                  집수정 보강, 부호 없는 기초는 표시하지 않습니다.
                </li>
                <li>
                  벽 수직근, 기둥 주근, 보 주근의 정착과 이음, 개구부 보강은
                  아직 표시하지 않습니다.
                </li>
                <li>
                  한 번에 한 동만 다룹니다. 다른 동을 볼 때는 먼저 도면을
                  지우세요.
                </li>
              </ul>
            </details>

            <button type="button" className="w3clear" onClick={clear}>
              저장된 도면 지우기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
