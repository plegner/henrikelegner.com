import type { Metadata } from 'next';

export const description =
  'Henrike Legner ist Sopranistin in München. Ihre CD mit Pianist Gerold Huber wurde für den Preis der Deutschen Schallplattenkritik nominiert.';

/** Page title, description and social sharing tags. */
export function pageMetadata(title = 'Soprano'): Metadata {
  const fullTitle = `Henrike Legner – ${title}`;
  return {
    title: fullTitle,
    description,
    openGraph: { title: fullTitle, description, images: '/thumbnail1.jpg' },
    twitter: { card: 'summary_large_image' },
  };
}
