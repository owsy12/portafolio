'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { GlassTabLens } from './Glass';

const Loading = () => (
  <div className="flex min-h-[520px] items-center justify-center rounded-2xl border border-line bg-surface" role="status">
    <span className="flex items-center gap-3 text-sm text-fg-2">
      <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-emerald border-t-transparent" />
      Cargando la demo…
    </span>
  </div>
);

// Cada demo es un bloque de código aparte: solo se descarga cuando alguien la abre.
const demos = {
  simuladores: dynamic(() => import('./demos/SimuladoresDemo').then(m => m.SimuladoresDemo), { ssr: false, loading: Loading }),
  descuke: dynamic(() => import('./demos/DescukeDemo').then(m => m.DescukeDemo), { ssr: false, loading: Loading }),
  sgpp: dynamic(() => import('./demos/SgppDemo').then(m => m.SgppDemo), { ssr: false, loading: Loading }),
  pasadena: dynamic(() => import('./demos/PasadenaDemo').then(m => m.PasadenaDemo), { ssr: false, loading: Loading }),
};

type Key = keyof typeof demos;

const tabs: { key: Key; label: string; slug: string; what: string; how: string }[] = [
  {
    key: 'simuladores',
    label: 'Simuladores',
    slug: 'simuladores-exani-usicamm',
    what: 'Presenta un examen de práctica con temporizador y mira tu resultado.',
    how: 'Recreación en React de las vistas WPF y la lógica de calificación. Preguntas de ejemplo.',
  },
  {
    key: 'descuke',
    label: 'Descuke',
    slug: 'descuke',
    what: 'Entra como administrador, RP, hostess o mesero y reserva una mesa en el croquis.',
    how: 'El código real de la aplicación con una base de datos simulada y datos ficticios.',
  },
  {
    key: 'sgpp',
    label: 'SGPP',
    slug: 'sgpp',
    what: 'Cambia de rol y recorre los menús del sistema de prácticas profesionales.',
    how: 'Recreación en React a partir de los archivos FXML y CSS de JavaFX.',
  },
  {
    key: 'pasadena',
    label: 'Pasadena',
    slug: 'pasadena',
    what: 'Recorre las pantallas del cliente de streaming: inicio, perfil, playlists y administración.',
    how: 'Recreación en React a partir de las vistas XAML de .NET MAUI.',
  },
];

export function DemoLab() {
  const [active, setActive] = useState<Key>('simuladores');
  const [near, setNear] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // No descargar ninguna demo hasta que la sección esté cerca de la pantalla
  useEffect(() => {
    const el = rootRef.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = tabs.findIndex(t => t.key === active);
    let n = -1;
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') n = 0;
    if (e.key === 'End') n = tabs.length - 1;
    if (n < 0) return;
    e.preventDefault();
    setActive(tabs[n].key);
    tabRefs.current[n]?.focus();
  }

  const tab = tabs.find(t => t.key === active)!;
  const Demo = demos[active];

  return (
    <div ref={rootRef}>
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Elige una demo"
          onKeyDown={onKey}
          data-glass-host=""
          className="relative isolate flex max-w-full rounded-full border border-line bg-surface p-1"
        >
          {/* Lente de vidrio líquido que viaja a la pestaña elegida y deforma lo que cruza */}
          <GlassTabLens value={active} />
          {tabs.map((t, i) => {
            const selected = t.key === active;
            return (
              <button
                key={t.key}
                ref={el => { tabRefs.current[i] = el; }}
                role="tab"
                type="button"
                id={`tab-${t.key}`}
                aria-selected={selected}
                aria-controls="demo-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(t.key)}
                className={`relative shrink-0 rounded-full px-3 py-2 text-[0.8rem] font-medium transition-colors duration-300 [[data-glass-moving]_&]:transition-none min-[400px]:px-4 sm:px-5 sm:text-sm ${
                  selected ? 'text-ink [[data-glass-traveling]_&]:text-fg-2' : 'text-fg-2 hover:text-fg'
                }`}
              >
                {selected && (
                  <span aria-hidden="true" data-glass-highlight="" className="absolute inset-0 rounded-full bg-fg [[data-glass-moving]_&]:opacity-0" />
                )}
                <span className="relative z-20">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-[44rem] text-center">
        <p className="text-[1.05rem] text-fg">{tab.what}</p>
        <p className="mt-1 text-sm text-muted">
          {tab.how}{' '}
          <Link href={`/proyectos/${tab.slug}`} className="chev-link whitespace-nowrap">Ver el caso</Link>
        </p>
      </div>

      <div id="demo-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-8">
        {near ? <Demo key={active} /> : <Loading />}
      </div>
    </div>
  );
}
