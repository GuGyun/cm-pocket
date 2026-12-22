import { useState } from 'react';

import { RebarFigure } from '~/app/components/rebar-figure';
import { Segments } from '~/app/components/segments';
import {
  grades,
  hook,
  type HookOptions,
  type Length,
  type Member,
  members,
  minimumCover,
  siteGrade,
  sizes,
  straight,
  strengths,
} from '~/lib/rebar';

const KEY = 'gamri.rebar.v2';

interface Saved extends HookOptions {
  member: number;
  d: number;
  grade: string;
  fck: number;
  top: boolean;
  mode: 'hook' | 'straight';
}

const defaults: Saved = {
  member: 1,
  d: 22,
  grade: 'SD600',
  fck: 27,
  top: false,
  mode: 'hook',
  angle: 90,
  cover: false,
  ties: false,
};

function load(): Saved {
  try {
    const saved = {
      ...defaults,
      ...(JSON.parse(localStorage.getItem(KEY) ?? '') as Partial<Saved>),
    };

    if (members[saved.member] && sizes.includes(saved.d)) {
      return saved;
    }
  } catch {
    // 처음 열 때는 기본값
  }

  return defaults;
}

function Value({ name, length }: { name: string; length: Length }) {
  const { value, calc, table } = length;
  const fromTable = value === table;
  // 반올림 차이(약 2%)를 넘으면 표 오기일 수 있다
  const differs = fromTable && Math.abs(value - calc) / calc > 0.05;
  let source = '표에 없음 · 계산값';

  if (fromTable) {
    source = '현장 표 값';
  } else if (table !== undefined) {
    source = `현장 표는 ${table.toLocaleString('ko-KR')}mm`;
  }

  return (
    <div>
      <span>{name}</span>
      <b>
        {value.toLocaleString('ko-KR')}
        <small>mm</small>
      </b>
      <em>{source}</em>
      {differs && (
        <em className="rbwarn">
          계산하면 {calc.toLocaleString('ko-KR')}mm. 표 오기인지 확인 필요
        </em>
      )}
    </div>
  );
}

const fallback = members[0] as Member;

