import { createFileRoute, useLocation } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

import { Board } from '~/app/components/board';
import { Cad } from '~/app/components/cad';
import { Handbook, type Selection } from '~/app/components/handbook';
import { Navigation, views } from '~/app/components/navigation';

export const Route = createFileRoute('/')({ ssr: false, component: Page });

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
      <Navigation view={view} />

      <div className="workspace">
        <header>
          <h1 id="sub">{views[view].title}</h1>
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
