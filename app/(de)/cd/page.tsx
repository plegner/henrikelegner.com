import { pageMetadata } from '@/components/metadata';
import Cd from '@/components/pages/cd';

export const metadata = pageMetadata('de', 'cd');

export default function Page() {
  return <Cd lang="de" />;
}
