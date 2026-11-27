import { pageMetadata } from '@/components/metadata';
import Contact from '@/components/pages/contact';

export const metadata = pageMetadata('de', 'contact');

export default function Page() {
  return <Contact lang="de" />;
}
