import Link from 'next/link';
import type { Metadata } from 'next';
import { client } from '@/sanity/client';
import { aboutPageQuery } from '@/sanity/queries';
import { renderLuxe } from '@/lib/luxe';
import type { AboutContent } from '@/lib/types';
import { fallbackAbout } from '@/lib/fallback';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About — ISR (Thailand)',
  description:
    'Founded in 2003, ISR Thailand is a design-led hospitality solution provider, partnering with the world\'s most respected maisons to outfit Thailand\'s premier hotels and restaurants.',
};

async function getAbout(): Promise<AboutContent> {
  try {
    const data = await client.fetch<AboutContent | null>(aboutPageQuery);
    return data ?? fallbackAbout;
  } catch {
    return fallbackAbout;
  }
}

export default async function AboutPage() {
  const a = await getAbout();
  const story = a.storyHeading ?? fallbackAbout.storyHeading!;
  const showroom = a.showroomHeading ?? fallbackAbout.showroomHeading!;
  const moments = a.momentsHeading ?? fallbackAbout.momentsHeading!;
  const cta = a.ctaHeading ?? fallbackAbout.ctaHeading!;

  const showroomGallery =
    a.showroomGallery?.length ? a.showroomGallery : fallbackAbout.showroomGallery!;
  const momentsGallery =
    a.momentsGallery?.length ? a.momentsGallery : fallbackAbout.momentsGallery!;
  const stats = a.stats?.length ? a.stats : fallbackAbout.stats!;

  return (
    <main className="bg-bg">
      {/* ============================
          1 · Page Header
          ============================ */}
      <section className="pt-28 pb-20 text-center">
        <div className="container-luxe">
          <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-6">
            {a.eyebrow}
          </p>
          <h1
            className="font-serif font-light leading-[1.05] max-w-[1100px] mx-auto luxe-italic"
            style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.8rem)' }}
            dangerouslySetInnerHTML={{ __html: renderLuxe(a.headline) }}
          />
          <div className="w-10 h-px bg-gold mx-auto my-10" />
          {a.introBody && (
            <p className="max-w-[640px] mx-auto text-ink-soft font-light text-[1rem] leading-[1.85]">
              {a.introBody}
            </p>
          )}
        </div>
      </section>

      {/* ============================
          2 · Hero / Intro Image
          ============================ */}
      {a.introImage?.url && (
        <section className="pb-24">
          <div className="container-luxe">
            <img
              src={a.introImage.url}
              alt="ISR Thailand"
              className="w-full h-[60vh] min-h-[460px] object-cover"
            />
          </div>
        </section>
      )}

      {/* ============================
          3 · Story (Founded to elevate)
          ============================ */}
      <section className="pb-32">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
          <div className="lg:sticky lg:top-32">
            <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-6">
              Our Story
            </p>
            <h2
              className="font-serif font-light leading-[1.1] luxe-italic"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
              dangerouslySetInnerHTML={{ __html: renderLuxe(story) }}
            />
          </div>
          <div className="space-y-6 text-ink-soft text-[0.98rem] leading-[1.9] font-light">
            <p>
              ISR (Thailand) was established in 2003 to bring the precision and
              poetry of European hospitality to Thailand — sourcing tableware,
              glassware, and silver service from the houses that have defined
              their craft for centuries.
            </p>
            <p>
              We represent <em className="italic">Hepp</em>,{' '}
              <em className="italic">Rosenthal</em>,{' '}
              <em className="italic">WMF</em>,{' '}
              <em className="italic">Stölzle Lausitz</em>,{' '}
              <em className="italic">Churchill</em>,{' '}
              <em className="italic">Narumi</em>,{' '}
              <em className="italic">Frilich</em>, and a careful selection of
              other maisons — each chosen for the way they elevate the ritual
              of dining.
            </p>
            <p>
              Beyond curation, ISR offers consultancy, bespoke design, and
              after-sales partnership. Our clients are Thailand&rsquo;s
              established five-star hotels, boutique resorts, fine-dining
              establishments, and the new properties shaping the next chapter
              of Thai hospitality.
            </p>
            <p>
              For projects requiring something beyond our extensive range, our
              tailor-made service designs pieces in dialogue with each
              client&rsquo;s brand — material, silhouette, and signature
              finish, considered down to the last detail.
            </p>
          </div>
        </div>
      </section>

      {/* ============================
          4 · Stats Strip
          ============================ */}
      <section className="py-20 border-t border-b border-line">
        <div className="container-luxe grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div
                className="font-serif font-light text-gold leading-[1]"
                style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)' }}
              >
                {s.value}
              </div>
              <div className="text-[0.7rem] tracking-[0.3em] uppercase text-ink-soft mt-3">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================
          5 · The Bangkok Showroom
          ============================ */}
      <section className="py-28 lg:py-36">
        <div className="container-luxe">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 mb-16 items-end">
            <div>
              <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-6">
                Visit Us
              </p>
              <h2
                className="font-serif font-light leading-[1.1] luxe-italic"
                style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
                dangerouslySetInnerHTML={{ __html: renderLuxe(showroom) }}
              />
            </div>
            {a.showroomBody && (
              <p className="text-ink-soft text-[1rem] leading-[1.85] max-w-[480px] font-light">
                {a.showroomBody}
              </p>
            )}
          </div>

          {/* Editorial gallery — feature + thumbnails */}
          {showroomGallery.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {showroomGallery.slice(0, 6).map((img, i) => {
                const span =
                  i === 0
                    ? 'lg:col-span-7 h-[460px]'
                    : i === 1
                      ? 'lg:col-span-5 h-[460px]'
                      : 'lg:col-span-3 h-[260px]';
                return (
                  <div key={i} className={`overflow-hidden bg-bg-warm ${span}`}>
                    <img
                      src={img.url}
                      alt={img.alt || 'ISR Showroom'}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-[1200ms] ease-out"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ============================
          6 · Recent Moments
          ============================ */}
      <section className="py-24 lg:py-32 bg-bg-warm">
        <div className="container-luxe">
          <div className="text-center mb-16">
            <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-5">
              Events &amp; Press
            </p>
            <h2
              className="font-serif font-light leading-[1.1] luxe-italic"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
              dangerouslySetInnerHTML={{ __html: renderLuxe(moments) }}
            />
          </div>

          {momentsGallery.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {momentsGallery.slice(0, 6).map((img, i) => (
                <figure key={i} className="group">
                  <div className="overflow-hidden mb-3 bg-bg">
                    <img
                      src={img.url}
                      alt={img.alt || img.caption || 'ISR moment'}
                      className="w-full h-[320px] object-cover group-hover:scale-[1.04] transition-transform duration-[1200ms] ease-out"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="text-[0.72rem] tracking-[0.2em] uppercase text-ink-soft">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================
          7 · CTA
          ============================ */}
      <section className="py-32 lg:py-40 bg-ink text-bg text-center">
        <div className="container-luxe">
          <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold-soft mb-8">
            Begin a Conversation
          </p>
          <h2
            className="font-serif font-light leading-[1.1] max-w-[760px] mx-auto mb-8 luxe-italic"
            style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)' }}
            dangerouslySetInnerHTML={{ __html: renderLuxe(cta) }}
          />
          {a.ctaBody && (
            <p className="max-w-[520px] mx-auto mb-12 opacity-75 font-light">
              {a.ctaBody}
            </p>
          )}
          <div className="flex gap-5 justify-center flex-wrap">
            <Link href="/contact" className="btn-line-dark">
              Request a Showroom Visit
            </Link>
            <Link href="/contact" className="btn-line-dark">
              Download Catalogue
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
