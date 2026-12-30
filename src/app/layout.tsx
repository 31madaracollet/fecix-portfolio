import type { Metadata, Viewport } from 'next';
import { Inter, Cal_Sans } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const calSans = Cal_Sans({
  subsets: ['latin'],
  variable: '--font-cal',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'Ahmet Akif İşık | FECİX AI Asistanı & Full Stack Developer',
    template: '%s | Ahmet Akif İşık',
  },
  description: 'FECİX AI Asistanı geliştiricisi, Full Stack Developer. Next.js, React, TypeScript, AI/ML, Cloud Native uygulamalar geliştiriyorum.',
  keywords: ['Full Stack Developer', 'Next.js', 'React', 'TypeScript', 'AI', 'Machine Learning', 'Vercel', 'Supabase', 'FECİX', 'Portfolio'],
  authors: [{ name: 'Ahmet Akif İşık', url: 'https://github.com/31madaracollet' }],
  creator: 'Ahmet Akif İşık',
  publisher: 'Ahmet Akif İşık',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://fecix-portfolio.vercel.app',
    siteName: 'Ahmet Akif İşık | Portfolio',
    title: 'Ahmet Akif İşık | FECİX AI Asistanı & Full Stack Developer',
    description: 'FECİX AI Asistanı geliştiricisi, Full Stack Developer. Modern web teknolojileri ile ölçeklenebilir uygulamalar geliştiriyorum.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ahmet Akif İşık Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmet Akif İşık | Portfolio',
    description: 'FECİX AI Asistanı geliştiricisi, Full Stack Developer',
    images: ['/og-image.png'],
    creator: '@31madaracollet',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${calSans.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-dark-950 text-dark-50 antialiased">
        {children}
      </body>
    </html>
  );
}