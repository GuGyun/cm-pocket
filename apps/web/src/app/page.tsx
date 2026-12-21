import { createFileRoute, Link, useLocation } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

import { Board } from '~/app/components/board';
import { Cad } from '~/app/components/cad';
import { Handbook, type Selection } from '~/app/components/handbook';

export const Route = createFileRoute('/')({ ssr: false, component: Page });
const titles = { board: '보드판', cad: '도면', handbook: '핸드북' };
function Page() {
  const hash = useLocation({ select: (location) => location.hash });
  const view = hash === 'cad' || hash === 'handbook' ? hash : 'board';
  const [selection, select] = useState<{ key: number; target?: Selection }>({
    key: 0,
  });
  const [message, notify] = useState('');
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
      return;
    }
    const service = navigator.serviceWorker;
    const onMessage = (event: MessageEvent) => {
      if (event.data === 'cached') {
        notify('오프라인 준비 완료. 이제 인터넷 없이 열립니다');
      }
    };
    service.addEventListener('message', onMessage);
    service
      .register(`${import.meta.env.BASE_URL}sw.js`)
      .catch(() => notify('오프라인 준비에 실패했습니다'));
    return () => service.removeEventListener('message', onMessage);
  }, []);
  useEffect(() => {
    if (!message) {
      return;
    }
    const timer = setTimeout(() => notify(''), 3500);
    return () => clearTimeout(timer);
  }, [message]);
  return (
    <div id={view} className="app">
      <nav aria-label="주요 메뉴">
        <Link
          to="/"
          hash="board"
          data-t="board"
          className={view === 'board' ? 'on' : ''}
        >
          <svg
            className="o"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          >
            <path d="M4 8h3l1.6-2.4h6.8L17 8h3v11H4z" />
            <circle cx="12" cy="13.2" r="3.6" />
          </svg>
          <svg className="f" viewBox="0 0 24 24">
            <path fill="currentColor" d="M8.6 5.6h6.8L17 8h3v11H4V8h3z" />
            <circle
              cx="12"
              cy="13.2"
              r="3.6"
              fill="none"
              stroke="var(--bar)"
              strokeWidth="1.8"
            />
          </svg>
          보드판
        </Link>
        <Link
          to="/"
          hash="cad"
          data-t="cad"
          className={view === 'cad' ? 'on' : ''}
        >
          <svg
            className="o"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path d="M4 20L20 4M4 20h6M4 20v-6M15 4h5v5" />
            <path d="M8.5 15.5l1.5 1.5M11.5 12.5l1.5 1.5M14.5 9.5l1.5 1.5" />
          </svg>
          <svg
            className="f"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path d="M4 20L20 4M4 20h6M4 20v-6M15 4h5v5" />
            <path d="M8.5 15.5l1.5 1.5M11.5 12.5l1.5 1.5M14.5 9.5l1.5 1.5" />
          </svg>
          도면
        </Link>
        <Link
          to="/"
          hash="handbook"
          data-t="handbook"
          className={view === 'handbook' ? 'on' : ''}
        >
          <svg
            className="o"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          >
            <path d="M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20" />
          </svg>
          <svg className="f" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M11.2 6C9.2 4.7 6.5 4.3 3.5 4.7v14c3-.4 5.7 0 7.7 1.2zm1.6 0c2-1.3 4.7-1.7 7.7-1.3v14c-3-.4-5.7 0-7.7 1.2z"
            />
          </svg>
          핸드북
        </Link>
      </nav>
      <div className="workspace">
        <header>
          <small>
            <i />
            감리 수첩
          </small>
          <h1 id="sub">{titles[view]}</h1>
        </header>
        <main>
          <section data-v="board" className={view === 'board' ? 'on' : ''}>
            <Board
              select={(target) =>
                select((prev) => ({ key: prev.key + 1, target }))
              }
              notify={notify}
            />
          </section>
          <section data-v="cad" className={view === 'cad' ? 'on' : ''}>
            <Cad />
          </section>
          <section
            data-v="handbook"
            className={view === 'handbook' ? 'on' : ''}
          >
            <Handbook key={selection.key} selection={selection.target} />
          </section>
        </main>
      </div>
      <output className={message ? 'toast on' : 'toast'}>{message}</output>
    </div>
  );
}
