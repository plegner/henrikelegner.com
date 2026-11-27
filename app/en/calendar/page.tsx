import { pageMetadata } from '@/components/metadata';
import Calendar from '@/components/pages/calendar';

export const metadata = pageMetadata('en', 'calendar');

export default function Page() {
  return <Calendar lang="en" />;
}
