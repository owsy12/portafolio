import type { ArchLayer } from '@/content/projects';

/** Esquema por capas en HTML: se adapta a cualquier ancho y lo leen los lectores de pantalla. */
export function ArchDiagram({ layers, accent }: { layers: ArchLayer[]; accent?: string }) {
  const hasMine = layers.some(l => l.nodes.some(n => n.mine));
  const c = accent ?? 'var(--color-emerald)';
  return (
    <figure className="card p-4 sm:p-6">
      <ol className="flex flex-col gap-3" aria-label="Capas">
        {layers.map((layer, li) => (
          <li key={layer.label} className="grid gap-2 sm:grid-cols-[7.5rem_1fr] sm:items-stretch">
            <p className="flex items-center gap-2 text-sm font-medium text-muted">
              <span className="font-mono text-[0.7rem] text-muted">{String(li + 1).padStart(2, '0')}</span>
              {layer.label}
            </p>
            <ul className="flex flex-wrap gap-2">
              {layer.nodes.map(n => (
                <li
                  key={n.name}
                  className="min-w-[8.5rem] flex-1 rounded-xl border px-3.5 py-2.5"
                  style={
                    n.mine
                      ? { borderColor: `color-mix(in oklab, ${c} 45%, transparent)`, background: `color-mix(in oklab, ${c} 7%, var(--color-surface))` }
                      : { borderColor: 'var(--color-line)', background: 'var(--color-ink-2)' }
                  }
                >
                  <p className={`text-sm ${n.mine ? 'font-medium text-fg' : 'text-fg-2'}`}>
                    {n.name}
                    {n.mine && <span className="sr-only"> (lo hice yo)</span>}
                  </p>
                  {n.detail && <p className="mt-0.5 text-xs leading-snug text-muted">{n.detail}</p>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      {hasMine && (
        <figcaption className="mt-4 flex items-center gap-2 text-xs text-muted">
          <span aria-hidden="true" className="inline-block h-3 w-3 rounded" style={{ border: `1px solid ${c}`, background: `color-mix(in oklab, ${c} 15%, transparent)` }} />
          Lo que hice yo
        </figcaption>
      )}
    </figure>
  );
}
