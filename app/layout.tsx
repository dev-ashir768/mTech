import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ThemeProvider } from '@/contexts/ThemeContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E50914',
};

export const metadata: Metadata = {
  title: 'Ashir Arif - Full Stack Developer',
  description:
    'Professional portfolio of Ashir Arif, Full Stack Developer specializing in PHP, Laravel, React, and modern web technologies.',
  keywords:
    'Full Stack Developer, PHP, Laravel, React, Next.js, JavaScript, Web Development',
  authors: [{ name: 'Ashir Arif' }],
  openGraph: {
    type: 'website',
    url: 'https://ashir.dev',
    title: 'Ashir Arif - Full Stack Developer',
    description:
      'Professional portfolio showcasing my expertise in full-stack development',
    images: [
      {
        url: 'https://ashir.dev/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#E50914" />
      </head>
      <body className="bg-white dark:bg-gray-950 text-gray-950 dark:text-gray-100 antialiased transition-colors">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
