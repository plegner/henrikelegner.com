import { pageMetadata } from '@/components/metadata';
import Repertoire from '@/components/pages/repertoire';

export const metadata = pageMetadata('en', 'repertoire');

export default function Page() {
  return <Repertoire lang="en" />;
}
