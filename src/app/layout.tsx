import type { Metadata } from 'next';
import { Sora, Inter } from 'next/font/google';
import './globals.css';

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Élcio Ajuda — Pré-candidato a Deputado Estadual por Roraima',
  description:
    'Site oficial de Élcio Ajuda, pré-candidato a Deputado Estadual por Roraima. Conheça sua trajetória, causas, projetos e ideias para transformar Roraima com presença, diálogo e compromisso.',
  keywords: [
    'Élcio Ajuda',
    'Elcio Ajuda',
    'Deputado Estadual Roraima',
    'pré-candidato Roraima',
    'política Roraima',
  ],
  authors: [{ name: 'Élcio Ajuda' }],
  openGraph: {
    title: 'Élcio Ajuda — Pré-candidato a Deputado Estadual por Roraima',
    description:
      'Conheça a trajetória, causas e projetos de Élcio Ajuda para Roraima.',
    url: 'https://elcioajuda.com.br',
    siteName: 'Élcio Ajuda',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Élcio Ajuda — Pré-candidato a Deputado Estadual por Roraima',
    description:
      'Conheça a trajetória, causas e projetos de Élcio Ajuda para Roraima.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${inter.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col"
        style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
