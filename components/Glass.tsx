'use client';

// Puente entre el portafolio y Liquid Glass (components/liquid-glass, MIT).
// - El motor WebGL se descarga aparte y después de la primera pintura: no retrasa la carga.
// - Si el visitante pidió reducir la transparencia o más contraste, no se usa el vidrio
//   y el elemento conserva su estilo CSS sólido.
// - Sin WebGL2 la propia biblioteca deja el estilo CSS tal cual.

import dynamic from 'next/dynamic';
import { useSyncExternalStore, type ComponentProps } from 'react';
import type { GlassLayer as GlassLayerT } from './liquid-glass/glass-layer';
import type { GlassLens as GlassLensT } from './liquid-glass/glass-lens';

const Layer = dynamic(() => import('./liquid-glass/glass-layer').then(m => m.GlassLayer), { ssr: false });
const Lens = dynamic(() => import('./liquid-glass/glass-lens').then(m => m.GlassLens), { ssr: false });

const QUERY = '(prefers-reduced-transparency: reduce), (prefers-contrast: more)';

// El motor compila shaders y fotografía la página: es trabajo pesado del hilo principal.
// Solo arranca cuando el visitante interactúa por primera vez (mover el puntero, tocar,
// desplazarse o usar el teclado) y el navegador está libre. Hasta entonces, y para siempre
// si nunca interactúa, se ve el estilo CSS normal.
let armed = false;
const listeners = new Set<() => void>();
let started = false;

function arm() {
  if (armed) return;
  armed = true;
  listeners.forEach(l => l());
}

function startWatching() {
  if (started || typeof window === 'undefined') return;
  started = true;
  const events = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown'] as const;
  const go = () => {
    events.forEach(e => window.removeEventListener(e, go));
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (idle) idle(arm, { timeout: 1200 });
    else setTimeout(arm, 200);
  };
  events.forEach(e => window.addEventListener(e, go, { passive: true, once: true }));
}

function subscribe(cb: () => void) {
  startWatching();
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', cb);
  listeners.add(cb);
  return () => {
    mq.removeEventListener('change', cb);
    listeners.delete(cb);
  };
}

// Si el navegador dibuja WebGL sin tarjeta gráfica (renderizado por software), el vidrio
// costaría segundos de CPU: en ese caso se queda el estilo CSS.
let hardware: boolean | null = null;
function hasHardwareGl() {
  if (hardware !== null) return hardware;
  // ?glass=force lo activa de todos modos (para probarlo en cualquier equipo)
  if (new URLSearchParams(window.location.search).get('glass') === 'force') return (hardware = true);
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return (hardware = false);
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    hardware = !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    hardware = false;
  }
  return hardware;
}

function snapshot() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return armed && !saveData && !window.matchMedia(QUERY).matches && hasHardwareGl();
}

/** true en el navegador cuando el vidrio es apropiado para este visitante y ya interactuó. */
export function useGlassAllowed() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}

/** Capa de vidrio: debe ser el PRIMER hijo de un elemento con `data-glass-host`. */
export function Glass(props: ComponentProps<typeof GlassLayerT>) {
  return useGlassAllowed() ? <Layer {...props} /> : null;
}

/** Lente que viaja entre las pestañas: primer hijo del contenedor con `data-glass-host`. */
export function GlassTabLens(props: ComponentProps<typeof GlassLensT>) {
  return useGlassAllowed() ? <Lens {...props} /> : null;
}
