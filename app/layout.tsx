import type {Metadata} from 'next';
import {BackToTopButton} from '@/components/BackToTopButton';
import {Footer} from '@/components/Footer';
import {Navbar} from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Leadership Style Knowledge Hub — EMTEK Leadership Training',
    template: '%s | Leadership Style Knowledge Hub',
  },
  description:
    'Understand Your Style. Adapt Your Leadership. Empower Your Team. Platform blog edukasi mengenai Six Leadership Styles Daniel Goleman untuk program Leadership Training PT Elang Mahkota Teknologi (EMTEK).',
  openGraph: {
    title: 'Leadership Style Knowledge Hub — EMTEK Leadership Training',
    description:
      'Understand Your Style. Adapt Your Leadership. Empower Your Team. Media pembelajaran mandiri enam gaya kepemimpinan Daniel Goleman bagi manajer dan calon pemimpin.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,500&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 antialiased selection:bg-sky-100 selection:text-sky-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTopButton />
      </body>
    </html>
  );
}
