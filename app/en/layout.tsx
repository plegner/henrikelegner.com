import RootLayout, { rootMetadata, viewport } from '@/components/root-layout';

export const metadata = rootMetadata;
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="en">{children}</RootLayout>;
}
