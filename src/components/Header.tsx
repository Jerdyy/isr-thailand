import Link from 'next/link';
import Image from 'next/image';
import type { SiteSettings } from '@/lib/types';
import { TopBar } from './TopBar';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/collection', label: 'Collection' },
  { href: '/projects', label: 'Projects' },
  { href: '/sustainability', label: 'Sustainability' },
  { href: '/contact', label: 'Contact' },
];

export function Header({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <TopBar settings={settings} />
      <header className="sticky top-0 z-50 border-b border-line backdrop-blur-md bg-bg/90">
        <div className="container-luxe flex flex-col items-center pt-5 pb-4">
          <Link href="/" className="inline-block leading-none">
            <Image
              src="/ISR_logo.PNG"
              alt="ISR Thailand"
              width={240}
              height={80}
              priority
              className="h-20 md:h-20 h-[60px] w-auto"
            />
          </Link>
          <nav className="mt-4 flex flex-wrap justify-center gap-x-10 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.74rem] font-medium uppercase tracking-[0.22em] text-ink py-1 border-b border-transparent hover:border-ink transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
