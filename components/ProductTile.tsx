import Link from 'next/link';
import type { Project } from '@/content/projects';
import { lookOf } from '@/content/presentation';
import { nb } from '@/lib/text';
import { PhoneFrame, WindowFrame } from './Frames';

type Props = { project: Project; wide?: boolean; priority?: boolean };

/** Mosaico grande de proyecto, presentado como la página de un producto. */
export function ProductTile({ project: p, wide = false, priority = false }: Props) {
  const look = lookOf(p.slug);
  const mobileShot = p.gallery.find(g => g.mobile);
  const href = `/proyectos/${p.slug}`;
  return (
    <article
      className={`reveal-scale relative isolate flex flex-col overflow-hidden rounded-[var(--radius-tile)] ${look.dark ? 'theme-dark' : ''}`}
      style={{ background: look.tint }}
    >
      <div className="relative z-10 mx-auto max-w-[40rem] px-6 pt-11 text-center sm:pt-14">
        <p className="eyebrow">
          <span style={{ color: look.accent }}>{p.kindLabel}</span> · {p.year}
        </p>
        <h3 className={`${wide ? 'display-l' : 'display-m'} mt-2 text-fg`}>{nb(p.title)}</h3>
        <p className="lead mx-auto mt-3 max-w-[34rem] !text-[1.08rem] sm:!text-[1.2rem]">{look.pitch}</p>
        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[1.02rem]">
          {p.demo && (
            <Link href={`${href}#demo`} className="chev-link">
              Probar la demo
            </Link>
          )}
          <Link href={href} className="chev-link" aria-label={`Ver el caso de ${p.title}`}>
            Ver el caso
          </Link>
        </p>
      </div>

      {p.cover && (
        <Link href={href} tabIndex={-1} aria-hidden="true" className={`relative mt-10 block ${wide ? 'px-6 sm:px-16 lg:px-28' : 'px-6 sm:px-10'}`}>
          <div className="tilt-in relative">
            <WindowFrame
              src={p.cover}
              alt=""
              label={p.title.toLowerCase()}
              pixel={p.coverStyle === 'pixel'}
              sizes={wide ? '(min-width: 1200px) 960px, 90vw' : '(min-width: 1024px) 520px, 90vw'}
              priority={priority}
              className="translate-y-6 rounded-b-none"
            />
            {wide && mobileShot && (
              <div className="drift absolute -bottom-2 right-[-0.5rem] hidden w-[18%] min-w-[7.5rem] sm:block lg:right-[-2rem]">
                <PhoneFrame src={mobileShot.src} alt="" sizes="200px" />
              </div>
            )}
          </div>
        </Link>
      )}
    </article>
  );
}