export function Rebar() {
  const [state, setState] = useState(load);
  const member = members[state.member] ?? fallback;
  const fy = grades.find((g) => g.name === state.grade)?.fy ?? 600;
  const vertical = member.name === '기둥';
  const top = state.top && !vertical;
  const result = straight(member, top, state.d, fy, state.fck);
  const hooked = state.mode === 'hook';
  const hookResult = hook(state.d, fy, state.fck, state);
  const steps = hooked ? [...hookResult.steps, ...result.steps] : result.steps;

  const update = (next: Partial<Saved>) => {
    const merged = { ...state, ...next };

    setState(merged);
    localStorage.setItem(KEY, JSON.stringify(merged));
  };

  return (
    <div className="rebar">
      <div className="group">
        <h2 className="cap">조건</h2>

        <div className="cellrow">
          <span>정착</span>
          <Segments
            label="정착 방식"
            id="rbMode"
            value={state.mode}
            onSelect={(v) =>
              update({ mode: v === 'straight' ? 'straight' : 'hook' })
            }
            options={[
              ['hook', '표준갈고리'],
              ['straight', '직선'],
            ]}
          />
        </div>

        <div className="cellrow">
          <label htmlFor="rbMember">부재</label>
          <select
            id="rbMember"
            value={state.member}
            onChange={(e) => {
              const index = Number(e.target.value);
              const next = members[index] ?? fallback;

              update({ member: index, fck: next.fck, top: false });
            }}
          >
            {members.map((m, i) => (
              <option key={m.name} value={i}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div className="cellrow">
          <label htmlFor="rbSize">철근</label>
          <select
            id="rbSize"
            value={state.d}
            onChange={(e) => {
              const d = Number(e.target.value);

              update({ d, grade: siteGrade(d) });
            }}
          >
            {sizes.map((d) => (
              <option key={d} value={d}>
                D{d}
              </option>
            ))}
          </select>
        </div>

        <div className="cellrow">
          <label htmlFor="rbGrade">강종</label>
          <select
            id="rbGrade"
            value={state.grade}
            onChange={(e) => update({ grade: e.target.value })}
          >
            {grades.map((g) => (
              <option key={g.name} value={g.name}>
                {g.name} (fy {g.fy}MPa)
              </option>
            ))}
          </select>
        </div>

        <div className="cellrow">
          <label htmlFor="rbFck">fck</label>
          <select
            id="rbFck"
            value={state.fck}
            onChange={(e) => update({ fck: Number(e.target.value) })}
          >
            {strengths.map((s) => (
              <option key={s} value={s}>
                {s} MPa
              </option>
            ))}
          </select>
        </div>

        {!vertical && (
          <div className="cellrow">
            <span>위치</span>
            <Segments
              label="철근 위치"
              id="rbTop"
              value={state.top ? 'top' : 'normal'}
              onSelect={(v) => update({ top: v === 'top' })}
              options={[
                ['normal', '일반'],
                ['top', '상부근 ×1.3'],
              ]}
            />
          </div>
        )}

        {hooked && (
          <>
            <div className="cellrow">
              <span>갈고리</span>
              <Segments
                label="갈고리 각도"
                id="rbAngle"
                value={String(state.angle)}
                onSelect={(v) => update({ angle: v === '180' ? 180 : 90 })}
                options={[
                  ['90', '90°'],
                  ['180', '180°'],
                ]}
              />
            </div>

            <div className="cellrow">
              <span>측면 피복</span>
              <Segments
                label="측면 피복"
                id="rbCover"
                value={state.cover ? 'y' : 'n'}
                onSelect={(v) => update({ cover: v === 'y' })}
                options={[
                  ['n', '70 미만'],
                  ['y', '70 이상 ×0.7'],
                ]}
              />
            </div>

            <div className="cellrow">
              <span>띠철근</span>
              <Segments
                label="띠철근·스터럽"
                id="rbTies"
                value={state.ties && hookResult.tiesAllowed ? 'y' : 'n'}
                onSelect={(v) => update({ ties: v === 'y' })}
                options={[
                  ['n', '없음'],
                  ['y', '3db 이하 ×0.8'],
                ]}
              />
            </div>

            {!hookResult.tiesAllowed && (
              <p className="foot">
                fy 550MPa 초과 철근(SD600)은 띠철근 보정 0.8을 쓸 수 없어요.
              </p>
            )}
          </>
        )}

        <p className="foot">
          부재를 고르면 현장 fck가 들어가요. 지하주차장 PC는 기둥 35, 보 30,
          슬래브 40으로 바꿔 주세요. 상부근은 철근 아래 콘크리트가 300mm를 넘는
          수평철근이에요.
        </p>
      </div>

      <div className="group rbres" aria-live="polite">
        <h2 className="cap">
          {member.name} {top && '상부근 '}HD{state.d} ({state.grade})
        </h2>

        <div className="rbnums">
          {hooked ? (
            <Value
              name={`정착길이 ldh (${state.angle}°)`}
              length={hookResult.ldh}
            />
          ) : (
            <Value name="정착길이 ld (직선)" length={result.ld} />
          )}
          <Value name="이음길이 (B급)" length={result.lap} />
        </div>

        <p className="foot">
          A급 이음은 {result.ld.value.toLocaleString('ko-KR')}mm. 배근량이
          소요량의 2배 이상이고 이음 비율이 50% 이하일 때만 쓸 수 있어요.
          {fy === 600 &&
            ` SD600 최소 피복은 ${minimumCover(member.rule, state.d)}mm예요(부재별 피복 기준과 비교해 큰 값).`}
        </p>

        <RebarFigure
          hooked={hooked}
          angle={state.angle}
          length={hookResult.ldh.value}
          tail={hookResult.tail}
        />

        <ol className="rbsteps">
          {steps.map((s) => (
            <li key={s.label}>
              <b>{s.label}</b> {s.text}
            </li>
          ))}
        </ol>
      </div>

      <div className="group">
        <h2 className="cap">기준</h2>
        <ul className="rbnote">
          <li>
            직선 정착과 이음은 현장 구조일반사항 S-101~S-103(2025. 05.)의 표
            값이에요. fck 40, 기초 HD10, 슬래브·벽체 상부근처럼 표에 없는 조건만
            같은 식으로 계산해요.
          </li>
          <li>
            직선 정착: 기둥·보는 약산식, 슬래브·벽체는 c = 20 + db/2, 기초는 c =
            50mm인 정밀식. 300mm 이상, B급 이음 = 1.3 ld.
          </li>
          <li>
            표의 전제: 슬래브는 두께 300mm 이하. 기초는 철근 간격 100mm 이상,
            상부 피복 40mm 이상(SD600은 HD22·25 50, HD29 60, HD32 70mm).
          </li>
          {hooked && (
            <li>
              갈고리 정착은 현행 KDS 14 20 52 식(계수 0.24)으로 계산해요. 현장
              표는 0.25로 작성돼 조금 더 길어요. 8db 이상, 150mm 이상. 측면 피복
              70mm 이상(90°는 갈고리 넘어선 부분도 50mm 이상)이면 0.7, 3db 이하
              간격 띠철근·스터럽으로 둘러싸면 0.8. SD600은 KDS 14 20 52
              4.1.5(6)에 따라 0.8을 쓸 수 없어요.
            </li>
          )}
          <li>
            3개 다발철근은 20%, 4개는 33% 늘려요. HD35 초과 철근은 겹침이음을 할
            수 없어요.
          </li>
        </ul>
      </div>
    </div>
  );
}
