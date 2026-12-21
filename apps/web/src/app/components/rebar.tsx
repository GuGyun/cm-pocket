import { useState } from 'react';

import { Segments } from '~/app/components/segments';
import {
  calculate,
  grades,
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
}

function load(): Saved {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '') as Saved;

    if (members[saved.member] && sizes.includes(saved.d)) {
      return saved;
    }
  } catch {
    // 처음 열 때는 기본값
  }

  return { member: 4, d: 22, grade: 'SD600', fck: 27, top: false };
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

        <p className="foot">
          부재를 고르면 현장 구조일반사항의 fck·상부근 여부가 기본값으로
          들어가요. 계산식: {rules[member.rule]}
        </p>
      </div>

      <div className="group rbres" aria-live="polite">
        <h2 className="cap">
          {member.name} {mark(state.d, state.grade)}
        </h2>

        <div className="rbnums">
          <div>
            <span>정착길이 ld</span>
            <b>
              {result.ld.toLocaleString('ko-KR')}
              <small>mm</small>
            </b>
            <SiteNote site={siteLd} calc={result.ld} />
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
          {result.steps.map((s) => (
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
