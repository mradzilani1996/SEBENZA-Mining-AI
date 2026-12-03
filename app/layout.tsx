import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SEBENZA | Mining Intelligence',
  description: 'A mining intelligence workspace for technical knowledge, operations and practical insight.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
