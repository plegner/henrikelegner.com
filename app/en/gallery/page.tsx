import { pageMetadata } from '@/components/metadata';
import Gallery from '@/components/pages/gallery';

export const metadata = pageMetadata('en', 'gallery');

export default function Page() {
  return <Gallery lang="en" />;
}
