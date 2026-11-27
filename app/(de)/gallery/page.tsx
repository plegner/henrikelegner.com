import { pageMetadata } from '@/components/metadata';
import Gallery from '@/components/pages/gallery';

export const metadata = pageMetadata('de', 'gallery');

export default function Page() {
  return <Gallery lang="de" />;
}
