import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Career Progression Simulator | Interactive Business Simulation Platform',
  description:
    'A high-fidelity business simulation platform where management and commerce students develop and demonstrate practical business leadership skills.',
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
    <html lang="en">
      <body className="bg-background text-text-primary antialiased min-h-screen flex flex-col overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
