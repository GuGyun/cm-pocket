import { useState } from 'react';

import { Segments } from '~/app/components/segments';
import {
  calculate,
  grades,
  hook,
  type Member,
  mark,
  members,
  rules,
  siteGrade,
  sizes,
  strengths,
  tableSizes,
} from '~/lib/rebar';

const KEY = 'gamri.rebar.v1';

interface Saved {
  member: number;
  d: number;
  grade: string;
  fck: number;
  top: boolean;
  mode: 'hook' | 'straight';
  angle: 90 | 180;
  cover: boolean;
  ties: boolean;
}

const defaults: Saved = {
  member: 4,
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

function SiteNote({ site, calc }: { site?: number; calc: number }) {
  if (site === undefined) {
    return null;
  }

  const rate = (site - calc) / calc;

  return (
    <em>
      현장 표 {site.toLocaleString('ko-KR')} ·{' '}
      {Math.abs(rate) <= 0.05 ? '일치' : `${Math.round(rate * 100)}% 차이`}
    </em>
  );
}

const fallback = members[0] as Member;

export function Rebar() {
  const [state, setState] = useState(load);
  const member = members[state.member] ?? fallback;
  const fy = grades.find((g) => g.name === state.grade)?.fy ?? 600;
  const result = calculate(member.rule, state.top, state.d, fy, state.fck);
  const hooked = state.mode === 'hook';
  const hookResult = hook(state.d, fy, state.fck, state);
  const lap = result.steps.at(-1);
  const steps = hooked
    ? [
        ...hookResult.steps,
        ...(lap ? [{ label: '이음길이(직선 ld 기준)', text: lap.text }] : []),
      ]
    : result.steps;

  const update = (next: Partial<Saved>) => {
    const merged = { ...state, ...next };

    setState(merged);
    localStorage.setItem(KEY, JSON.stringify(merged));
  };

  const column = tableSizes.indexOf(state.d);
  const sameAsSite =
    column !== -1 &&
    state.fck === member.fck &&
    state.top === member.top &&
    state.grade === siteGrade(state.d);
  const siteLd = (sameAsSite && member.ld[column]) || undefined;
  const siteLs = (sameAsSite && member.ls[column]) || undefined;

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

              update({ member: index, fck: next.fck, top: next.top });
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
          부재를 고르면 현장 구조일반사항의 fck·상부근 여부가 기본값으로
          들어가요.{' '}
          {hooked
            ? '이음길이는 직선 정착 기준이고, 상부근 계수는 이음에만 적용돼요.'
            : `계산식: ${rules[member.rule]}`}
        </p>
      </div>

      <div className="group rbres" aria-live="polite">
        <h2 className="cap">
          {member.name} {mark(state.d, state.grade)}
        </h2>

        <div className="rbnums">
          <div>
            <span>
              {hooked ? `정착길이 ldh (${state.angle}° 갈고리)` : '정착길이 ld'}
            </span>
            <b>
              {(hooked ? hookResult.ldh : result.ld).toLocaleString('ko-KR')}
              <small>mm</small>
            </b>
            {!hooked && <SiteNote site={siteLd} calc={result.ld} />}
          </div>
          <div>
            <span>이음길이 (B급)</span>
            <b>
              {result.lsB.toLocaleString('ko-KR')}
              <small>mm</small>
            </b>
            <SiteNote site={siteLs} calc={result.lsB} />
          </div>
        </div>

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
          {hooked && (
            <>
              <li>
                표준갈고리(KDS 14 20 52 4.1.5): ldh = lhb × 보정계수, lhb =
                0.24·β·db·fy/(λ√fck). 8db 이상, 150mm 이상.
              </li>
              <li>
                보정계수(D35 이하): ① 갈고리 평면에 수직인 측면 피복 70mm 이상,
                90°는 갈고리 넘어선 부분 피복 50mm 이상이면 0.7. ②·③ ldh 구간을
                3db 이하 간격 띠철근·스터럽으로 둘러싸면 0.8. 첫 띠철근은 구부린
                부분 바깥면에서 2db 이내. fy 550MPa 초과 철근과, 불연속단에서
                피복 70mm 미만인 경우는 0.8 적용 불가.
              </li>
              <li>
                소요철근량 초과 배치 보정(As소요/As배치)은 넣지 않았어요.
                갈고리는 압축 정착에는 효과가 없어요.
              </li>
            </>
          )}
          <li>
            KDS 14 20 52 인장 이형철근 정착·겹침이음. 도막 없는 철근(β = 1),
            보통중량 콘크리트(λ = 1), 횡방향 철근 지수 Ktr = 0으로 계산해요.
          </li>
          <li>
            약산식(보·기둥)은 철근 간격·피복 조건을 만족할 때만 쓸 수 있어요.
            슬래브·벽은 c = 피복 20 + db/2, 기초는 c = 50mm로 가정한
            정밀식이에요.
          </li>
          <li>
            B급 이음 = 1.3 ld, A급 이음 = 1.0 ld. 모두 300mm 이상, 10mm 단위
            올림.
          </li>
          <li>
            현장 표 = 117동 구조일반사항 값(D10~D25). 도면의 일반사항 표가
            우선이고, 이 계산은 검측 때 확인용이에요.
          </li>
        </ul>
      </div>
    </div>
  );
}
