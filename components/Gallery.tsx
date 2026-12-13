'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { GalleryImage } from '@/content/projects';

type Sized = GalleryImage & { w: number; h: number };

// Carrusel con desplazamiento por pasos y visor a pantalla completa.
// Cada miniatura es un enlace a la imagen, así que funciona sin JavaScript.
export function Gallery({ images }: { images: Sized[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const all = [...images.filter(i => !i.mobile), ...images.filter(i => i.mobile)];

  const open = (i: number) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const go = useCallback((d: number) => setIndex(i => (i + d + all.length) % all.length), [all.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (!dlg?.open) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [go]);

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    const update = () => setEdges({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 });
    update();
    t.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { t.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const scroll = (d: number) => {
    const t = trackRef.current;
    if (t) t.scrollBy({ left: d * t.clientWidth * 0.8, behavior: 'smooth' });
  };

  const current = all[index];

  return (
    <div>
      <ul ref={trackRef} className="no-scrollbar -mx-5 flex snap-x snap-mandatory items-end gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:scroll-px-0 sm:px-0">
        {all.map((img, i) => (
          <li key={img.src} className={`shrink-0 snap-start ${img.mobile ? 'w-[min(14rem,55vw)]' : 'w-[min(40rem,84vw)]'}`}>
            <figure>
              <a
                href={img.src}
                onClick={open(i)}
                className="group block overflow-hidden rounded-2xl border border-line bg-surface-2"
                aria-label={`Ampliar: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.w}
                  height={img.h}
                  sizes={img.mobile ? '224px' : '(min-width: 768px) 640px, 84vw'}
                  className={`h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.02] ${img.pixel ? 'pixelated' : ''}`}
                />
              </a>
              {img.caption && <figcaption className="mt-2.5 text-sm text-muted">{img.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      {all.length > 1 && (
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={() => scroll(-1)} disabled={edges.start} className="btn btn-ghost btn-sm h-10 w-10 !p-0 disabled:opacity-35" aria-label="Capturas anteriores">←</button>
          <button type="button" onClick={() => scroll(1)} disabled={edges.end} className="btn btn-ghost btn-sm h-10 w-10 !p-0 disabled:opacity-35" aria-label="Capturas siguientes">→</button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="theme-dark m-auto max-h-[100dvh] w-full max-w-[100vw] bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-md"
        onClick={e => { if (e.target === dialogRef.current) dialogRef.current?.close(); }}
        aria-label="Visor de imágenes"
      >
        {current && (
          <div className="mx-auto flex max-w-6xl flex-col gap-3 p-3 sm:p-6">
            <div className="flex items-center justify-between gap-3 text-sm text-fg-2">
              <span className="font-mono text-xs text-muted">{index + 1} / {all.length}</span>
              <button type="button" onClick={() => dialogRef.current?.close()} className="btn btn-ghost btn-sm" autoFocus>Cerrar</button>
            </div>
            <div className="relative flex items-center justify-center">
              <Image
                src={current.src}
                alt={current.alt}
                width={current.w}
                height={current.h}
                sizes="100vw"
                className={`max-h-[78dvh] w-auto rounded-xl border border-line-2 object-contain ${current.pixel ? 'pixelated' : ''}`}
                unoptimized={current.pixel}
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <button type="button" onClick={() => go(-1)} className="btn btn-ghost btn-sm" aria-label="Imagen anterior">←</button>
              <p className="text-center text-sm text-fg-2">{current.caption || current.alt}</p>
              <button type="button" onClick={() => go(1)} className="btn btn-ghost btn-sm" aria-label="Imagen siguiente">→</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
