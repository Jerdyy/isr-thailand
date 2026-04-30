import Link from 'next/link';
import { renderLuxe } from '@/lib/luxe';
import type { HomepageContent } from '@/lib/types';

export function Sustainability({ hero }: { hero: HomepageContent | null }) {
  const imageUrl =
    hero?.sustainabilityImage?.url ||
    'https://images.unsplash.com/photo-1530541930197-ff16ac917b0e?auto=format&fit=crop&w=1200&q=80';

  return (
    <section
      className="grid grid-cols-1 lg:grid-cols-2 items-stretch"
      id="sustainability"
    >
      <div
        className="min-h-[600px] bg-cover bg-center"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      />
      <div className="px-6 lg:px-20 py-24 lg:py-0 flex flex-col justify-center">
        <div className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-6">
          Sustainability
        </div>
        <h3
          className="font-serif font-light leading-[1.15] mb-8 luxe-italic"
          style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
          dangerouslySetInnerHTML={{
            __html: renderLuxe(
              hero?.sustainabilityHeading ||
                'Hospitality with a *lighter footprint*'
            ),
          }}
        />
        <p className="text-ink-soft text-[0.95rem] leading-[1.85] max-w-[480px] mb-6">
          From bamboo-based materials to recycled crystal, we work with houses
          that share our commitment to enduring beauty and environmental
          responsibility.
        </p>
        <p className="text-ink-soft text-[0.95rem] leading-[1.85] max-w-[480px] mb-6">
          Our partners — including EKOBO and Stölzle Lausitz — pioneer materials
          and processes that reduce waste without compromising on the artistry
          guests have come to expect.
        </p>
        <div className="mt-2">
          <Link href="/sustainability" className="btn-line">
            Read Our Approach
          </Link>
        </div>
      </div>
    </section>
  );
}
