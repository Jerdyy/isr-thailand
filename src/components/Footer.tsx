import Link from 'next/link';
import Image from 'next/image';
import type { SiteSettings } from '@/lib/types';

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-bg-warm pt-20 pb-8">
      <div className="container-luxe">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 pb-16 border-b border-line">
          <div>
            <Link href="/" className="inline-block leading-none mb-6">
              <Image
                src="/ISR_logo.PNG"
                alt="ISR Thailand"
                width={192}
                height={64}
                className="h-16 w-auto"
              />
            </Link>
            <p className="text-[0.85rem] text-ink-soft leading-loose font-light max-w-[320px]">
              ISR (Thailand) Company Limited
              <br />
              Hotel &amp; Restaurant Supplies, established to elevate the
              hospitality experience.
            </p>
          </div>
          <div>
            <h6 className="text-[0.7rem] tracking-[0.3em] uppercase mb-6 font-medium">
              Visit
            </h6>
            <p className="text-[0.85rem] text-ink-soft leading-loose font-light whitespace-pre-line">
              {settings.address}
            </p>
          </div>
          <div>
            <h6 className="text-[0.7rem] tracking-[0.3em] uppercase mb-6 font-medium">
              Contact
            </h6>
            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="block text-[0.85rem] text-ink-soft leading-loose font-light no-underline hover:text-ink"
              >
                {settings.email}
              </a>
            )}
            {settings.phones?.map((p) => (
              <a
                key={p}
                href={`tel:${p.replace(/\s+/g, '')}`}
                className="block text-[0.85rem] text-ink-soft leading-loose font-light no-underline hover:text-ink"
              >
                {p}
              </a>
            ))}
            {settings.lineUrl && (
              <a
                href={settings.lineUrl}
                className="block text-[0.85rem] text-ink-soft leading-loose font-light no-underline hover:text-ink"
              >
                LINE Official
              </a>
            )}
          </div>
          <div>
            <h6 className="text-[0.7rem] tracking-[0.3em] uppercase mb-6 font-medium">
              Navigate
            </h6>
            {[
              { href: '/about', label: 'About' },
              { href: '/solutions', label: 'Solutions' },
              { href: '/collection', label: 'Collection' },
              { href: '/projects', label: 'Projects' },
              { href: '/sustainability', label: 'Sustainability' },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block text-[0.85rem] text-ink-soft leading-loose font-light no-underline hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex justify-between flex-wrap gap-4 pt-8 text-[0.72rem] text-ink-soft tracking-wide">
          <span>
            © {new Date().getFullYear()} ISR (Thailand) Co., Ltd. All rights
            reserved.
          </span>
          <span>Crafted in Bangkok</span>
        </div>
      </div>
    </footer>
  );
}
