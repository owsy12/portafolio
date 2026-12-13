import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/content/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';

const instrument = localFont({
  src: [
    { path: './fonts/instrument-serif-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-latin-400-italic.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-instrument',
  display: 'swap',
});
const geist = localFont({
  src: './fonts/Geist-Variable.woff2',
  variable: '--font-geist',
  weight: '100 900',
  display: 'swap',
});
/* Titan One (OFL 1.1): solo para el nombre, el logotipo con estilo de pegatina. */
const titan = localFont({
  src: './fonts/titan-one-latin-400-normal.woff2',
  variable: '--font-titan',
  weight: '400',
  display: 'swap',
});
const geistMono = localFont({
  src: './fonts/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'swap',
  preload: false,
});

const description =
  'Estudiante de Ingeniería de Software en la Universidad Veracruzana. Desarrollo aplicaciones web y de escritorio con Java, C#/.NET, JavaScript y React, y cuatro de mis proyectos se pueden probar en el sitio. Disponible para prácticas profesionales o un puesto junior, en remoto o en Xalapa.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.shortName} — ${site.role}`, template: `%s · ${site.shortName}` },
  description,
  applicationName: `${site.shortName} · Portafolio`,
  authors: [{ name: site.name, url: site.github }],
  keywords: ['desarrollador junior', 'full stack', 'Java', 'C#', '.NET', 'React', 'JavaScript', 'Firebase', 'Xalapa', 'remoto', 'México', 'portafolio'],
  alternates: { canonical: '/', languages: { 'es-MX': '/', en: '/en' } },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: '/',
    siteName: `${site.shortName} · Portafolio`,
    title: `${site.shortName} — ${site.role}`,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.shortName} — ${site.role}` }],
  },
  twitter: { card: 'summary_large_image', title: `${site.shortName} — ${site.role}`, description, images: ['/og.png'] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#fbfbfa',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Xalapa', addressRegion: 'Veracruz', addressCountry: 'MX' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: site.education.school },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ['Java', 'C#', '.NET', 'JavaScript', 'React', 'SQL', 'Firebase'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${instrument.variable} ${geist.variable} ${titan.variable} ${geistMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-ink"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
