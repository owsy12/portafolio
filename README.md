# Portafolio — Oswaldo Cobos

Portafolio personal hecho con **Next.js 16, React 19, TypeScript y Tailwind CSS 4**. Todas las páginas se generan como HTML estático, así que el contenido se ve aunque JavaScript no cargue.

## Requisitos

- Node.js 20 o superior (probado con Node 22)
- npm

## Comandos

```bash
npm install          # instala dependencias
npm run dev          # desarrollo en http://localhost:3000
npm run build        # build de producción
npm run start        # sirve el build de producción
npm run typecheck    # revisa tipos de TypeScript
```

## Variables de entorno

Solo hay una, y es opcional:

| Variable | Para qué sirve |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (metadatos, Open Graph, `sitemap.xml`, `robots.txt`). Si no la defines se usa `https://oswaldo-cobos.vercel.app`. |

Copia `.env.example` a `.env.local` para desarrollo, o agrégala en Vercel → *Settings → Environment Variables*.

## Publicar en Vercel

1. Sube esta carpeta a un repositorio nuevo de GitHub (sin `node_modules` ni `.next`).
2. En vercel.com → *Add New → Project* → importa el repositorio. Vercel detecta Next.js solo; no cambies nada del build.
3. Cuando tengas la URL definitiva, agrégala como `NEXT_PUBLIC_SITE_URL` y vuelve a desplegar.
4. Pon esa URL en tu CV (ver «Actualizar el CV»), en LinkedIn y en tu perfil de GitHub.

## Versión 2 (diciembre de 2026)

Rediseño de la capa visual sobre la misma base de contenido. Lo nuevo:

- **Sistema visual claro** inspirado en las páginas de producto de Apple, con secciones oscuras (`.theme-dark`) para las demos. Los tokens de color tienen los mismos nombres en los dos temas (`app/globals.css`).
- **Portada** con propuesta de valor, producto estrella en marcos de escritorio y teléfono, franja de datos verificables, mosaicos de proyecto y un **laboratorio de demos** (`components/DemoLab.tsx`) para probar los cuatro proyectos sin salir de la portada. Cada demo se descarga solo cuando alguien llega a esa sección.
- **Página de proyecto** con encabezado de producto, datos clave, demo en escenario oscuro, índice lateral que sigue la lectura y carrusel de capturas.
- **Lista de proyectos con filtros** (`components/ProjectFilter.tsx`).
- **Versión en inglés** en `/en` (`content/en.ts`).
- **CV nuevos** (diseño, ATS y Word, en español e inglés, más versiones por especialidad). Los enlaces antiguos de `/cv/Andres_…` redirigen al CV nuevo equivalente (`next.config.ts`).
- Animaciones de entrada ligadas al scroll **solo con CSS**; se desactivan con *reducir movimiento* y nunca bajan la opacidad del texto.
- Colores, orden y frases cortas de cada proyecto en `content/presentation.ts`.
- Next.js 16.4.6 (corrige los avisos de seguridad de 16.4.3).
- **Vidrio líquido** (Liquid Glass, MIT, de github.com/bilalgursen/liquid-glass, copiado en `components/liquid-glass/`) en los botones principales, la tarjeta flotante sobre la captura de Descuke y la lente del selector de demos. Se usa a través de `components/Glass.tsx`, que lo arranca solo después de la primera interacción del visitante, lo omite con «reducir transparencia», «más contraste», ahorro de datos o WebGL por software, y deja el estilo CSS como respaldo. `?glass=force` lo activa en cualquier equipo para probarlo.
- **Nombre con estilo de pegatina** en Titan One (OFL 1.1, `app/fonts/titan-one-latin-400-normal.woff2`, licencia en `app/fonts/TitanOne-OFL.txt`). Clases `.sticker` (portada, contorno blanco con `::before`) y `.name-brand` (barra de navegación) en `app/globals.css`. El icono «OC» (`components/Mark.tsx` y `app/icon.svg`) usa la misma letra convertida a trazos.
- Portadas de tipo logotipo: `coverStyle: 'logo'` en `content/projects.ts` muestra la imagen como tarjeta blanca en vez de marco de ventana (lo usa Eminus Notify).

## Estructura

