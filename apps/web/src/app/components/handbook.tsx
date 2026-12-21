import { MagnifyingGlassIcon } from '@phosphor-icons/react';
import { useQuery } from '@tanstack/react-query';
import { Fragment, useDeferredValue, useState } from 'react';

import { Segments } from '~/app/components/segments';
import { core, coreCategories, lawOf } from '~/lib/core';
import { type Article, groups, lawsQuery } from '~/lib/laws';

export type Selection = { article: Article } | { title: string };

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) {
    return text;
  }

  const pattern = new RegExp(
    `(${terms
      .map((t) => t.replaceAll(/[.*+?^{}$()|[\]\\]/gu, '\\$&'))
      .join('|')})`,
    'giu',
  );
  let offset = 0;

  return text.split(pattern).map((chunk, i) => {
    offset += chunk.length;

    return i % 2 ? <mark key={offset}>{chunk}</mark> : chunk;
  });
}

function ArticleCard({
  article,
  terms,
  expanded = false,
}: {
  article: Article;
  terms: string[];
  expanded?: boolean;
}) {
  const { row, doc } = article;
  const [, number, title, chapter, body, update] = row;

  const [open, toggle] = useState(expanded);
  const [up, setUp] = useState(false);

  const url =
    doc.k === '법령' && /^제\d/u.test(number)
      ? `https://www.law.go.kr/법령/${encodeURIComponent(
          doc.n.replaceAll(/\s/gu, ''),
        )}/${encodeURIComponent(number)}`
      : doc.url;

  return (
    <article className="card art2">
      <div className="meta">
        <b>{doc.n}</b> · {chapter}
      </div>
      <h3>
        {number} {title && <Highlight terms={terms} text={`(${title})`} />}
        {update && <span className="badge2">개정 예정</span>}
      </h3>

      <div className={open ? 'body' : 'body clip'}>
        <Highlight text={body} terms={terms} />
      </div>

      {up && (
        <div className="up">
          [개정 예정, {doc.up?.eff} 시행]{'\n'}
          {update}
        </div>
      )}

      <div className="tools">
        <button type="button" onClick={() => toggle(!open)}>
          {open ? '접기' : '펼치기'}
        </button>
        {update && (
          <button type="button" onClick={() => setUp(!up)}>
            개정 예정 내용 ({doc.up?.eff} 시행)
          </button>
        )}
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer">
            국가법령정보센터 ›
          </a>
        )}
      </div>
    </article>
  );
}

function Notes({ category, terms }: { category: string; terms: string[] }) {
  const notes = core.filter(
    (h) =>
      (category === '전체' || category === h.c) &&
      terms.every((term) =>
        [h.t, h.s, h.c, ...h.b, h.m].join(' ').toLowerCase().includes(term),
      ),
  );

  return (
    <>
      <div className="count" id="cnt">
        {notes.length}개 항목
      </div>

      <div id="list">
        {notes.map((h, i) => (
          <Fragment key={h.t}>
            {lawOf(notes[i - 1]?.s ?? '') !== lawOf(h.s) && (
              <h2 className="lawhead">{lawOf(h.s)}</h2>
            )}
            <article className="card">
              <h3>
                <Highlight terms={terms} text={h.t} />
              </h3>
              <div className="src">
                {h.l ? (
                  <a href={h.l} target="_blank" rel="noopener noreferrer">
                    <Highlight terms={terms} text={h.s} />
                  </a>
                ) : (
                  h.s
                )}{' '}
                · {h.c}
              </div>

              <ul>
                {h.b.map((line) => (
                  <li key={line}>
                    <Highlight terms={terms} text={line} />
                  </li>
                ))}
              </ul>

              {h.m && (
                <div className="memo">
                  <b>실무 메모</b> <Highlight terms={terms} text={h.m} />
                </div>
              )}
            </article>
          </Fragment>
        ))}

        {notes.length === 0 && (
          <div className="empty">
            찾는 항목이 없습니다. 법령 원문에서 찾아 보세요.
          </div>
        )}
      </div>

      <p className="hint">
        원문 확인일 2026-12-18 (국가법령정보센터, 국가건설기준센터). 실무 메모는
        작성자의 해석입니다.
      </p>
    </>
  );
}

