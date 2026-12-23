// Textos y enlaces de la web en los dos idiomas.
export type Lang = 'es' | 'en';

export const links = {
  linkedin: 'https://www.linkedin.com/in/josemacruz/',
  github: 'https://github.com/josemacruz',
  opositandos: 'https://opositandos.es',
  devinFlow: 'https://github.com/josemacruz/devin-flow',
};

const es = {
  title: 'Josema Cruz · Software Engineer',
  description: 'Construyo productos digitales de principio a fin: banca para varios países, una academia online con IA y equipos de agentes.',
  skip: 'Saltar al contenido',
  menu: 'Menú',
  otherLang: 'English',
  hook: 'Me gusta construir cosas que todavía no sé hacer.',
  bio: [
    'Así pasé de las telecomunicaciones a las ciudades conectadas, y de ahí a la banca digital en varios países. Por el camino monté una academia entera: la web, las apps, la IA que prepara los exámenes y un radar que lee los boletines oficiales cada mañana.',
    'Ahora me tienen enganchado los equipos de agentes: qué se les puede delegar, qué no y cómo comprobar lo que hacen.',
  ],
  skills: {
    title: 'Qué aporto',
    items: [
      ['Producto de principio a fin', 'Decido qué merece la pena construir, lo lanzo y sigo ahí cuando la gente lo usa.'],
      ['IA donde suma', 'Sé cuándo hace falta un modelo y cuándo basta una regla. Entre lo que dice la IA y lo que ve el usuario siempre hay una comprobación.'],
      ['Equipos de agentes', 'Reparto el trabajo entre agentes con permisos acotados, pruebas y una persona que aprueba lo importante.'],
      ['Software en el que se confía', 'Banca, pagos y plazos oficiales: sitios donde un dato equivocado tiene consecuencias.'],
    ],
    stack: 'Las herramientas cambian. Hoy trabajo sobre todo con TypeScript, React, React Native, Node.js, Python y PostgreSQL.',
  },
  work: {
    title: 'Experiencia',
    jobs: [
      { when: '2025 — hoy', role: 'Software Engineering Analyst', company: 'Open Digital Services', url: 'https://www.opendigitalservices.com/', text: 'Banca digital en varios países con Openbank, del Grupo Santander. He llevado un producto de préstamos hasta producción y participo en cada nueva versión. También he creado mis propias reglas para trabajar con agentes de IA con agilidad y control.' },
      { when: '2023 — 2025', role: 'Software Engineer', company: 'Knowmad Mood', url: 'https://www.knowmadmood.com/es', text: 'El lanzamiento de un banco digital desde cero: las primeras funcionalidades, la salida a producción y todo lo que viene después.' },
      { when: '2021 — 2023', role: 'Software Engineer', company: 'Secmotic', url: 'https://secmotic.com/', text: 'Una plataforma de ciudades conectadas con la que los ayuntamientos gestionan sus servicios, desde los datos hasta la pantalla.' },
    ],
  },
  projects: {
    title: 'Proyectos',
    opositandos: 'Plataforma de preparación para las oposiciones de Policía Local. La fundé y dirijo su producto y su tecnología: campus web, apps móviles, exámenes a medida con IA y seguimiento automático de las convocatorias oficiales.',
    shot: 'Página de inicio de opositandos.es',
    how: 'Su arquitectura, por dentro',
    devinFlow: 'App de escritorio para dirigir equipos de agentes de Devin. Cada fase se autoriza, cada permiso se enseña entero y el trabajo termina en un informe que se puede revisar.',
  },
  labs: {
    title: 'Blog',
    text: 'Arquitectura, infraestructura e IA: cómo están hechas las cosas que construyo y qué compromisos tienen.',
    all: 'Ver todo',
    empty: 'Todavía no hay nada publicado.',
    code: 'Código en GitHub',
    draft: 'Borrador',
    rss: 'Suscribirse por RSS',
  },
  education: {
    title: 'Formación',
    items: [
      { when: 'En curso', name: 'Máster en Ciberseguridad', where: 'Universitat Oberta de Catalunya (UOC)' },
      { when: '2015 — 2022', name: 'Grado en Ingeniería de Telecomunicaciones', where: 'Universidad de Sevilla' },
    ],
  },
  place: 'Utrera, Sevilla · Trabajo en remoto · Español e inglés',
  paint: 'Cuadro: Claude Monet, «Puente sobre un estanque de nenúfares», 1899.',
};

