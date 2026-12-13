import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/content/projects';
import { lookOf } from '@/content/presentation';
import { imageSize } from '@/lib/images';
import { lowerFirst, nb } from '@/lib/text';
import { ArchDiagram } from '@/components/ArchDiagram';
import { Gallery } from '@/components/Gallery';
import { WindowFrame } from '@/components/Frames';
import { Toc } from '@/components/Toc';
import { Glass } from '@/components/Glass';
import { DescukeDemo } from '@/components/demos/DescukeDemo';
import { SgppDemo } from '@/components/demos/SgppDemo';
import { PasadenaDemo } from '@/components/demos/PasadenaDemo';
import { SimuladoresDemo } from '@/components/demos/SimuladoresDemo';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title}: ${lowerFirst(p.tagline)}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/proyectos/${p.slug}` },
    openGraph: { title, description: p.summary, url: `/proyectos/${p.slug}`, ...(p.cover ? { images: [{ url: p.cover }] } : {}) },
  };
}

const demoTitle: Record<string, string> = {
  descuke: 'Pruébalo con el código real.',
  sgpp: 'Recórrelo como si fuera el original.',
  pasadena: 'Recorre sus pantallas.',
  simuladores: 'Presenta un examen de práctica.',
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="reveal scroll-mt-20 pt-16 first:pt-0">
      <h2 id={`${id}-t`} className="display-s">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Check({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const look = lookOf(p.slug);
  const idx = projects.findIndex(x => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const nextLook = lookOf(next.slug);
  const gallery = p.gallery.map(g => ({ ...g, ...imageSize(g.src) }));
  const accentText = look.dark ? 'var(--color-emerald)' : look.accent;

  const toc = [
    { id: 'mi-parte', label: 'Qué hice yo' },
    { id: 'de-que-va', label: 'De qué va' },
    { id: 'que-hace', label: 'Qué hace' },
    { id: 'como-esta-hecho', label: 'Cómo está hecho' },
    ...(p.decisions.length ? [{ id: 'decisiones', label: 'Decisiones' }] : []),
    ...(p.timeline?.length ? [{ id: 'cronologia', label: 'Cronología' }] : []),
    ...(p.retro?.length ? [{ id: 'si-lo-hiciera-hoy', label: 'Si lo hiciera hoy' }] : []),
    ...(p.code ? [{ id: 'codigo', label: 'Código' }] : []),
    ...(p.notes?.length ? [{ id: 'notas', label: 'Notas' }] : []),
  ];

  const facts = [
    { k: 'Mi rol', v: p.role },
    { k: 'Equipo', v: p.team },
    { k: 'Estado', v: p.status },
    { k: 'Año', v: p.year },
  ];

  return (
    <article>
      {/* ───── Encabezado de producto ───── */}
      <header className={`relative overflow-hidden ${look.dark ? 'theme-dark' : ''}`} style={{ background: look.tint }}>
        <div className="container-x pt-8 sm:pt-10">
          <Link href="/proyectos" className="chev-link !text-muted text-sm [&::after]:hidden">← Todos los proyectos</Link>
          <div className="mx-auto max-w-[50rem] pt-10 text-center sm:pt-14">
            <p className="eyebrow hero-in"><span style={{ color: accentText }}>{p.kindLabel}</span> · {p.year}</p>
            <h1 className="display-xl hero-in-2 mt-3 !text-[clamp(2.75rem,8vw,6rem)]">{nb(p.title)}</h1>
            <p className="lead hero-in-2 mx-auto mt-4 max-w-[38rem]">{p.tagline}.</p>
            <div className="hero-in-3 mt-8 flex flex-wrap items-center justify-center gap-3">
              {p.demo && (
                <a href="#demo" data-glass-host="" className="btn btn-primary">
                  <Glass material="tinted" />
                  Probar la demo
                </a>
              )}
              {p.evidence.links.map((l, i) => {
                const primary = !p.demo && i === 0;
                return (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" data-glass-host="" className={`btn ${primary ? 'btn-primary' : 'btn-ghost'}`}>
                    <Glass material={primary ? 'tinted' : 'clear'} tint={primary ? undefined : 0.45} />
                    {l.label} ↗
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        {p.cover && p.coverStyle === 'logo' && (
          <div className="container-x mt-14">
            {/* Un logotipo no es una captura: va como tarjeta de presentación, sin marco de ventana */}
            <figure className="tilt-in mx-auto max-w-[52rem] overflow-hidden rounded-t-[2rem] border border-b-0 border-line bg-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.25)]">
              <Image
                src={p.cover}
                alt={p.coverAlt || p.title}
                width={imageSize(p.cover)?.w ?? 1536}
                height={imageSize(p.cover)?.h ?? 1024}
                priority
                sizes="(min-width: 1100px) 960px, 92vw"
                className="h-auto w-full"
              />
            </figure>
          </div>
        )}
        {p.cover && p.coverStyle !== 'logo' && (
          <div className="container-x mt-14">
            <div className="tilt-in mx-auto max-w-[60rem]">
              <WindowFrame
                src={p.cover}
                alt={p.coverAlt || p.title}
                label={p.title.toLowerCase()}
                pixel={p.coverStyle === 'pixel'}
                priority
                sizes="(min-width: 1100px) 960px, 92vw"
                className="translate-y-px rounded-b-none"
              />
            </div>
          </div>
        )}
        {!p.cover && (
          <div className="container-x mt-14">
            {/* Sin capturas públicas: el recorrido de la arquitectura hace de imagen del producto */}
            <figure className="tilt-in window mx-auto max-w-[60rem] rounded-b-none">
              <div className="window-bar" aria-hidden="true">
                <i /><i /><i />
                <span className="ml-2 truncate font-mono text-[0.62rem] text-[#a1a1a6]">{p.title.toLowerCase()} · arquitectura</span>
              </div>
              <ol className="grid gap-3 p-5 sm:grid-cols-2 sm:p-8 lg:grid-flow-col lg:grid-cols-none lg:auto-cols-fr" aria-label="Arquitectura en capas">
                {p.architecture.layers.map((l, i) => (
                  <li key={l.label} className="relative rounded-xl border border-[#2a2a2e] bg-[#151517] p-4">
                    <p className="font-mono text-[0.68rem] text-[#a1a1a6]">{String(i + 1).padStart(2, '0')} · {l.label}</p>
                    <ul className="mt-2 space-y-1.5">
                      {l.nodes.map(n => (
                        <li key={n.name} className="text-[0.9rem] leading-snug text-[#f5f5f7]">
                          {n.name}
                          {n.detail && <span className="block text-[0.75rem] text-[#a1a1a6]">{n.detail}</span>}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </figure>
          </div>
        )}
      </header>

      {/* ───── Datos clave ───── */}
      <div className="border-b border-line bg-surface">
        <dl className="container-x grid grid-cols-2 gap-x-6 gap-y-5 py-7 lg:grid-cols-4">
          {facts.map(f => (
            <div key={f.k}>
              <dt className="text-xs font-medium text-muted">{f.k}</dt>
              <dd className="mt-1 text-[0.95rem] leading-snug text-fg">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ───── Demo ───── */}
      {p.demo && (
        <section id="demo" aria-labelledby="demo-title" className="theme-dark scroll-mt-12 py-20 sm:py-28">
          <div className="container-x">
            <header className="mx-auto max-w-[42rem] text-center">
              <p className="eyebrow !text-emerald">Demo</p>
              <h2 id="demo-title" className="display-m mt-2">{demoTitle[p.demo]}</h2>
              {p.demoNote && <p className="mt-4 leading-relaxed text-fg-2">{p.demoNote}</p>}
            </header>
            <div className="mt-10">
              {p.demo === 'descuke' && <DescukeDemo />}
              {p.demo === 'sgpp' && <SgppDemo />}
              {p.demo === 'pasadena' && <PasadenaDemo />}
              {p.demo === 'simuladores' && <SimuladoresDemo />}
            </div>
          </div>
        </section>
      )}

      {/* ───── Caso ───── */}
      <div className="container-x pb-8 pt-20 sm:pt-28">
        <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <div className="sticky top-24"><Toc items={toc} /></div>
          </aside>

          <div className="max-w-[46rem]">
            <Section id="mi-parte" title="Qué hice yo">
              <div className="card p-6" style={{ borderColor: `color-mix(in oklab, ${look.accent} 30%, var(--color-line))` }}>
                <p className="text-sm text-muted">{p.team}.</p>
                <ul className="mt-4 space-y-3">
                  {p.contributions.map(c => (
                    <li key={c} className="flex gap-3 leading-relaxed text-fg">
                      <Check color={look.accent} />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                <strong className="font-semibold text-fg-2">Cómo comprobarlo:</strong> {p.evidence.text}
              </p>
            </Section>

            <Section id="de-que-va" title="De qué va">
              <div className="prose-body text-[1.075rem] leading-[1.75] text-fg-2">
                <p>{p.summary}</p>
                <p>{p.problem}</p>
              </div>
              {p.goals.length > 0 && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {p.goals.map((g, i) => (
                    <li key={g} className="rounded-2xl bg-ink-2 p-4 text-[0.95rem] leading-relaxed text-fg-2">
                      <span className="mb-1 block font-mono text-xs text-muted">Objetivo {i + 1}</span>
                      {g}
                    </li>
                  ))}
                </ul>
              )}
            </Section>

            <Section id="que-hace" title="Qué hace">
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {p.features.map(f => (
                  <li key={f} className="flex gap-3 leading-relaxed text-fg-2">
                    <Check color="var(--color-muted)" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="como-esta-hecho" title="Cómo está hecho">
              <p className="text-[1.05rem] leading-relaxed text-fg-2">{p.architecture.text}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
                {p.stack.map(s => <li key={s} className="tag">{s}</li>)}
              </ul>
              <div className="mt-6"><ArchDiagram layers={p.architecture.layers} accent={look.accent} /></div>
            </Section>

            {p.decisions.length > 0 && (
              <Section id="decisiones" title="Decisiones que tomé">
                <ol className="space-y-3">
                  {p.decisions.map((d, i) => (
                    <li key={d.title} className="card flex gap-5 p-5 sm:p-6">
                      <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <h3 className="font-semibold tracking-[-0.01em] text-fg">{d.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-fg-2">{d.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Section>
            )}

            {p.timeline && p.timeline.length > 0 && (
              <Section id="cronologia" title="Cómo fue avanzando">
                <ol className="relative space-y-6 border-l border-line pl-6">
                  {p.timeline.map(t => (
                    <li key={t.when + t.what} className="relative">
                      <span aria-hidden="true" className="absolute -left-[1.8rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink" style={{ background: look.accent }} />
                      <p className="text-sm font-medium text-muted">{t.when}</p>
                      <p className="mt-0.5 leading-relaxed text-fg-2">{t.what}</p>
                    </li>
                  ))}
                </ol>
              </Section>
            )}

            {p.retro && p.retro.length > 0 && (
              <Section id="si-lo-hiciera-hoy" title="Si lo hiciera hoy">
                <ul className="space-y-3">
                  {p.retro.map(r => (
                    <li key={r} className="flex gap-3 leading-relaxed text-fg-2">
                      <span aria-hidden="true" className="mt-0.5 text-muted">↺</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            )}

            {p.code && (
              <Section id="codigo" title="Un poco de código">
                <figure className="window">
                  <figcaption className="window-bar">
                    <i /><i /><i />
                    <span className="ml-2 truncate font-mono text-[0.66rem] text-[#a1a1a6]">{p.code.file}</span>
                  </figcaption>
                  <pre className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-relaxed text-[#d1d1d6]" tabIndex={0}>
                    <code>{p.code.source}</code>
                  </pre>
                </figure>
              </Section>
            )}

            {p.notes && p.notes.length > 0 && (
              <Section id="notas" title="Notas">
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {p.notes.map(n => <li key={n}>{n}</li>)}
                </ul>
              </Section>
            )}
          </div>
        </div>
      </div>

      {gallery.length > 0 && (
        <section id="capturas" aria-labelledby="capturas-t" className="container-x reveal scroll-mt-20 pt-16">
          <h2 id="capturas-t" className="display-s">Capturas</h2>
          <div className="mt-6"><Gallery images={gallery} /></div>
        </section>
      )}

      {/* ───── Siguiente ───── */}
      <nav aria-label="Siguiente proyecto" className="container-x pb-24 pt-20">
        <Link
          href={`/proyectos/${next.slug}`}
          className={`group reveal-scale relative block overflow-hidden rounded-[var(--radius-tile)] px-6 py-12 text-center sm:py-16 ${nextLook.dark ? 'theme-dark' : ''}`}
          style={{ background: nextLook.tint }}
        >
          <p className="eyebrow">Siguiente proyecto</p>
          <p className="display-m mt-2 text-fg">{nb(next.title)}</p>
          <p className="mx-auto mt-2 max-w-[32rem] text-fg-2">{nextLook.pitch || next.tagline}</p>
          <span className="chev-link mt-5">Ver el caso</span>
        </Link>
      </nav>
    </article>
  );
}
