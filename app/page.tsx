import Link from 'next/link';
import { projects } from '@/content/projects';
import { featuredOrder } from '@/content/presentation';
import { cvFiles, cvVariants, primaryCv, site, skills } from '@/content/site';
import { ProductTile } from '@/components/ProductTile';
import { ProjectCard } from '@/components/ProjectCard';
import { PhoneFrame, WindowFrame } from '@/components/Frames';
import { DemoLab } from '@/components/DemoLab';
import { CopyEmail } from '@/components/CopyEmail';
import { Glass } from '@/components/Glass';

const featured = featuredOrder.map(s => projects.find(p => p.slug === s)!).filter(Boolean);
const moreOrder = ['eminus-notify', 'pasadena', 'api-rest-usuarios', 'aventura-captura-2d', 'inventarioplus'];
const more = [...moreOrder.map(s => projects.find(p => p.slug === s)!).filter(Boolean), ...projects.filter(p => !featuredOrder.includes(p.slug) && !moreOrder.includes(p.slug))];
const demoCount = projects.filter(p => p.demo).length;
// Vidrio oscuro con un filo de luz, para que el texto blanco se lea sobre la captura
const chipOptics = { tintColor: '#16161a', borderColor: '#ffffff', borderAlpha: 0.35 };

const proof = [
  { big: 'Trabajo pagado', small: 'Dos simuladores para un centro de formación, usados por unos 200 aspirantes.' },
  { big: `${demoCount} demos`, small: 'Proyectos que se prueban aquí mismo, sin instalar nada.' },
  { big: `${projects.length} proyectos`, small: 'Cada uno explica qué parte hice yo y cómo comprobarlo.' },
  { big: '20–25 h', small: 'Por semana en remoto. Prácticas pagadas, también de tiempo completo.' },
];

