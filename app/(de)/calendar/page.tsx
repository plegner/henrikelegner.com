import { pageMetadata } from '@/components/metadata';
import Calendar from '@/components/pages/calendar';

export const metadata = pageMetadata('de', 'calendar');

export default function Page() {
  return <Calendar lang="de" />;
}
