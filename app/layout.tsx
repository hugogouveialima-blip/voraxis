import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VORAXIS',
  description: 'MVP de fichas de RPG com Next.js + Supabase'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
