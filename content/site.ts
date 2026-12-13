// Datos personales y de contacto. Edita este archivo para actualizar el sitio.
// El teléfono NO se publica en el sitio (está solo en el CV).

export const site = {
  name: 'Andrés Oswaldo Cobos Pérez',
  shortName: 'Oswaldo Cobos',
  role: 'Desarrollador de Software',
  headline: 'Full-Stack · Java · C#/.NET · React',
  location: 'Xalapa, Veracruz, México',
  // Cambia esta URL cuando publiques en Vercel (se usa en metadatos, sitemap y Open Graph)
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://oswaldo-cobos.vercel.app',
  email: 'oswaldocobos5@gmail.com',
  github: 'https://github.com/owsy12',
  linkedin: 'https://linkedin.com/in/oswaldo-cobos-8a693a195',
  // Fecha de la última revisión del contenido (se muestra en «Ahora mismo» y en el pie)
  updated: 'diciembre de 2026',
  availability: {
    short: 'Disponible · remoto o en Xalapa',
    hours: '20–25 horas por semana',
    mode: 'Remoto desde México (UTC−6)',
    looking: ['Junior', 'Trainee', 'Prácticas profesionales remuneradas', 'Proyectos freelance'],
  },
  // Propuesta de valor: lo primero que lee un reclutador
  pitch:
    'Hago aplicaciones web y de escritorio con Java, C#/.NET, JavaScript y React. Ya entregué software pagado que han usado unas 200 personas, y cuatro de mis proyectos se pueden probar aquí mismo.',
  education: {
    degree: 'Licenciatura en Ingeniería de Software',
    school: 'Universidad Veracruzana',
    graduation: 'Egreso previsto: diciembre de 2027',
  },
} as const;

// CV generados en «02 - CV optimizados/finales». Diseño = con barra lateral, para personas;
// ATS = una columna, para portales de empleo. Cada PDF tiene su DOCX editable.
export type CvFile = { label: string; description: string; lang: 'es' | 'en'; pdf: string; ats: string; docx: string };

const cv = (name: string) => ({ pdf: `/cv/${name}.pdf`, ats: `/cv/${name}_ATS.pdf`, docx: `/cv/${name}.docx` });

export const cvFiles: CvFile[] = [
  { label: 'CV en español', description: 'Desarrollador Full Stack', lang: 'es', ...cv('Oswaldo_Cobos_CV_FullStack_ES') },
  { label: 'Résumé in English', description: 'Full Stack Developer', lang: 'en', ...cv('Oswaldo_Cobos_Resume_FullStack_EN') },
];

export const primaryCv = cvFiles[0];

// Versiones enfocadas en un tipo de vacante
export const cvVariants: { label: string; es: string; en: string }[] = [
  { label: 'Frontend', es: '/cv/Oswaldo_Cobos_CV_Frontend_ES.pdf', en: '/cv/Oswaldo_Cobos_Resume_Frontend_EN.pdf' },
  { label: 'Backend (Java · Node.js)', es: '/cv/Oswaldo_Cobos_CV_Backend_ES.pdf', en: '/cv/Oswaldo_Cobos_Resume_Backend_EN.pdf' },
  { label: '.NET / C#', es: '/cv/Oswaldo_Cobos_CV_DotNet_ES.pdf', en: '/cv/Oswaldo_Cobos_Resume_DotNet_EN.pdf' },
  { label: 'Prácticas y freelance', es: '/cv/Oswaldo_Cobos_CV_Practicas-Freelance_ES.pdf', en: '/cv/Oswaldo_Cobos_Resume_Practicas-Freelance_EN.pdf' },
];

// Habilidades agrupadas por la evidencia que existe en los proyectos
export const skills: { group: string; items: { name: string; where: string }[] }[] = [
  {
    group: 'Lenguajes',
    items: [
      { name: 'Java', where: 'SGPP' },
      { name: 'C#', where: 'Simuladores, InventarioPlus, Pasadena' },
      { name: 'JavaScript', where: 'Descuke, Propify, API REST' },
      { name: 'Python', where: 'Eminus Notify' },
      { name: 'SQL', where: 'SGPP, Eminus Notify' },
      { name: 'HTML y CSS', where: 'Descuke, Propify' },
    ],
  },
  {
    group: 'Interfaces',
    items: [
      { name: 'React', where: 'Propify' },
      { name: 'JavaFX (FXML/CSS)', where: 'SGPP' },
      { name: 'WPF (MVVM) y .NET MAUI (XAML)', where: 'Simuladores, InventarioPlus, Pasadena' },
      { name: 'SVG interactivo', where: 'Descuke' },
    ],
  },
  {
    group: 'Datos y servicios',
    items: [
      { name: 'JDBC + MySQL', where: 'SGPP' },
      { name: 'Firebase (Firestore, Auth, Hosting)', where: 'Descuke' },
      { name: 'Node.js / Express', where: 'API REST' },
      { name: 'APIs REST y JWT', where: 'API REST, Propify' },
      { name: 'SQLite y cifrado de credenciales', where: 'Eminus Notify' },
      { name: 'Playwright (automatización)', where: 'Eminus Notify' },
      { name: 'Linux y systemd (servicio)', where: 'Eminus Notify' },
    ],
  },
  {
    group: 'Calidad y forma de trabajo',
    items: [
      { name: 'JUnit 5', where: 'SGPP' },
      { name: 'Jest + Supertest', where: 'API REST' },
      { name: 'Git / GitHub en equipo', where: 'Todos' },
      { name: 'UML / ICONIX', where: 'SGPP' },
      { name: 'Desarrollo con IA (Claude)', where: 'Aventura Captura 2D, Eminus Notify' },
      { name: 'Docker Compose (levantar entornos)', where: 'Pasadena, Propify' },
    ],
  },
];
