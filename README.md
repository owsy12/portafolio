# Oswaldo Cobos · Portafolio

Portafolio de **Andrés Oswaldo Cobos Pérez**, estudiante de Ingeniería de Software en la Universidad Veracruzana.

**Sitio:** [oswaldo-cobos.vercel.app](https://oswaldo-cobos.vercel.app) · **English:** [/en](https://oswaldo-cobos.vercel.app/en)

En lugar de solo describir proyectos, el sitio permite probarlos: cuatro de ellos tienen una demo interactiva que funciona en el navegador, sin instalar nada.

## Qué incluye

- **Proyectos como casos de estudio.** Cada página explica el problema, la parte que hice yo, cómo está construido, las decisiones técnicas y cómo comprobarlo.
- **Demos jugables.** Descuke (sistema de reservaciones), los simuladores de examen EXANI-I y USICAMM, SGPP y Pasadena. Todas usan datos ficticios y no se conectan a ningún servicio externo.
- **CV descargables** en español e inglés, en versión de diseño, versión ATS y Word.
- **Versión en inglés** en `/en`.

## Tecnología

- Next.js 16 (App Router) con todas las páginas generadas como HTML estático
- React 19 y TypeScript
- Tailwind CSS 4
- Tipografías alojadas en el propio sitio, sin peticiones a terceros
- Animaciones solo con CSS, que respetan la preferencia de *reducir movimiento*

Lighthouse: 99–100 en rendimiento, accesibilidad, buenas prácticas y SEO, en móvil y escritorio.

## Ejecutarlo en local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

Otros comandos: `npm run build`, `npm run start` y `npm run typecheck`.

La única variable de entorno es opcional: `NEXT_PUBLIC_SITE_URL`, la URL pública que se usa en los metadatos y el sitemap (ver `.env.example`).

## Estructura

```
app/          Páginas (inicio, /proyectos, /proyectos/[slug], /en)
components/   Componentes de interfaz y demos
content/      Datos del sitio y de los proyectos
public/       Imágenes, CV y la demo de Descuke
```

## Seguridad y privacidad

- El sitio es estático: no tiene base de datos, formularios ni claves de API.
- Las demos guardan sus datos solo en la pestaña del navegador y se borran al cerrarla.
- La demo de Descuke reemplaza la conexión a Firebase por una simulación local; no contiene credenciales reales.

## Créditos y licencias

- Efecto de vidrio líquido: [Liquid Glass](https://github.com/bilalgursen/liquid-glass) de Bilal Abdullah Gürşen (MIT). Licencia en `components/liquid-glass/LICENSE`.
- Tipografías con licencia SIL Open Font License 1.1: Geist y Geist Mono (Vercel), Instrument Serif y Titan One.

© 2026 Andrés Oswaldo Cobos Pérez. El código de terceros conserva su propia licencia.
