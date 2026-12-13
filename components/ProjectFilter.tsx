'use client';

import { useState, type ReactNode } from 'react';

type Item = { slug: string; tags: string[]; node: ReactNode };

/** Filtros de la lista de proyectos. Sin JavaScript se ven todos los proyectos. */
export function ProjectFilter({ filters, items }: { filters: string[]; items: Item[] }) {
  const [active, setActive] = useState('Todos');
  const visible = items.filter(i => active === 'Todos' || i.tags.includes(active));
  return (
    <>
      <div role="group" aria-label="Filtrar proyectos" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {['Todos', ...filters].map(f => (
          <button
            key={f}
            type="button"
            aria-pressed={f === active}
            onClick={() => setActive(f)}
            className={`btn btn-sm shrink-0 ${f === active ? 'btn-primary' : 'btn-ghost'}`}
          >
            {f}
            <span className={`text-xs ${f === active ? 'opacity-70' : 'text-muted'}`}>
              {f === 'Todos' ? items.length : items.filter(i => i.tags.includes(f)).length}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">{visible.length} proyectos</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(i => <li key={i.slug}>{i.node}</li>)}
      </ul>
    </>
  );
}
