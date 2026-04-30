import Link from 'next/link';
import type { Metadata } from 'next';
import { client } from '@/sanity/client';
import { allCategoriesQuery } from '@/sanity/queries';
import type { Category } from '@/lib/types';
import { fallbackCategories } from '@/lib/fallback';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Curated Collection — ISR (Thailand)',
  description:
    'Tableware, glassware, cutlery, and bespoke pieces — curated for hotels and restaurants of distinction.',
};

async function getCategories(): Promise<Category[]> {
  try {
    const data = await client.fetch<Category[]>(allCategoriesQuery);
    return data?.length ? data : fallbackCategories;
  } catch {
    return fallbackCategories;
  }
}

export default async function CollectionIndexPage() {
  const categories = await getCategories();

  return (
    <main className="bg-bg">
      {/* Page header */}
      <section className="pt-28 pb-20 text-center">
        <div className="container-luxe">
          <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-6">
            Curated Collection
          </p>
          <h1
            className="font-serif font-light leading-[1.1] max-w-[820px] mx-auto"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.4rem)' }}
          >
            The <em className="italic">essentials,</em> refined.
          </h1>
          <div className="w-10 h-px bg-gold mx-auto my-10" />
          <p className="max-w-[560px] mx-auto text-ink-soft font-light text-[0.98rem] leading-[1.85]">
            Ten chapters of hospitality essentials — sourced from the world's
            leading maisons and crafted in our Bangkok atelier.
          </p>
        </div>
      </section>

      {/* Categories grid */}
      <section className="pb-32">
        <div className="container-luxe">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {categories.map((c, i) => (
              <Link
                key={c._id}
                href={`/collection/${c.slug?.current || ''}`}
                className="group no-underline text-ink"
              >
                <div className="relative overflow-hidden mb-5">
                  {c.image?.url && (
                    <img
                      src={c.image.url}
                      alt={c.title}
                      className="w-full h-[420px] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                  )}
                  <div className="absolute top-4 left-4 text-[0.65rem] tracking-[0.3em] uppercase text-white/90 bg-ink/40 px-3 py-1 backdrop-blur-sm">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                </div>
                {c.label && (
                  <div className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-1.5">
                    {c.label}
                  </div>
                )}
                <h2 className="font-serif text-[1.7rem] font-normal leading-[1.2] mb-2">
                  {c.title}
                </h2>
                {c.description && (
                  <p className="text-[0.88rem] text-ink-soft leading-[1.7] max-w-[420px]">
                    {c.description}
                  </p>
                )}
                <span className="inline-block mt-4 text-[0.7rem] tracking-[0.3em] uppercase border-b border-ink pb-0.5">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
