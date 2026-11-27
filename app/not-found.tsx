import { pageMetadata } from './metadata';

export const metadata = pageMetadata('Error');

export default function NotFound() {
  return (
    <main>
      <h1>404 Error</h1>
      <p style={{ textAlign: 'center' }}>This page couldn't be found…</p>
    </main>
  );
}
