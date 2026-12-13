import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/content/projects';
import { lookOf } from '@/content/presentation';
import { imageSize } from '@/lib/images';
import { nb } from '@/lib/text';

/** Tarjeta compacta: toda la tarjeta es un enlace a la página del proyecto. */
export function ProjectCard({ project: p, headingLevel = 3, priority = false }: { project: Project; headingLevel?: 2 | 3; priority?: boolean }) {
  const look = lookOf(p.slug);
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const size = p.cover ? imageSize(p.cover) : null;
  return (
    <article className="group reveal relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.25)]">
      <div className={`relative aspect-[16/10] overflow-hidden ${look.dark ? 'theme-dark' : ''}`} style={{ background: look.tint }}>
        {p.cover && size && p.coverStyle === 'logo' ? (
          <Image
            src={p.cover}
            alt=""
            width={size.w}
            height={size.h}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            className="absolute inset-0 h-full w-full bg-white object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
          />
        ) : p.cover && size ? (
          <Image
            src={p.cover}
            alt=""
            width={size.w}
            height={size.h}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            className={`absolute inset-x-6 top-6 w-[calc(100%-3rem)] rounded-t-lg shadow-[0_10px_30px_-10px_rgb(0_0_0/0.35)] transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-1.5 ${p.coverStyle === 'pixel' ? 'pixelated' : ''}`}
          />
        ) : p.code ? (
          <pre aria-hidden="true" className="absolute inset-x-6 top-6 overflow-hidden rounded-t-lg bg-[#0e0e10] p-4 font-mono text-[0.66rem] leading-relaxed text-[#c7c7cc] shadow-[0_10px_30px_-10px_rgb(0_0_0/0.35)]">
            {p.code.source.split('\n').slice(0, 11).join('\n')}
          </pre>
        ) : (
          <div aria-hidden="true" className="absolute inset-0 flex items-end p-6">
            <p className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-none tracking-[-0.04em]" style={{ color: look.accent }}>
              {p.stack.slice(0, 3).join(' · ')}
            </p>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow">{p.year} · {p.kindLabel}</p>
        <H className="display-s mt-1.5 text-fg">
          <Link href={`/proyectos/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {nb(p.title)}
          </Link>
        </H>
        <p className="mt-2 leading-relaxed text-fg-2">{look.pitch || p.tagline}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
          {p.stack.slice(0, 3).map(s => <span key={s} className="tag">{s}</span>)}
          {p.demo && <span className="tag !border-emerald/30 !bg-emerald-soft !text-emerald">Demo</span>}
        </div>
      </div>
      {/* Indicador de foco visible para toda la tarjeta */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-emerald-2 group-has-[:focus-visible]:ring-2" />
    </article>
  );
}
