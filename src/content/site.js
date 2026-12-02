/** Dati generali del sito: chi, come contattarlo, quali sezioni esistono. */

export const SITE = {
  name: 'OMAR',
  fullName: 'Omar Bayadi',
  role: 'Full Stack Developer',
  email: 'omar.bayadi.lavoro@gmail.com',
  /** Il monogramma: nero su trasparente, il sito lo usa come maschera e lo colora col testo. */
  logo: { src: '/images/omar-bayadi-logo.webp', size: [268, 160] },
  /** Dominio pubblico, senza barra finale. Si cambia con NEXT_PUBLIC_SITE_URL senza toccare il codice. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://omarbayadi.com').replace(/\/$/, ''),
  lang: 'it',
  locale: 'it_IT',
}

/** Dove lavoro: finisce nell'indirizzo dei dati strutturati e nelle descrizioni. */
export const PLACE = {
  city: 'Reggio Emilia',
  nearby: 'Modena',
  region: 'Emilia-Romagna',
  /** ISO 3166, la forma che vuole schema.org */
  country: 'IT',
}

/** Profili pubblici: dicono ai motori (e alle AI) che queste pagine sono della stessa persona. */
export const PROFILES = [
  { label: 'GitHub', href: 'https://github.com/Omarone529' },
  { label: 'GitLab', href: 'https://gitlab.com/Omar_Bayadi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/omar-bayadi-287453238' },
  { label: 'Instagram', href: 'https://www.instagram.com/omar_bayadi/' },
]

/** Le competenze come le stampa il comando `skills` del terminale: frasi intere, una per riga. */
export const SKILL_AREAS = [
  'Architetture e sistemi operativi, Linux compreso',
  'Networking',
  'Sicurezza informatica',
  'Sviluppo di applicazioni con Java',
  'Sviluppo di applicazioni con Visual Studio e C#',
  'Sviluppo di applicazioni con Python',
  'Sviluppo web con JavaScript e TypeScript',
  'Sviluppo di interfacce con React, Next.js e Angular',
  'Animazioni e grafica 3D sul web con Three.js',
  'Sviluppo web con strumenti open source',
  'Sviluppo web in ambiente C# .NET e Django',
  'Sviluppo di API con FastAPI',
  'Programmazione di applicazioni mobile Android e multipiattaforma con Flutter',
  'Sviluppo di applicazioni desktop con Electron',
  'Sistemi di basi di dati, con PostgreSQL',
  'Tecnologie di accesso ai dati',
  'Metodologie di sviluppo software: da Agile a DevOps',
  'Servizi cloud, virtualizzazione e system integration',
  'Containerizzazione con Docker',
]

/** Competenze dichiarate nei dati strutturati (knowsAbout): parole chiave brevi, come le cerca chi legge. */
export const SKILLS = [
  'Sviluppo web',
  'Sviluppo full stack',
  'Animazioni web',
  'Sicurezza informatica',
  'Networking',
  'DevOps',
  'JavaScript',
  'TypeScript',
  'React',
  'Angular',
  'Next.js',
  'Three.js',
  'Java',
  'C#',
  '.NET',
  'Python',
  'FastAPI',
  'Django',
  'PostgreSQL',
  'Electron',
  'Flutter',
  'Android',
  'Docker',
  'Linux',
]

/** Gli id delle sezioni: unica fonte per ancore e link interni. */
export const SECTION = {
  top: 'top',
  about: 'about',
  work: 'work',
  contact: 'contact',
}

/** Costruisce il link interno verso una sezione. */
export const anchor = (id) => `#${id}`

export const NAV = [
  { label: 'Home', href: anchor(SECTION.top) },
  { label: 'About', href: anchor(SECTION.about) },
  { label: 'Progetti', href: anchor(SECTION.work) },
  { label: 'Contatti', href: anchor(SECTION.contact) },
]

/** Il nome di una sezione nel menu: lo stesso che apre la sezione, nella sua intestazione. */
export const navLabel = (id) => NAV.find((item) => item.href === anchor(id)).label
