'use client';

import { useEffect, useState } from 'react';

/** Índice lateral que marca la sección visible. Sin JavaScript sigue siendo una lista de enlaces. */
export function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map(i => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      entries => {
        const vis = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="En esta página" className="text-sm">
      <p className="eyebrow">En esta página</p>
      <ul className="mt-3 space-y-0.5 border-l border-line">
        {items.map(i => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? 'location' : undefined}
              className={`-ml-px block border-l py-1.5 pl-4 transition-colors duration-300 ${active === i.id ? 'border-fg font-medium text-fg' : 'border-transparent text-muted hover:text-fg'}`}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