export default function Home() {
  const [descuke, simuladores, sgpp, propify] = featured;
  return (
    <>
      {/* ───────────── Portada ───────────── */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--color-emerald-2)_14%,transparent),transparent)]" />
        <div className="container-x pt-14 text-center sm:pt-20">
          <p className="hero-in inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[0.8rem] text-fg-2">
            <span className="live-dot" aria-hidden="true" />
            {site.availability.short}
          </p>
          <h1 id="hero-title" className="display-name hero-in-2 mt-6">
            <span className="sticker" data-text="Oswaldo Cobos">Oswaldo Cobos</span>
          </h1>
          <p className="hero-in-2 mt-3 text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold tracking-[-0.025em] text-fg">
            Desarrollador de software full&#8209;stack
          </p>
          <p className="lead hero-in-2 mx-auto mt-4 max-w-[42rem]">{site.pitch}</p>
          <div className="hero-in-3 mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="#proyectos" data-glass-host="" className="btn btn-primary">
              <Glass material="tinted" />
              Ver proyectos
            </Link>
            <a href={primaryCv.pdf} download data-glass-host="" className="btn btn-ghost">
              <Glass material="clear" tint={0.5} />
              Descargar CV
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2.5v8m0 0L4.5 7M8 10.5 11.5 7M3 13.5h10" /></svg>
            </a>
          </div>
          <p className="hero-in-3 mt-4 text-[0.95rem]">
            <Link href="#demos" className="chev-link">O prueba una demo ahora</Link>
          </p>
        </div>

        {/* Producto estrella en un marco de escritorio y uno de teléfono */}
        {descuke?.cover && (
          <div className="container-x relative mt-14 pb-6 sm:mt-16">
            <div className="relative mx-auto max-w-[62rem]">
              <Link href="/proyectos/descuke" className="relative block">
                <WindowFrame src={descuke.cover} alt="Croquis interactivo de mesas de Descuke" label="descuke · croquis de mesas" sizes="(min-width: 1100px) 992px, 92vw" priority />
                <div className="drift absolute -bottom-6 -right-1 w-[22%] min-w-[6.5rem] max-w-[12rem] sm:-right-6">
                  <PhoneFrame src="/projects/descuke/movil_hostess.webp" alt="Vista móvil de la hostess en Descuke" sizes="200px" />
                </div>
              </Link>
              {/* Vidrio líquido sobre la captura: deforma el croquis que tiene detrás */}
              <Link
                href="/proyectos/descuke#demo"
                data-glass-host=""
                className="glass-chip absolute bottom-[9%] left-3 z-10 rounded-[1.4rem] px-4 py-3 sm:left-8 sm:rounded-[1.75rem] sm:px-6 sm:py-4"
              >
                <Glass material="clear" tint={0.5} blur={1.5} optics={chipOptics} />
                <span className="block text-[0.7rem] font-medium opacity-80 sm:text-xs">Demo con el código real</span>
                <span className="mt-0.5 block text-[0.95rem] font-semibold tracking-[-0.02em] sm:text-[1.15rem]">Probar Descuke ›</span>
              </Link>
            </div>
            <p className="mt-10 text-center text-sm text-muted">Descuke · reservaciones en tiempo real para un centro nocturno</p>
          </div>
        )}
      </section>

      {/* ───────────── Pruebas, no adjetivos ───────────── */}
      <section aria-label="En resumen" className="container-x mt-16">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
          {proof.map(p => (
            <li key={p.big} className="reveal bg-surface p-5 sm:p-7">
              <p className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-semibold tracking-[-0.035em] text-fg">{p.big}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.small}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────────── Proyectos ───────────── */}
      <section id="proyectos" aria-labelledby="proyectos-title" className="scroll-mt-16 pt-28 sm:pt-36">
        <div className="container-x">
          <header className="reveal mx-auto max-w-[46rem] text-center">
            <p className="eyebrow">Proyectos</p>
            <h2 id="proyectos-title" className="display-l mt-2">
              Software real, <span className="accent-serif">explicado</span> sin rodeos.
            </h2>
            <p className="lead mt-4">
              Un trabajo pagado, proyectos propios y proyectos en equipo. En cada uno digo qué hice yo, cómo está hecho y qué cambiaría hoy.
            </p>
          </header>

          <div className="mt-14 grid gap-4 sm:gap-5 lg:grid-cols-2">
            {descuke && <div className="lg:col-span-2"><ProductTile project={descuke} wide /></div>}
            {simuladores && <ProductTile project={simuladores} />}
            {sgpp && <ProductTile project={sgpp} />}
            {propify && <div className="lg:col-span-2"><ProductTile project={propify} wide /></div>}
          </div>

          <div className="mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="display-m">Más proyectos</h3>
              <Link href="/proyectos" className="chev-link">Ver todos con filtros</Link>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {more.map((p, i) => (
                <li key={p.slug} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}><ProjectCard project={p} /></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Demos ───────────── */}
      <section id="demos" aria-labelledby="demos-title" className="theme-dark mt-28 scroll-mt-12 py-24 sm:mt-36 sm:py-32">
        <div className="container-x">
          <header className="reveal mx-auto max-w-[44rem] text-center">
            <p className="eyebrow !text-emerald">Demos</p>
            <h2 id="demos-title" className="display-l mt-2">
              No lo leas. <span className="accent-serif">Pruébalo.</span>
            </h2>
            <p className="lead mt-4">
              Cuatro proyectos funcionan aquí mismo, en tu navegador. Sin cuentas, sin instalar nada y sin depender de GitHub.
            </p>
          </header>
          <div className="mt-12">
            <DemoLab />
          </div>
        </div>
      </section>

      {/* ───────────── Sobre mí ───────────── */}
      <section id="sobre-mi" aria-labelledby="sobre-title" className="container-x scroll-mt-16 pt-28 sm:pt-36">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow">Sobre mí</p>
            <h2 id="sobre-title" className="display-l mt-2">
              Me gusta que el software se sienta <span className="accent-serif">fluido</span> y funcione bien.
            </h2>
          </div>
          <div className="reveal">
            <div className="prose-body text-[1.075rem] leading-[1.75] text-fg-2">
              <p>
                Estudio Ingeniería de Software en la {site.education.school}, en Xalapa. Casi todo lo que sé lo aprendí
                construyendo proyectos y llevándolos hasta el final.
              </p>
              <p>
                Mi primer trabajo pagado fue para un centro de formación en Perote: dos{' '}
                <Link href="/proyectos/simuladores-exani-usicamm" className="link">simuladores de examen</Link> en C# que desarrollé
                solo en un mes, desde levantar los requerimientos con el cliente hasta la entrega. Los han usado alrededor de 200 aspirantes. En los
                proyectos en equipo suelo encargarme de la interfaz, la capa de datos, las pruebas y la documentación, como en{' '}
                <Link href="/proyectos/sgpp" className="link">SGPP</Link>.
              </p>
              <p>
                Por mi cuenta construí <Link href="/proyectos/descuke" className="link">Descuke</Link>, un sistema de reservaciones
                con cuatro roles y datos en tiempo real, y un{' '}
                <Link href="/proyectos/aventura-captura-2d" className="link">juego en Godot</Link> que desarrollé dirigiendo a una IA
                (Claude) y verificando cada etapa con pruebas automatizadas. También hice{' '}
                <Link href="/proyectos/eminus-notify" className="link">Eminus Notify</Link>, un bot de Telegram en Python que
                revisa la plataforma de la universidad cada 30 minutos y que hoy usamos 22 personas.
              </p>
              <p>Ahora estoy aprendiendo Swift para hacer apps de iOS. Fuera del código produzco beats en FL Studio.</p>
            </div>

            <div className="card mt-10 p-6">
              <p className="flex items-center gap-2.5 text-sm text-muted">
                <span className="live-dot" aria-hidden="true" /> Ahora mismo · {site.updated}
              </p>
              <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <dt className="text-sm text-muted">Busco</dt>
                  <dd className="mt-0.5 text-fg">{site.availability.looking.join(', ')}</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Disponibilidad</dt>
                  <dd className="mt-0.5 text-fg">{site.availability.hours} en remoto. Prácticas pagadas también de tiempo completo, en remoto o en Xalapa.</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">Carrera</dt>
                  <dd className="mt-0.5 text-fg">Ingeniería de Software, UV · egreso previsto en dic. 2027</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Habilidades ───────────── */}
      <section id="habilidades" aria-labelledby="skills-title" className="container-x scroll-mt-16 pt-28 sm:pt-36">
        <header className="reveal max-w-[44rem]">
          <p className="eyebrow">Con qué trabajo</p>
          <h2 id="skills-title" className="display-m mt-2">Solo lo que puedo demostrar.</h2>
          <p className="lead mt-3">Cada tecnología aparece junto al proyecto donde la usé.</p>
        </header>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {skills.map(g => (
            <section key={g.group} aria-label={g.group} className="card reveal p-6">
              <h3 className="text-[1.05rem] font-semibold tracking-[-0.015em] text-fg">{g.group}</h3>
              <ul className="mt-4 divide-y divide-line">
                {g.items.map(i => (
                  <li key={i.name} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="text-fg">{i.name}</span>
                    <span className="text-right text-sm text-muted">{i.where}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* ───────────── Contacto ───────────── */}
      <section id="contacto" aria-labelledby="contacto-title" className="container-x scroll-mt-16 pb-28 pt-28 sm:pb-36 sm:pt-36">
        <div className="theme-dark reveal-scale relative overflow-hidden rounded-[var(--radius-tile)] px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_120%,color-mix(in_oklab,var(--color-emerald-2)_30%,transparent),transparent)]" />
          <div className="relative">
            <p className="eyebrow !text-emerald">Contacto</p>
            <h2 id="contacto-title" className="display-l mx-auto mt-2 max-w-[52rem]">
              ¿Tienes una vacante o un <span className="accent-serif">proyecto</span>?
            </h2>
            <p className="lead mx-auto mt-4 max-w-[34rem]">
              Escríbeme y te contesto por correo. También puedes revisar mi código en GitHub o mi perfil en LinkedIn.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Hola Oswaldo')}`} data-glass-host="" className="btn btn-accent">
                <Glass material="tinted" />
                Escribirme
              </a>
              <CopyEmail email={site.email} glass />
            </div>
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.95rem]">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="chev-link">LinkedIn</a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="chev-link">GitHub</a>
            </p>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="display-s">Mi CV</h3>
          <p className="mt-1 text-fg-2">
            Una página. La versión de diseño es para enviar a personas; la ATS, de una columna, para portales de empleo.
          </p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {cvFiles.map(cv => (
              <li key={cv.pdf} className="card reveal flex flex-col p-5 sm:p-6">
                <div lang={cv.lang} className="flex items-start gap-3">
                  <span aria-hidden="true" className="grid h-11 w-9 shrink-0 place-items-center rounded-md border border-line bg-ink-2 font-mono text-[0.62rem] font-semibold uppercase text-muted">
                    {cv.lang}
                  </span>
                  <div>
                    <p className="font-semibold text-fg">{cv.label}</p>
                    <p className="text-sm text-muted">{cv.description}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a href={cv.pdf} download className="btn btn-primary btn-sm flex-1" aria-label={`PDF, ${cv.label}, versión de diseño`}>PDF</a>
                  <a href={cv.ats} download className="btn btn-ghost btn-sm flex-1" aria-label={`PDF ATS, ${cv.label}, una columna para portales de empleo`}>PDF ATS</a>
                  <a href={cv.docx} download className="btn btn-ghost btn-sm flex-1" aria-label={`Word, ${cv.label}, editable`}>Word</a>
                </div>
              </li>
            ))}
          </ul>
          <details className="group card mt-4 p-5 sm:px-6">
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium text-fg">
              Versiones por especialidad
              <span aria-hidden="true" className="text-muted transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <ul className="mt-4 divide-y divide-line">
              {cvVariants.map(v => (
                <li key={v.label} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span className="text-fg-2">{v.label}</span>
                  <span className="flex gap-5 text-sm">
                    <a href={v.es} download className="link">Español (PDF)</a>
                    <a href={v.en} download className="link" lang="en">English (PDF)</a>
                  </span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>
    </>
  );
}
