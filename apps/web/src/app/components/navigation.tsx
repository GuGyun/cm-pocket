import {
  BookOpenIcon,
  CameraIcon,
  CaretDoubleLeftIcon,
  CaretDoubleRightIcon,
  NotebookIcon,
  RulerIcon,
} from '@phosphor-icons/react';
import { Link } from '@tanstack/react-router';
import { useState } from 'react';

import { persist } from '~/lib/board';

export const views = {
  board: { title: '보드판', icon: CameraIcon },
  cad: { title: '도면', icon: RulerIcon },
  handbook: { title: '핸드북', icon: BookOpenIcon },
};

const items = Object.keys(views) as (keyof typeof views)[];
const sidebarKey = 'gamri-sidebar-v1';
const clamp = (value: number) => Math.max(200, Math.min(320, value));

function initialSidebar() {
  try {
    const saved = JSON.parse(localStorage.getItem(sidebarKey) ?? '{}');

    return {
      collapsed: saved.collapsed === true,
      width: Number.isFinite(saved.width) ? clamp(saved.width) : 240,
    };
  } catch {
    return { collapsed: false, width: 240 };
  }
}

export function Navigation({ view }: { view: keyof typeof views }) {
  const [sidebar, setSidebar] = useState(initialSidebar);
  const { collapsed, width } = sidebar;
  const Toggle = collapsed ? CaretDoubleRightIcon : CaretDoubleLeftIcon;

  function update(next: typeof sidebar) {
    setSidebar(next);
    persist(sidebarKey, next);
  }

  return (
    <nav aria-label="주요 메뉴" data-collapsed={collapsed}>
      <div className="sidebar-head" style={{ width: collapsed ? 72 : width }}>
        <div className="brand">
          <NotebookIcon weight="fill" size={26} aria-hidden />
          감리 수첩
        </div>
        <button
          type="button"
          aria-expanded={!collapsed}
          aria-label={collapsed ? '사이드바 펼치기' : '사이드바 접기'}
          onClick={() => update({ ...sidebar, collapsed: !collapsed })}
        >
          <Toggle weight="bold" size={16} aria-hidden />
        </button>
      </div>

      <div className="nav-links">
        <div
          aria-hidden
          className="nav-indicator"
          style={{ transform: `translateX(${items.indexOf(view) * 100}%)` }}
        />

        {items.map((key) => {
          const { title, icon: Icon } = views[key];
          const active = key === view;

          return (
            <Link
              key={key}
              to="/"
              hash={key}
              activeOptions={{ includeHash: true }}
              data-t={key}
              aria-label={title}
              aria-current={active ? 'page' : false}
              title={title}
              className={active ? 'on' : ''}
            >
              <Icon weight={active ? 'fill' : 'bold'} size={24} aria-hidden />
              <span>{title}</span>
            </Link>
          );
        })}
      </div>

      {!collapsed && (
        <input
          className="sidebar-resize"
          type="range"
          aria-label="사이드바 너비"
          value={width}
          min={200}
          max={320}
          onChange={(event) =>
            update({ collapsed, width: event.target.valueAsNumber })
          }
          onPointerDown={(event) => {
            event.preventDefault();
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
              setSidebar({
                collapsed,
                width: clamp(Math.round(event.clientX)),
              });
            }
          }}
          onLostPointerCapture={() => persist(sidebarKey, sidebar)}
        />
      )}
    </nav>
  );
}