function Laws({
  category,
  terms,
  article,
  documentName,
  showDoc,
  limit,
  more,
}: {
  category: string;
  terms: string[];
  article?: Article;
  documentName?: string;
  showDoc: (name: string) => void;
  limit: number;
  more: () => void;
}) {
  const { data, isError, refetch } = useQuery(lawsQuery);

  if (isError) {
    return (
      <div className="empty">
        법령 원문을 불러오지 못했습니다.{' '}
        <button type="button" onClick={() => refetch()}>
          다시 시도
        </button>
      </div>
    );
  }

  if (!data) {
    return <div className="empty">법령 원문을 불러오는 중…</div>;
  }

  const filter =
    groups.find(([name]) => name === category)?.[1] ?? (() => true);
  const docs = data.docs.filter((d) => filter(d.n));
  const browsing = !terms.length && !documentName && !article;
  const rows = article
    ? [article]
    : data.articles.filter((a) => {
        if (documentName) {
          return a.doc.n === documentName;
        }
        if (browsing || !filter(a.doc.n)) {
          return false;
        }

        return terms.every((t) =>
          /^제?\d+조(?:의\d+)?$/u.test(t)
            ? a.row[1] === (t.startsWith('제') ? t : `제${t}`)
            : a.hay.includes(t),
        );
      });

  return (
    <>
      <div className="count" id="cnt">
        {browsing
          ? `${docs.length}개 법령·규칙 · 검색어를 넣으면 조문을 찾습니다`
          : `${documentName ?? ''} ${rows.length.toLocaleString()}개 조문`}
      </div>

      <div id="list" className={browsing ? 'document-list' : 'article-list'}>
        {browsing &&
          docs.map((d) => (
            <article className="card" key={d.n}>
              <h3>{d.n}</h3>
              <div className="src">
                {d.k} · 시행 {d.eff} {d.no && `· 제${d.no}호`}{' '}
                {d.up && `· 개정 예정 ${d.up.eff}`}
              </div>
              <button
                type="button"
                className="btn"
                onClick={() => showDoc(d.n)}
              >
                조문 보기
              </button>
            </article>
          ))}

        {rows.slice(0, limit).map((row) => (
          <ArticleCard
            key={row.id}
            article={row}
            terms={terms}
            expanded={!!article}
          />
        ))}

        {!browsing && rows.length === 0 && (
          <div className="empty">
            찾는 조문이 없습니다. 단어를 줄이거나 바꿔 보세요.
          </div>
        )}
      </div>

      {rows.length > limit && (
        <button type="button" id="more" className="btn more" onClick={more}>
          더 보기
        </button>
      )}

      <p className="hint">
        법령 {data.docs.filter((d) => d.k === '법령').length}개·행정규칙{' '}
        {data.docs.filter((d) => d.k === '행정규칙').length}개, 조문{' '}
        {data.articles.length.toLocaleString()}개. {data.built} 기준. 정확한
        적용은 국가법령정보센터 원문으로 확인하세요.
      </p>
    </>
  );
}

export function Handbook({ selection }: { selection?: Selection }) {
  const [full, setFull] = useState(!!selection && 'article' in selection);
  const [query, setQuery] = useState(
    selection && 'title' in selection ? selection.title : '',
  );
  const [category, setCategory] = useState('전체');
  const [article, setArticle] = useState(
    selection && 'article' in selection ? selection.article : undefined,
  );
  const [doc, setDoc] = useState<string>();
  const [limit, setLimit] = useState(50);

  const terms = useDeferredValue(query)
    .trim()
    .toLowerCase()
    .split(/\s+/u)
    .filter(Boolean);

  function reset(name = '전체') {
    setCategory(name);
    setDoc(undefined);
    setArticle(undefined);
    setLimit(50);
  }

  const categories = full
    ? groups.map(([name]) => name)
    : ['전체', ...coreCategories];

  return (
    <>
      <div className="handbook-controls">
        <Segments
          label="핸드북"
          id="hbMode"
          value={full ? 'full' : 'core'}
          onSelect={(v) => {
            setFull(v === 'full');
            reset();
          }}
          options={[
            ['core', '핵심 정리'],
            ['full', '법령 원문'],
          ]}
        />

        <div className="search">
          <div className="sbox">
            <MagnifyingGlassIcon weight="bold" aria-hidden />
            <input
              id="q"
              type="search"
              value={query}
              placeholder={
                full ? '비계 침하, 제58조 등' : '침하, 겹침길이, 한중, 해체'
              }
              aria-label="핸드북 검색"
              autoComplete="off"
              onChange={(e) => {
                setQuery(e.target.value);
                reset(category);
              }}
            />
          </div>

          <div className="chips" id="cats">
            {categories.map((name) => (
              <button
                type="button"
                key={name}
                aria-pressed={category === name}
                onClick={() => reset(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="handbook-results">
        {full ? (
          <Laws
            category={category}
            terms={terms}
            article={article}
            documentName={doc}
            showDoc={(name) => {
              setDoc(name);
              scrollTo(0, 0);
            }}
            limit={limit}
            more={() => setLimit(limit + 50)}
          />
        ) : (
          <Notes category={category} terms={terms} />
        )}
      </div>
    </>
  );
}
