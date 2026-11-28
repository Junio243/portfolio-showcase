import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Alexandre Júnio Canuto Lopes | Portfólio de Projetos',
  description: 'Desenvolvedor Full Stack especializado em Next.js, Supabase, TypeScript e IA. Projetos em produção: SignFlow, DocVault, Escrita IA, Neural Link Observer e mais.',
  keywords: ['Next.js', 'Supabase', 'TypeScript', 'React', 'Full Stack', 'IA', 'Portfólio', 'Desenvolvedor', 'Brasília'],
  authors: [{ name: 'Alexandre Júnio Canuto Lopes' }],
  creator: 'Alexandre Júnio Canuto Lopes',
  publisher: 'Alexandre Júnio Canuto Lopes',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://junio243.github.io/portfolio-showcase/',
    siteName: 'Portfólio Alexandre Júnio',
    title: 'Alexandre Júnio Canuto Lopes | Portfólio de Projetos',
    description: 'Desenvolvedor Full Stack especializado em Next.js, Supabase, TypeScript e IA. 6 projetos em produção.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Portfólio Alexandre Júnio - Projetos em Produção',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alexandre Júnio Canuto Lopes | Portfólio',
    description: '6 projetos em produção com Next.js, Supabase e IA',
    images: ['/og-image.png'],
  },
  verification: {
    github: 'Junio243',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-dark-950 dark:to-dark-900">
        {children}
      </body>
    </html>
  );
}