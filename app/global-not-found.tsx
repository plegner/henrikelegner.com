import type { Metadata } from 'next';
import RootLayout, { rootMetadata } from '@/components/root-layout';

export const metadata: Metadata = { ...rootMetadata, title: 'Henrike Legner – Error' };

export default function GlobalNotFound() {
  return (
    <RootLayout lang="de">
      <main>
        <h1>404 Error</h1>
        <p style={{ textAlign: 'center' }}>
          Diese Seite wurde nicht gefunden…
          <br />
          <span lang="en">This page couldn't be found…</span>
        </p>
      </main>
    </RootLayout>
  );
}
