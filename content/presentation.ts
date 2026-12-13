// Cómo se presenta cada proyecto (color de marca, orden, textos cortos de las tarjetas).
// El contenido verificable vive en projects.ts; aquí solo hay decisiones visuales.

export type Look = {
  /** Fondo del mosaico y del encabezado del proyecto */
  tint: string;
  /** Color de acento del proyecto (texto grande, puntos) */
  accent: string;
  /** El mosaico usa texto claro sobre fondo oscuro */
  dark: boolean;
  /** Frase corta para el mosaico de la portada */
  pitch: string;
  /** Etiqueta de la demo, si tiene */
  demoLabel?: string;
};

export const looks: Record<string, Look> = {
  descuke: {
    tint: 'radial-gradient(120% 90% at 50% 0%, #2a1458 0%, #0d0820 55%, #07050f 100%)',
    accent: '#c48bff',
    dark: true,
    pitch: 'Reservas, mesas, cuentas y comandas para un centro nocturno. Cuatro roles, tiempo real y croquis interactivo.',
    demoLabel: 'Demo con el código real',
  },
  'simuladores-exani-usicamm': {
    tint: 'linear-gradient(180deg, #eaf1f8 0%, #f6f9fc 100%)',
    accent: '#1e4f7a',
    dark: false,
    pitch: 'Dos simuladores de examen en C# y WPF, hechos por encargo en un mes. Los han usado alrededor de 200 aspirantes.',
    demoLabel: 'Recreación jugable',
  },
  sgpp: {
    tint: 'linear-gradient(180deg, #e9edf5 0%, #f7f8fb 100%)',
    accent: '#143a6b',
    dark: false,
    pitch: 'Gestión de prácticas profesionales en Java: capas, DAOs con JDBC y pruebas con JUnit 5.',
    demoLabel: 'Recreación navegable',
  },
  propify: {
    tint: 'linear-gradient(180deg, #efeaff 0%, #f8f6ff 100%)',
    accent: '#5b2fd6',
    dark: false,
    pitch: 'Plataforma inmobiliaria con microservicios. Rediseñé el frontend completo en React.',
  },
  pasadena: {
    tint: 'linear-gradient(180deg, #121212 0%, #0a0a0a 100%)',
    accent: '#1ed760',
    dark: true,
    pitch: 'Streaming musical con microservicios. Construí las 10 vistas del cliente en .NET MAUI.',
    demoLabel: 'Recreación navegable',
  },
  'eminus-notify': {
    tint: 'linear-gradient(180deg, #e6f3fb 0%, #f5fafd 100%)',
    accent: '#14709f',
    dark: false,
    pitch: 'Bot de Telegram en Python que revisa Eminus cada 30 minutos. Lo usamos 22 personas.',
  },
  'api-rest-usuarios': {
    tint: 'linear-gradient(180deg, #f1f1ee 0%, #fafaf8 100%)',
    accent: '#0a7a53',
    dark: false,
    pitch: 'Node.js y Express: pruebas con Jest y Supertest, Swagger y JWT con RS256.',
  },
  'aventura-captura-2d': {
    tint: 'linear-gradient(180deg, #e7f3df 0%, #f5faf1 100%)',
    accent: '#2f6b1f',
    dark: false,
    pitch: 'Un RPG en Godot construido dirigiendo a una IA y verificándolo con pruebas automatizadas.',
  },
  inventarioplus: {
    tint: 'linear-gradient(180deg, #eef1f1 0%, #f8f9f9 100%)',
    accent: '#25545a',
    dark: false,
    pitch: 'Inventarios cliente-servidor con WPF y WCF. Hice las 30 vistas del cliente.',
  },
};

export const fallbackLook: Look = { tint: 'var(--color-ink-2)', accent: 'var(--color-emerald)', dark: false, pitch: '' };
export const lookOf = (slug: string) => looks[slug] ?? fallbackLook;

/** Orden de los mosaicos grandes de la portada */
export const featuredOrder = ['descuke', 'simuladores-exani-usicamm', 'sgpp', 'propify'];
