import { pageMetadata } from '@/components/metadata';
import Recordings from '@/components/pages/recordings';

export const metadata = pageMetadata('de', 'recordings');

export default function Page() {
  return <Recordings lang="de" />;
}
