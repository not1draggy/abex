import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { sourceSerif } from './fonts';
import { abex, fact } from '@/content/abex';
import './globals.css';

export const metadata: Metadata = {
  title: fact(abex.identita.obchodneMeno),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sk" className={sourceSerif.variable}>
      <body>{children}</body>
    </html>
  );
}
