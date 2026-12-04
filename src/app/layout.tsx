import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono, Pacifico } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Merfy — Interactive Business Simulation & Operations Judgment Platform',
  description:
    'Merfy is an interactive business-operations platform where learners manage living companies, balance capital and capacity trade-offs, and earn verified executive audits.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${pacifico.variable} ${jetbrains.variable}`}>
      <body className="bg-merfy-bg text-merfy-navy font-sans antialiased min-h-screen flex flex-col selection:bg-merfy-orange selection:text-white">
        {children}
      </body>
    </html>
  );
}
