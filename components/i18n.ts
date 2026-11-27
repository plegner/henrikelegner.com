export type Lang = 'de' | 'en';

export const languages: { lang: Lang; label: string; short: string }[] = [
  { lang: 'de', label: 'Deutsch', short: 'DE' },
  { lang: 'en', label: 'English', short: 'EN' },
];

/** Prefix a site path with the language. German is the default and has no prefix. */
export function localize(lang: Lang, path: string) {
  if (lang === 'de') return path;
  return path === '/' ? '/en' : `/en${path}`;
}

/** Remove the language prefix from a path, e.g. /en/bio → /bio. */
export function delocalize(path: string): string {
  if (path === '/en') return '/';
  return path.startsWith('/en/') ? path.slice(3) : path;
}

/** All pages, in menu order, with their titles. */
export const pages = {
  bio: { de: 'Biografie', en: 'Biography' },
  cd: { de: 'CD', en: 'CD' },
  calendar: { de: 'Kalender', en: 'Calendar' },
  projects: { de: 'Projekte', en: 'Projects' },
  repertoire: { de: 'Repertoire', en: 'Repertoire' },
  recordings: { de: 'Aufnahmen', en: 'Recordings' },
  gallery: { de: 'Galerie', en: 'Gallery' },
  contact: { de: 'Kontakt', en: 'Contact' },
} satisfies Record<string, Record<Lang, string>>;

export type PageName = keyof typeof pages;
