import { useEffect, useRef, useState } from 'react';

import { fields, type QuickField, quickFields } from '~/lib/board';

type Lists = Record<QuickField, string[]>;

function EditField({
  name,
  initial,
  finish,
}: {
  name: QuickField;
  initial: string;
  finish: (s: string) => void;
}) {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.focus();
    input.current?.select();
  }, []);

  return (
    <input
      ref={input}
      defaultValue={initial}
      className="qin"
      placeholder={`${fields[name]} 입력`}
      enterKeyHint="done"
      onBlur={(e) => finish(e.target.value.trim())}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing) {
          return;
        }

        if (e.key === 'Escape') {
          finish('');
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
    />
  );
}

export function Quick({
  board,
  lists,
  update,
  choose,
}: {
  board: Record<QuickField, string>;
  lists: Lists;
  update: (name: QuickField, list: string[]) => void;
  choose: (name: QuickField, value: string) => void;
}) {
  const [editing, edit] = useState(false);
  const [target, setTarget] = useState<{ field: QuickField; value: string }>();

  function finish(field: QuickField, old: string, value: string) {
    setTarget(undefined);
    if (!value || old === value) {
      return;
    }

    const list = lists[field].filter((x) => x !== value);

    if (old) {
      list.splice(list.indexOf(old), 1, value);
    } else {
      list.unshift(value);
    }

    update(field, list);
    if (old && board[field].trim() === old) {
      choose(field, value);
    }
  }

  return (
    <div className="group quick">
      <div className="capbar">
        <h2 className="cap">빠른 선택</h2>
        <button
          type="button"
          id="qEdit"
          onClick={() => {
            edit(!editing);
            setTarget(undefined);
          }}
        >
          {editing ? '완료' : '편집'}
        </button>
      </div>

      {quickFields.map((field) => (
        <div key={field} className="qrow">
          <span>{fields[field]}</span>
          <div className="qchips" id={field === 'bSite' ? 'qSite' : 'qWork'}>
            {!editing && !lists[field].length && (
              <em>{fields[field]}을 입력하면 여기에 저장돼요</em>
            )}

            {(editing ? ['', ...lists[field]] : lists[field]).map((value) => {
              if (target?.field === field && target.value === value) {
                return (
                  <EditField
                    key={value}
                    initial={value}
                    name={field}
                    finish={(next) => finish(field, value, next)}
                  />
                );
              }

              return (
                <div className="qchip flex shrink-0 items-center" key={value}>
                  <button
                    type="button"
                    className={value ? '' : 'qadd'}
                    aria-pressed={!editing && board[field].trim() === value}
                    onClick={() => {
                      if (editing) {
                        setTarget({ field, value });
                      } else {
                        choose(field, value);
                      }
                    }}
                  >
                    {value || '＋ 추가'}
                  </button>

                  {editing && value && (
                    <button
                      type="button"
                      className="qremove"
                      aria-label={`${value} 지우기`}
                      onClick={() =>
                        update(
                          field,
                          lists[field].filter((x) => x !== value),
                        )
                      }
                    >
                      <svg
                        aria-hidden="true"
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      >
                        <path d="M3 3l8 8M11 3l-8 8" />
                      </svg>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
