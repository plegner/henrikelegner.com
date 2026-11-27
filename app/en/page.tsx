import { pageMetadata } from '@/components/metadata';
import Home from '@/components/pages/home';

export const metadata = pageMetadata('en');

export default function Page() {
  return <Home lang="en" />;
}
