import { ScalesIcon } from '@phosphor-icons/react';
import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { useEffect, useMemo, useRef, useState } from 'react';

import type { Selection } from '~/app/components/handbook';
import { candidates, fallbackNotes, lawsQuery } from '~/lib/laws';

export function Related({
  text,
  select,
  notify,
}: {
  text: string;
  select: (s: Selection) => void;
  notify: (s: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const { data, isPending } = useQuery({ ...lawsQuery, enabled: open });

  useEffect(() => {
    if (open) {
      box.current?.scrollIntoView({ block: 'start' });
    }
  }, [open]);

  const articles = useMemo(
    () => (open && data ? candidates(text, data.articles, 4) : []),
    [open, data, text],
  );
  const notes =
    open && !articles.length && !isPending ? fallbackNotes(text) : [];

  function search() {
    if (!text.trim()) {
      notify('내용에 발견한 문제를 적어 주세요');
      document.querySelector<HTMLTextAreaElement>('#bText')?.focus();
      return;
    }

    setOpen(true);
  }

  return (
    <>
      <button
        type="button"
        className="lawbtn"
        id="lawBtn"
        onClick={search}
        disabled={open && isPending}
      >
        <ScalesIcon weight="duotone" aria-hidden />
        <span>내용으로 관련 법령 보기</span>
        <em>참고용</em>
      </button>

      {open && (
        <div id="lawBox" ref={box}>
          <h2 className="cap">관련 법령 (참고용)</h2>
          <div className="group" id="lawList">
            {isPending && (
              <div className="law load">법령 원문에서 후보를 찾는 중…</div>
            )}

            {articles.map((a) => (
              <div className="law" key={a.id}>
                <div className="art">
                  {a.doc.n} {a.row[1]}
                  <span className="badge ok">원문</span>
                  {a.row[5] && <span className="badge">개정 예정</span>}
                </div>
                <h4>{a.row[2]}</h4>
                <Link
                  to="/"
                  hash="handbook"
                  onClick={() => select({ article: a })}
                >
                  원문 보기 ›
                </Link>
              </div>
            ))}

            {notes.map((note) => (
              <div className="law" key={note.t}>
                <div className="art">{note.s}</div>
                <h4>{note.t}</h4>
                <Link
                  to="/"
                  hash="handbook"
                  onClick={() => select({ title: note.t })}
                >
                  핵심 정리 보기 ›
                </Link>
              </div>
            ))}

            {!isPending && !articles.length && !notes.length && (
              <div className="law load">
                맞는 조항을 찾지 못했습니다. 내용을 조금 더 구체적으로 적어
                보세요.
              </div>
            )}
          </div>

          <p className="foot">
            내용의 단어로 찾은 참고 정보입니다. 적용 전 원문을 확인하세요.
          </p>
        </div>
      )}
    </>
  );
}
