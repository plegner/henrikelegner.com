import SitePage, { type PageParams, siteMetadata, staticParams } from '@/components/site-page';

// Only the pages listed in components/i18n.ts exist; every other URL is a 404.
export const dynamicParams = false;
export const generateStaticParams = staticParams;
export const generateMetadata = ({ params }: { params: PageParams }) => siteMetadata('de', params);

export default function Page({ params }: { params: PageParams }) {
  return <SitePage lang="de" params={params} />;
}
