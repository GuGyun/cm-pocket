import { useState } from 'react';

import { DrawingView } from '~/app/components/drawing';
import { members } from '~/lib/details';

const legend = [
  ['b', '상부근·수직근'],
  ['r', '하부근·수평근'],
  ['a', '보강근·이음근'],
  ['s', '스터럽·띠철근'],
  ['dot', '점: 직각 방향 철근(가로근)'],
];

export function Details() {
  const [id, setId] = useState('slab');
  const member = members.find((m) => m.id === id);

  return (
    <div className="details">
      <fieldset className="members" aria-label="부재">
        {members.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m.id === id}
            onClick={() => setId(m.id)}
          >
            {m.name}
            <small>{m.groups.flatMap((g) => g.details).length}</small>
          </button>
        ))}
      </fieldset>

      <div className="legend">
        {legend.map(([kind, label]) => (
          <span key={kind} className={`d-key-${kind}`}>
            {label}
          </span>
        ))}
      </div>

      {member?.groups.map((group) => (
        <section key={group.title ?? member.id}>
          {group.title && <h2>{group.title}</h2>}

          <div className="group">
            {group.details.map((item) => (
              <details key={item.no}>
                <summary>
                  <b>{item.no}</b>
                  <span>{item.title}</span>
                </summary>

                <div className="figures">
                  {item.figures.map((figure) => (
                    <DrawingView key={figure.caption} {...figure} />
                  ))}
                </div>

                {item.tables?.map(([head = [], ...rows]) => (
                  <table key={head.join(',')}>
                    <thead>
                      <tr>
                        {head.map((cell) => (
                          <th key={cell}>{cell}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => (
                        <tr key={row.join(',')}>
                          {row.map((cell, i) => (
                            <td key={head[i]}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ))}

                <ul>
                  {item.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>

                <p className="foot">현장 구조일반사항 {item.sheet} 참고</p>
              </details>
            ))}
          </div>
        </section>
      ))}

      <p className="foot">
        이해를 돕기 위해 새로 그린 그림이며 축척은 맞지 않아요. 시공과 검측은
        구조도면과 구조일반사항 원본으로 확인하세요.
      </p>
    </div>
  );
}
