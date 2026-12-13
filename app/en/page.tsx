import type { Metadata } from 'next';
import Link from 'next/link';
import { en } from '@/content/en';
import { projects } from '@/content/projects';
import { featuredOrder, lookOf } from '@/content/presentation';
import { cvFiles, site } from '@/content/site';
import { CopyEmail } from '@/components/CopyEmail';
import { Glass } from '@/components/Glass';

export const metadata: Metadata = {
  title: `${site.shortName} — ${en.role}`,
  description: en.pitch,
  alternates: { canonical: '/en', languages: { 'es-MX': '/', en: '/en' } },
  openGraph: { locale: 'en_US', title: `${site.shortName} — ${en.role}`, description: en.pitch, url: '/en' },
};

const order = [...featuredOrder, ...projects.map(p => p.slug).filter(s => !featuredOrder.includes(s))];
const enCv = cvFiles.find(c => c.lang === 'en');

export default function English() {
  return (
    <div lang="en">
      <section className="container-x pt-14 text-center sm:pt-20">
        <p className="hero-in inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[0.8rem] text-fg-2">
          <span className="live-dot" aria-hidden="true" />
          {en.availability}
        </p>
        <h1 className="display-name hero-in-2 mt-6"><span className="sticker" data-text="Oswaldo Cobos">Oswaldo Cobos</span></h1>
        <p className="hero-in-2 mt-3 text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold tracking-[-0.025em]">Full&#8209;stack software developer</p>
        <p className="lead hero-in-2 mx-auto mt-4 max-w-[42rem]">{en.pitch}</p>
        <div className="hero-in-3 mt-8 flex flex-wrap justify-center gap-3">
          {enCv && (
            <a href={enCv.pdf} download data-glass-host="" className="btn btn-primary">
              <Glass material="tinted" />
              Download résumé (PDF)
            </a>
          )}
          {enCv && <a href={enCv.ats} download className="btn btn-ghost">ATS version</a>}
          <Link href="/#demos" className="btn btn-ghost">Try the demos</Link>
        </div>
        <p className="mt-4 text-sm text-muted">
          Detailed case studies are in Spanish. <Link href="/" lang="es" className="link">Versión en español</Link>
        </p>
      </section>

      <section aria-labelledby="work" className="container-x pt-24">
        <h2 id="work" className="display-m">Selected work</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {order.map(slug => {
            const t = en.projects[slug];
            const p = projects.find(x => x.slug === slug);
            if (!t || !p) return null;
            const look = lookOf(slug);
            return (
              <li key={slug} className="card reveal group relative flex flex-col p-6">
                <p className="eyebrow"><span style={{ color: look.dark ? 'var(--color-emerald)' : look.accent }}>{t.kind}</span> · {p.year}</p>
                <h3 className="display-s mt-1.5">
                  <Link href={`/proyectos/${slug}`} className="after:absolute after:inset-0 after:content-['']">{t.title.replace(/(\w)-(\w)/g, '$1‑$2')}</Link>
                </h3>
                <p className="mt-2 leading-relaxed text-fg-2">{t.text}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {p.stack.slice(0, 4).map(s => <span key={s} className="tag">{s}</span>)}
                  {p.demo && <span className="tag !border-emerald/30 !bg-emerald-soft !text-emerald">Live demo</span>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="about" className="container-x pt-24">
        <div className="card grid gap-6 p-6 sm:p-8 md:grid-cols-3">
          <h2 id="about" className="display-s">At a glance</h2>
          <dl className="grid gap-4 md:col-span-2 sm:grid-cols-2">
            <div><dt className="text-sm text-muted">Looking for</dt><dd className="mt-0.5">{en.looking}</dd></div>
            <div><dt className="text-sm text-muted">Availability</dt><dd className="mt-0.5">{en.hours}</dd></div>
            <div><dt className="text-sm text-muted">Education</dt><dd className="mt-0.5">{en.education}</dd></div>
            <div><dt className="text-sm text-muted">Location</dt><dd className="mt-0.5">Xalapa, Veracruz, Mexico</dd></div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="contact" className="container-x pb-28 pt-24">
        <div className="theme-dark relative overflow-hidden rounded-[var(--radius-tile)] px-6 py-16 text-center sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_120%,color-mix(in_oklab,var(--color-emerald-2)_30%,transparent),transparent)]" />
          <div className="relative">
            <h2 id="contact" className="display-l">Let&apos;s <span className="accent-serif">talk</span>.</h2>
            <p className="lead mx-auto mt-4 max-w-[32rem]">Have a role or a project in mind? Email me and I&apos;ll get back to you.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${site.email}`} className="btn btn-accent">Email me</a>
              <CopyEmail email={site.email} labels={{ copy: 'Copy email', done: 'Email copied', live: 'Email copied to clipboard' }} />
            </div>
            <p className="mt-6 flex justify-center gap-6">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="chev-link">LinkedIn</a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="chev-link">GitHub</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
