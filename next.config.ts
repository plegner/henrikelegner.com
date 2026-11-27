import type { NextConfig } from 'next';

// The old GitHub Pages site also served every page at /<page>.html.
const pages = [
  'index',
  'bio',
  'bio-en',
  'calendar',
  'cd',
  'contact',
  'gallery',
  'metrostinato-en',
  'projects',
  'recordings',
  'repertoire',
];

const nextConfig: NextConfig = {
  async redirects() {
    return pages.map((page) => ({
      source: `/${page}.html`,
      destination: page === 'index' ? '/' : `/${page}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
