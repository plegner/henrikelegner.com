import type { Metadata } from 'next';
import { type Lang, localize, type PageName, pages } from './i18n';

const descriptions: Record<Lang, string> = {
  de: 'Henrike Legner ist Sopranistin in München. Ihre CD mit Pianist Gerold Huber wurde für den Preis der Deutschen Schallplattenkritik nominiert.',
  en: 'Henrike Legner is a soprano based in Munich. Her CD with pianist Gerold Huber was nominated for the German Record Critics’ Award.',
};

const cdTitle = 'Von der Liebe Zaubermacht';

/** Page title, description, language alternates and social sharing tags. */
export function pageMetadata(lang: Lang, page?: PageName): Metadata {
  const title = !page ? 'Soprano' : page === 'cd' ? cdTitle : pages[page][lang];
  const fullTitle = `Henrike Legner – ${title}`;
  const description = descriptions[lang];
  const path = page ? `/${page}` : '/';
  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: localize(lang, path),
      languages: { de: localize('de', path), en: localize('en', path) },
    },
    openGraph: {
      title: fullTitle,
      description,
      images: '/thumbnail1.jpg',
      locale: lang === 'de' ? 'de_DE' : 'en_GB',
    },
    twitter: { card: 'summary_large_image' },
  };
}
