import { pageMetadata } from '@/components/metadata';
import Bio from '@/components/pages/bio';

export const metadata = pageMetadata('en', 'bio');

export default function Page() {
  return <Bio lang="en" />;
}
