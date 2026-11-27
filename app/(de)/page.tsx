import { pageMetadata } from '@/components/metadata';
import Home from '@/components/pages/home';

export const metadata = pageMetadata('de');

export default function Page() {
  return <Home lang="de" />;
}
