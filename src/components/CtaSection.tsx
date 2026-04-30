import Link from 'next/link';
import { renderLuxe } from '@/lib/luxe';
import type { HomepageContent } from '@/lib/types';

export function CtaSection({ hero }: { hero: HomepageContent | null }) {
  return (
    <section className="py-32 lg:py-40 bg-ink text-bg text-center" id="contact">
      <div className="container-luxe">
        <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold-soft mb-8">
          Begin a Conversation
        </p>
        <h3
          className="font-serif font-light leading-[1.15] max-w-[800px] mx-auto mb-10 luxe-italic"
          style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
          dangerouslySetInnerHTML={{
            __html: renderLuxe(
              hero?.ctaHeading || 'Let us shape an *experience* worthy of your guests.'
            ),
          }}
        />
        {hero?.ctaBody && (
          <p className="max-w-[520px] mx-auto mb-12 opacity-75 font-light">
            {hero.ctaBody}
          </p>
        )}
        <div className="flex gap-5 justify-center flex-wrap">
          <Link href="/contact" className="btn-line-dark">
            Request a Quotation
          </Link>
          <Link href="/contact" className="btn-line-dark">
            Download Catalogue
          </Link>
        </div>
      </div>
    </section>
  );
}
