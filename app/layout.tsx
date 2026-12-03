import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SEBENZA Mining AI | Mining Intelligence Assistant',
  description: 'An intelligent assistant for mining knowledge, safety, operations and documents.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}