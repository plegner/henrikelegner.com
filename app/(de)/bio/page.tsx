import { pageMetadata } from '@/components/metadata';
import Bio from '@/components/pages/bio';

export const metadata = pageMetadata('de', 'bio');

export default function Page() {
  return <Bio lang="de" />;
}
