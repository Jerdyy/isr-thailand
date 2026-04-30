import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { client } from '@/sanity/client';
import { siteSettingsQuery } from '@/sanity/queries';
import type { SiteSettings } from '@/lib/types';
import { fallbackSiteSettings } from '@/lib/fallback';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ISR (Thailand) — Crafted for the Art of Hospitality',
  description:
    'Curated tableware, bespoke design, and sustainable solutions for the world’s most discerning hotels and restaurants.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let settings: SiteSettings | null = null;
  try {
    settings = await client.fetch<SiteSettings>(siteSettingsQuery);
  } catch {
    settings = null;
  }
  const resolved = settings ?? fallbackSiteSettings;

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans">
        <Header settings={resolved} />
        {children}
        <Footer settings={resolved} />
      </body>
    </html>
  );
}