```
app/                      Rutas (App Router)
  page.tsx                Inicio: portada, proyectos, demos, sobre mí, habilidades, contacto y CV
  en/page.tsx             Resumen en inglés
  proyectos/page.tsx      Lista completa con filtros
  proyectos/[slug]/       Página de cada proyecto (se genera desde content/projects.ts)
  sitemap.ts, robots.ts   SEO
  fonts/                  Tipografías locales (Instrument Serif, Geist, Geist Mono, Titan One)
components/               Componentes reutilizables
  demos/DescukeDemo.tsx   Iframe con la demo de Descuke
  demos/SgppDemo.tsx      Recreación interactiva del SGPP (JavaFX)
  demos/PasadenaDemo.tsx  Recreación de las vistas .NET MAUI de Pasadena
  demos/SimuladoresDemo.tsx  Recreación de los simuladores EXANI-I y USICAMM (WPF), con preguntas de ejemplo
content/
  site.ts                 Tus datos, disponibilidad, CVs y habilidades
  projects.ts             Catálogo de proyectos (la única fuente de verdad)
  images.json             Tamaños de las imágenes (lo llena el script de imágenes)
public/
  cv/                     CVs en PDF y DOCX
  projects/<slug>/        Capturas en .webp
  demos/descuke/          Código real de Descuke con una base de datos simulada
  og.png                  Imagen para compartir en redes
tools/
  cv/                     Generador de los CVs
  images/                 Conversión de capturas a .webp
```

## Agregar un proyecto

1. Guarda las capturas (PNG) y conviértelas:
   ```bash
   pip install pillow
   python3 tools/images/process_images.py '[{"src":"captura.png","slug":"mi-proyecto","name":"inicio"}]'
   ```
   Crea `public/projects/mi-proyecto/inicio.webp` y registra su tamaño en `content/images.json`.
   Para pixel art agrega `"pixel": true`; para capturas de celular, `"maxw": 780`.
2. En `content/projects.ts`, copia un proyecto existente, cambia el `slug` y llena los campos.
   La página `/proyectos/mi-proyecto`, la tarjeta, los filtros y el sitemap se actualizan solos.
3. Si un proyecto no tiene capturas, deja `cover` vacío: la tarjeta muestra un esquema de su arquitectura o un fragmento de código (`code`).

## Actualizar el CV

Los CV de `public/cv/` vienen de «02 - CV optimizados/finales». Si los regeneras con otros nombres, actualiza `cvFiles` y `cvVariants` en `content/site.ts`.

El generador anterior sigue en `tools/cv/` (versiones Junior ES, Junior EN y Backend):

```bash
npm install --no-save docx
node tools/cv/build_cv.js public/cv
cd public/cv && for f in *.docx; do soffice --headless --convert-to pdf "$f"; done
```

Para agregar la URL del portafolio al encabezado del CV, llena `portfolio` al final de `cv_content.js`.
Revisa siempre que cada PDF siga ocupando una sola página.
Si cambias los nombres de archivo, actualiza `cvFiles` en `content/site.ts`.

## La demo de Descuke

`public/demos/descuke/` es el código real de la aplicación con estos cambios:

- `src/js/config/firebase.config.js` ya no se conecta a Firebase: implementa la misma API (Firestore + Auth) en memoria del navegador (`sessionStorage`). No contiene credenciales.
- `src/js/config/demo-seed.js` genera nombres, reservas y cuentas ficticias. `src/js/data/products-catalog.js` es un catálogo inventado (no son los productos ni los precios reales).
- Se quitaron los logos del negocio: los archivos de imagen se borraron y en su lugar aparece el nombre en texto.
- `demo/demo-panel.js` agrega el panel flotante para cambiar de rol y reiniciar los datos. Los QR apuntan a la página de mesa de la demo.

Cuentas de la demo (contraseña `demo1234`): `admin`, `valeria` (RP), `camila` (hostess), `luis` (mesero).

## Accesibilidad y diseño responsivo

- El contenido nunca empieza con `opacity: 0`. Las animaciones solo usan `transform` y se desactivan con *reducir movimiento*.
- El menú móvil usa `<details>`, así que abre y cierra aunque JavaScript falle.
- Respeta las áreas seguras del iPhone (`viewport-fit=cover` y `env(safe-area-inset-*)`).
- Navegación con teclado, enlace para saltar al contenido, textos alternativos en todas las imágenes.