const en: typeof es = {
  title: 'Josema Cruz · Software Engineer',
  description: 'I build digital products end to end: banking for several countries, an online academy with AI, and teams of agents.',
  skip: 'Skip to content',
  menu: 'Menu',
  otherLang: 'Español',
  hook: 'I like building things I don’t know how to build yet.',
  bio: [
    'That’s how I went from telecommunications to connected cities, and from there to digital banking in several countries. Along the way I built a whole academy: the website, the apps, the AI that prepares the exams and a radar that reads the official gazettes every morning.',
    'These days I’m hooked on teams of agents: what you can hand over to them, what you can’t, and how to check what they do.',
  ],
  skills: {
    title: 'What I bring',
    items: [
      ['Product, end to end', 'I decide what’s worth building, ship it, and stay around once people are using it.'],
      ['AI where it helps', 'I know when a problem needs a model and when a rule is enough. There is always a check between what the AI says and what the user sees.'],
      ['Teams of agents', 'I split work between agents with narrow permissions, tests, and a person who approves what matters.'],
      ['Software people can trust', 'Banking, payments and official deadlines: places where a wrong figure has consequences.'],
    ],
    stack: 'Tools change. Today I mostly work with TypeScript, React, React Native, Node.js, Python and PostgreSQL.',
  },
  work: {
    title: 'Experience',
    jobs: [
      { when: '2025 — now', role: 'Software Engineering Analyst', company: 'Open Digital Services', url: 'https://www.opendigitalservices.com/', text: 'Digital banking in several countries with Openbank, part of Santander Group. I’ve taken a lending product to production and contribute to every new release. I’ve also built my own rules for working with AI agents quickly and under control.' },
      { when: '2023 — 2025', role: 'Software Engineer', company: 'Knowmad Mood', url: 'https://www.knowmadmood.com/es', text: 'Launching a digital bank from scratch: the first features, going live, and everything that comes after.' },
      { when: '2021 — 2023', role: 'Software Engineer', company: 'Secmotic', url: 'https://secmotic.com/', text: 'A connected-cities platform that city councils use to run their services, from the data to the screen.' },
    ],
  },
  projects: {
    title: 'Projects',
    opositandos: 'A learning platform for Local Police entrance exams in Spain. I founded it and lead its product and technology: web campus, mobile apps, custom exams with AI and automatic tracking of official job openings.',
    shot: 'Home page of opositandos.es, in Spanish',
    how: 'Inside its architecture',
    devinFlow: 'A desktop app for directing teams of Devin agents. Every phase is authorised, every permission is shown in full, and the work ends in a report you can review.',
  },
  labs: {
    title: 'Blog',
    text: 'Architecture, infrastructure and AI: how the things I build are made, and the trade-offs behind them.',
    all: 'See all',
    empty: 'Nothing published yet.',
    code: 'Code on GitHub',
    draft: 'Draft',
    rss: 'Subscribe via RSS',
  },
  education: {
    title: 'Education',
    items: [
      { when: 'In progress', name: 'MSc in Cybersecurity', where: 'Universitat Oberta de Catalunya (UOC)' },
      { when: '2015 — 2022', name: 'BEng in Telecommunications Engineering', where: 'University of Seville' },
    ],
  },
  place: 'Utrera, Seville · Working remotely · Spanish and English',
  paint: 'Painting: Claude Monet, “Bridge over a Pond of Water Lilies”, 1899.',
};

export const copy = { es, en };
