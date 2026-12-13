// English summary of the portfolio. Facts are translated from projects.ts and site.ts;
// the detailed case studies stay in Spanish.

export const en = {
  role: 'Software Developer',
  headline: 'Full-Stack · Java · C#/.NET · React',
  pitch:
    'I build web and desktop applications with Java, C#/.NET, JavaScript and React. I have already delivered paid software that around 200 people have used, and four of my projects can be tried right on this site.',
  availability: 'Open to work · remote or Xalapa, Mexico',
  hours: '20–25 hours per week remote (UTC−6). Paid internships also full-time, remote or in Xalapa.',
  looking: 'Junior, trainee, paid internships and freelance projects',
  education: 'B.Sc. in Software Engineering, Universidad Veracruzana (expected graduation: December 2027)',
  projects: {
    'simuladores-exani-usicamm': {
      kind: 'Client work · paid',
      title: 'EXANI-I and USICAMM exam simulators',
      text: 'Two desktop apps in C# and WPF (MVVM) built for a training center in Perote, Veracruz, so applicants can practice for the EXANI-I university admission exam and the USICAMM teacher evaluation. I gathered requirements with the client and built and delivered both apps on my own in one month; around 200 applicants have used them.',
    },
    descuke: {
      kind: 'Personal project',
      title: 'Descuke',
      text: 'Reservation, table and tab management prototype for a nightclub: interactive SVG floor plan, four staff roles with centralized access rules, QR-based tabs and real-time updates with Firestore. Built entirely by me in vanilla JavaScript. The demo runs the real code against a simulated database.',
    },
    sgpp: {
      kind: 'University · team of 2',
      title: 'SGPP — Internship Management System',
      text: 'Java desktop app (JavaFX, JDBC, MySQL) with a layered architecture. I wrote 10 DAOs, 13 interfaces and 7 DTOs, custom exceptions, the JUnit 5 test suite for the data layer, the visual theme and the UML documentation (ICONIX).',
    },
    propify: {
      kind: 'University · team',
      title: 'Propify',
      text: 'Real-estate platform with a React frontend and FastAPI microservices. I redesigned the whole frontend on top of a CSS design-token system: navigation, home, property cards, detail page, auth screens and shared components.',
    },
    pasadena: {
      kind: 'University · team',
      title: 'Pasadena',
      text: 'Music streaming platform built as microservices. My part was the client: 10 .NET MAUI views (XAML and C#) and Shell navigation.',
    },
    'eminus-notify': {
      kind: 'Personal project · in use',
      title: 'Eminus Notify',
      text: 'Telegram bot in Python that checks Eminus, Universidad Veracruzana’s learning platform, every 30 minutes and notifies its users. It signs in automatically with the token Eminus issues, stores the token and password encrypted, and runs as a systemd service. 22 people use it, including me.',
    },
    'api-rest-usuarios': {
      kind: 'University',
      title: 'Users REST API',
      text: 'Node.js, Express and Sequelize API. I added unit and integration tests with Jest and Supertest, Swagger documentation and JWT authentication signed with RSA keys (RS256).',
    },
    'aventura-captura-2d': {
      kind: 'AI-assisted development',
      title: 'Aventura Captura 2D',
      text: 'Pixel-art RPG in Godot 4 built by directing Claude (Anthropic) stage by stage: I wrote the specs and prompts and verified each stage; the project ships with automated test suites that pass.',
    },
    inventarioplus: {
      kind: 'University · team',
      title: 'InventarioPlus',
      text: 'Client-server inventory system (WPF, WCF, Entity Framework). I built all 30 client views in XAML and helped with the technical documentation.',
    },
  } as Record<string, { kind: string; title: string; text: string }>,
};
