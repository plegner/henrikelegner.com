import { pageMetadata } from '@/components/metadata';
import Cd from '@/components/pages/cd';

export const metadata = pageMetadata('en', 'cd');

export default function Page() {
  return <Cd lang="en" />;
}
