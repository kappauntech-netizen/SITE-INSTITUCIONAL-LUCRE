import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://lucre-performance.nicolifer07.chatgpt.site'),
  title: 'Lucre — Seja bem-vinda à Nova Era',
  description: 'Estratégia, mídia, criatividade e dados em um único sistema de crescimento.',
  icons: { icon: '/favicon.ico' },
  openGraph: {
    title: 'Lucre — Seja bem-vinda à Nova Era',
    description: 'Estratégia, mídia, criatividade e dados em um único sistema de crescimento.',
    siteName: 'Lucre',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Lucre — Seja bem-vinda à Nova Era.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lucre — Seja bem-vinda à Nova Era',
    description: 'Estratégia, mídia, criatividade e dados em um único sistema de crescimento.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
