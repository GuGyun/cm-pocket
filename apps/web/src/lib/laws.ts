import { queryOptions } from '@tanstack/react-query';

import { core } from '~/lib/core';

interface LawDoc {
  n: string;
  k: string;
  eff: string;
  no: string;
  url: string;
  up?: { eff: string };
}

type Row = [number, string, string, string, string, string?];

export interface Article {
  id: number;
  doc: LawDoc;
  row: Row;
  hay: string;
}

async function loadLaws() {
  const response = await fetch(`${import.meta.env.BASE_URL}laws.json`);
  if (!response.ok) {
    throw new Error('법령 파일을 받지 못했습니다');
  }

  const { built, docs, arts }: { built: string; docs: LawDoc[]; arts: Row[] } =
    await response.json();
  const articles = arts.map((row, id) => {
    const doc = docs[row[0]];
    if (!doc) {
      throw new Error('조문의 출처를 찾지 못했습니다');
    }

    return {
      id,
      doc,
      row,
      hay: [doc.n, row[1], row[2], row[4]].join(' ').toLowerCase(),
    };
  });

  return { built, docs, articles };
}

export const lawsQuery = queryOptions({
  queryKey: ['laws'],
  queryFn: loadLaws,
  networkMode: 'always',
  staleTime: Infinity,
  gcTime: Infinity,
  retry: false,
});

export const groups: [string, (name: string) => boolean][] = [
  ['전체', () => true],
  ['산업안전보건', (n) => /^산업안전보건(?:법|기준)/u.test(n)],
  ['건설기술진흥법', (n) => n.startsWith('건설기술 진흥법')],
  ['주택법', (n) => n.startsWith('주택법')],
  ['감리·사업관리', (n) => /감리|사업관리방식/u.test(n)],
  [
    '안전·품질 지침',
    (n) =>
      /표준안전|안전관리 업무|품질관리 업무|산업안전보건관리비|안전보건대장|안전보건교육|타워크레인/u.test(
        n,
      ),
  ],
  ['건축법', (n) => n.startsWith('건축법')],
  ['건설산업기본법', (n) => n.startsWith('건설산업기본법')],
  ['중대재해', (n) => /중대재해/u.test(n)],
  ['시설물안전법', (n) => /시설물의 안전/u.test(n)],
  ['기타 기준', (n) => /주택건설기준|구조기준/u.test(n)],
];

const STOP =
  /(?:이|가|을|를|은|는|에|의|및|으로|로|에서|함|됨|부족|불량|미설치|미흡|없음|안됨|상태|확인|발견|일부|있음)$/u;

function toks(text: string) {
  return [
    ...new Set(
      text
        .toLowerCase()
        .split(/[\s,.·/()[\]~\-+:;]+/u)
        .map((t) => t.replace(STOP, ''))
        .filter((t) => t.length >= 2 && !/^\d+(?:cm|mm|m)?$/u.test(t)),
    ),
  ];
}

export function candidates(text: string, articles: Article[], limit: number) {
  const terms = toks(text);
  const weights = terms.map((term) => {
    const count = articles.filter((a) => a.hay.includes(term)).length;

    return { term, weight: count ? Math.log(articles.length / count) : 0 };
  });

  return articles
    .map((article) => {
      let score = 0;
      let hits = 0;
      const title = article.row[2].toLowerCase();

      for (const { term, weight } of weights) {
        if (article.hay.includes(term)) {
          hits++;
          score += weight * (title.includes(term) ? 2.5 : 1);
        }
      }

      if (hits < 2 && terms.length > 1) {
        score *= 0.4;
      }
      if (/산업안전보건기준|감리업무 세부기준|표준안전/u.test(article.doc.n)) {
        score *= 1.2;
      }

      return { article, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.article);
}

export function fallbackNotes(text: string) {
  const terms = toks(text);

  return core
    .map((note) => ({
      note,
      score: terms.filter((t) => `${note.t} ${note.b.join(' ')}`.includes(t))
        .length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.note);
}
