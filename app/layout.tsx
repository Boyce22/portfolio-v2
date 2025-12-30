import './globals.css';
import type { Metadata } from 'next';

import localFont from 'next/font/local';
import { Mona_Sans as FontSans } from 'next/font/google';
import { Header } from '@/shared/header';
import { CursorTracker } from '@/shared/cursor-tracker';

const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans',
});

const fontDisplay = localFont({
  src: './fonts/monument-extended.otf',
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bernardo Alves | Full Stack Developer',
  description:
    'Full Stack Developer specialized in Java/Spring and Node.js, with solid experience in Back-End development and robust system integrations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontSans.className} ${fontDisplay.variable} antialiased`}>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
        <CursorTracker />
        <Header />
        {children}
      </body>
    </html>
  );
}
