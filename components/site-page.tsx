import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { type Lang, type PageName, pages } from './i18n';
import { pageMetadata } from './metadata';
import Bio from './pages/bio';
import Calendar from './pages/calendar';
import Cd from './pages/cd';
import Contact from './pages/contact';
import Gallery from './pages/gallery';
import Home from './pages/home';
import Projects from './pages/projects';
import Recordings from './pages/recordings';
import Repertoire from './pages/repertoire';

const components: Record<PageName, React.ComponentType<{ lang: Lang }>> = {
  bio: Bio,
  cd: Cd,
  calendar: Calendar,
  projects: Projects,
  repertoire: Repertoire,
  recordings: Recordings,
  gallery: Gallery,
  contact: Contact,
};

/** Route params for a catch-all [[...page]] route: the home page plus every page in i18n.ts. */
export type PageParams = Promise<{ page?: string[] }>;

export function staticParams() {
  return [{ page: [] }, ...Object.keys(pages).map((page) => ({ page: [page] }))];
}

function getPageName(page?: string[]): PageName | undefined {
  if (!page?.length) return undefined;
  if (page.length > 1 || !(page[0] in pages)) notFound();
  return page[0] as PageName;
}

export async function siteMetadata(lang: Lang, params: PageParams): Promise<Metadata> {
  return pageMetadata(lang, getPageName((await params).page));
}

export default async function SitePage({ lang, params }: { lang: Lang; params: PageParams }) {
  const name = getPageName((await params).page);
  const Component = name ? components[name] : Home;
  return <Component lang={lang} />;
}
