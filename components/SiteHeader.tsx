import Link from 'next/link';
import { primaryCv, site } from '@/content/site';
import { Mark } from './Mark';
import { MobileMenuCloser } from './MobileMenuCloser';

const nav = [
  { href: '/#proyectos', label: 'Proyectos' },
  { href: '/#demos', label: 'Demos' },
  { href: '/#sobre-mi', label: 'Sobre mí' },
  { href: '/#contacto', label: 'Contacto' },
];

export function SiteHeader() {
  return (
    <header className="glass sticky top-0 z-50 border-b border-line/70" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="container-x flex h-13 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-2.5 text-[0.95rem] font-semibold tracking-[-0.02em] text-fg" aria-label={`${site.shortName}, inicio`}>
          <Mark className="h-7 w-7 transition-transform duration-500 ease-[var(--ease-spring)] group-hover:rotate-[-8deg]" />
          <span className="name-brand text-[1.05rem] tracking-normal">{site.shortName}</span>
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-7 text-[0.84rem] text-fg-2">
            {nav.map(n => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/en" lang="en" hrefLang="en" className="transition-colors hover:text-fg" aria-label="English version">
                EN
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <a href={primaryCv.pdf} download className="btn btn-primary btn-sm hidden sm:inline-flex">
            Descargar CV
          </a>

          {/* Menú móvil con <details>: funciona aunque JavaScript no cargue */}
          <details className="group md:hidden" id="mobile-menu">
            <summary className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-fg" aria-label="Menú">
              <span aria-hidden="true" className="relative block h-3 w-4.5">
                <span className="absolute inset-x-0 top-0 h-[1.5px] rounded bg-current transition-transform duration-300 group-open:translate-y-[5.25px] group-open:rotate-45" />
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] rounded bg-current transition-transform duration-300 group-open:-translate-y-[5.25px] group-open:-rotate-45" />
              </span>
            </summary>
            <div className="absolute inset-x-0 top-full h-[calc(100dvh-3.25rem)] overflow-y-auto border-t border-line/70 bg-ink">
              <nav aria-label="Principal móvil" className="container-x py-6">
                <ul className="flex flex-col">
                  {nav.map(n => (
                    <li key={n.href}>
                      <Link href={n.href} className="block py-2.5 text-[1.75rem] font-semibold tracking-[-0.03em] text-fg" data-close-menu>
                        {n.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/en" lang="en" className="block py-2.5 text-[1.75rem] font-semibold tracking-[-0.03em] text-fg" data-close-menu>
                      English
                    </Link>
                  </li>
                </ul>
                <a href={primaryCv.pdf} download className="btn btn-primary mt-8 w-full">
                  Descargar CV (PDF)
                </a>
              </nav>
            </div>
          </details>
        </div>
        <MobileMenuCloser />
      </div>
    </header>
  );
}
