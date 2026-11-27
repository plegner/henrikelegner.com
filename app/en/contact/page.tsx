import { pageMetadata } from '@/components/metadata';
import Contact from '@/components/pages/contact';

export const metadata = pageMetadata('en', 'contact');

export default function Page() {
  return <Contact lang="en" />;
}
