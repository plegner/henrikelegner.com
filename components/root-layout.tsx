import type { Metadata, Viewport } from 'next';
import { Analytics } from "@vercel/analytics/next"
import Header from './header';
import type { Lang } from './i18n';
import '../app/styles.scss';

export const rootMetadata: Metadata = {
  metadataBase: new URL('https://henrikelegner.com'),
  verification: { google: 'LfZbwC0JLj1_MQKhdEnLB2dAkIz8BYNT10fPp8en43Y' },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64' },
      { url: '/favicon-192.png', sizes: '192x192' },
    ],
    apple: '/favicon-192.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  userScalable: false,
  themeColor: '#e3e7f5',
};

/** The <html> shell shared by the German and English root layouts. */
export default function RootLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        <meta httpEquiv="cleartype" content="on" />
        <meta property="og:type" content="music:creator" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Analytics/>
        <Header lang={lang} />
        {children}
      </body>
    </html>
  );
}
