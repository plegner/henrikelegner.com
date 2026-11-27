import { pageMetadata } from '@/components/metadata';
import Projects from '@/components/pages/projects';

export const metadata = pageMetadata('en', 'projects');

export default function Page() {
  return <Projects lang="en" />;
}
