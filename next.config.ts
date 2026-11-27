import type { NextConfig } from 'next';
import { pages } from './components/i18n';

// The old GitHub Pages site served every page at /<page>.html, and English pages at /<page>-en.
const oldUrls: [string, string][] = [
  ['/index.html', '/'],
  ...Object.keys(pages).map((page): [string, string] => [`/${page}.html`, `/${page}`]),
  ['/bio-en', '/en/bio'],
  ['/bio-en.html', '/en/bio'],
  ['/metrostinato-en', '/en/projects'],
  ['/metrostinato-en.html', '/en/projects'],
];

const nextConfig: NextConfig = {
  experimental: {
    // German and English pages have separate root layouts (for <html lang>), so the 404 page needs its own.
    globalNotFound: true,
  },
  async redirects() {
    return oldUrls.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
