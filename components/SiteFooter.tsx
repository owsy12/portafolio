import Link from 'next/link';
import { site } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink-2 text-[0.8rem] text-muted" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="container-x grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-fg">{site.name}</p>
          <p className="mt-1">{site.role} · {site.location}</p>
          <p className="mt-1">{site.availability.short}</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="grid grid-cols-2 gap-y-1.5">
            <li><Link href="/#proyectos" className="hover:text-fg">Proyectos</Link></li>
            <li><Link href="/#demos" className="hover:text-fg">Demos</Link></li>
            <li><Link href="/#sobre-mi" className="hover:text-fg">Sobre mí</Link></li>
            <li><Link href="/#contacto" className="hover:text-fg">Contacto</Link></li>
            <li><Link href="/proyectos" className="hover:text-fg">Todos los proyectos</Link></li>
            <li><Link href="/en" lang="en" className="hover:text-fg">English</Link></li>
          </ul>
        </nav>
        <ul className="space-y-1.5 sm:text-right">
          <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">GitHub ↗</a></li>
          <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn ↗</a></li>
          <li><a href={`mailto:${site.email}`} className="hover:text-fg">{site.email}</a></li>
        </ul>
      </div>
      <div className="container-x border-t border-line py-5">
        <p>Hecho con Next.js, React y Tailwind CSS · actualizado en {site.updated}</p>
      </div>
    </footer>
  );
}
