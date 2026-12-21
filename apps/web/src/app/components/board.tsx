import { useState } from 'react';

import type { Selection } from '~/app/components/handbook';
import { MediaTray } from '~/app/components/media-tray';
import { Quick } from '~/app/components/quick';
import { Related } from '~/app/components/related';
import { Segments } from '~/app/components/segments';
import {
  type BoardData,
  boardKey,
  fields,
  initialBoard,
  initialQuick,
  persist,
  type QuickField,
  quickKey,
  today,
} from '~/lib/board';

const placeholders = {
  bSite: '구미 대광로제비앙',
  bWork: '가설공사(비계)',
  bLoc: '105동 외부 3층',
  bText: '시스템비계 밑받침 하부 지반 침하',
  bDate: '',
};

const appearance: [keyof BoardData, string, [string, string, string?][]][] = [
  [
    'bSize',
    '크기',
    [
      ['s', '작게'],
      ['m', '보통'],
      ['l', '크게'],
    ],
  ],
  [
    'bStyle',
    '색',
    [
      ['white', '흰색'],
      ['green', '칠판'],
    ],
  ],
  [
    'bPos',
    '위치',
    [
      ['tl', '↖', '왼쪽 위'],
      ['tr', '↗', '오른쪽 위'],
      ['bl', '↙', '왼쪽 아래'],
      ['br', '↘', '오른쪽 아래'],
    ],
  ],
];

export function Board({
  select,
  notify,
}: {
  select: (s: Selection) => void;
  notify: (s: string) => void;
}) {
  const [board, setBoard] = useState(initialBoard);
  const [lists, setLists] = useState(() => initialQuick(board));

  function change(field: keyof BoardData, value: string) {
    const next = { ...board, [field]: value };
    setBoard(next);

    const { bSite, bWork, bSize, bStyle, bPos } = next;
    persist(boardKey, { bSite, bWork, bSize, bStyle, bPos });
  }

  function update(field: QuickField, values: string[]) {
    const next = { ...lists, [field]: values };
    setLists(next);
    persist(quickKey, { site: next.bSite, work: next.bWork });
  }

  function remember(field: keyof BoardData) {
    if (field !== 'bSite' && field !== 'bWork') {
      return;
    }

    const value = board[field].trim();

    if (value) {
      update(
        field,
        [value, ...lists[field].filter((x) => x !== value)].slice(0, 20),
      );
    }
  }

  return (
    <>
      <Quick board={board} lists={lists} choose={change} update={update} />

      <div className="board-columns">
        <div className="board-fields">
          <div className="group">
            <h2 className="cap">보드 내용</h2>
            {(Object.keys(fields) as (keyof typeof fields)[]).map((id) => {
              const props = {
                id,
                placeholder: placeholders[id],
                value: board[id],
                onBlur: () => remember(id),
              };

              return (
                <div
                  className={id === 'bText' ? 'cellrow top' : 'cellrow'}
                  key={id}
                >
                  <label htmlFor={id}>{fields[id]}</label>
                  {id === 'bText' ? (
                    <textarea
                      {...props}
                      onChange={(e) => change(id, e.target.value)}
                    />
                  ) : (
                    <input
                      {...props}
                      type={id === 'bDate' ? 'date' : 'text'}
                      onChange={(e) => change(id, e.target.value)}
                    />
                  )}
                </div>
              );
            })}

            <p className="foot">
              빈칸은 보드에 표시되지 않아요. 새 현장명과 공종은 빠른 선택에
              저장돼요.
            </p>
          </div>

          <Related
            key={board.bText}
            text={board.bText}
            select={select}
            notify={notify}
          />
        </div>

        <div className="board-media">
          <div className="group">
            <h2 className="cap">보드 모양</h2>
            {appearance.map(([key, label, options]) => (
              <div key={key} className="cellrow">
                <span>{label}</span>
                <Segments
                  label={label}
                  id={key}
                  value={board[key]}
                  options={options}
                  onSelect={(value) => change(key, value)}
                />
              </div>
            ))}
          </div>

          <MediaTray
            board={board}
            notify={notify}
            reset={() =>
              setBoard({ ...board, bLoc: '', bText: '', bDate: today() })
            }
          />
        </div>
      </div>
    </>
  );
}
