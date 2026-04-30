import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { client } from '@/sanity/client';
import {
  allCategoriesQuery,
  categoryBySlugQuery,
  productsByCategoryQuery,
} from '@/sanity/queries';
import type { Category, Product } from '@/lib/types';
import {
  fallbackCategories,
  fallbackCategoryBySlug,
  fallbackProductsByCategory,
} from '@/lib/fallback';

export const revalidate = 60;

type Props = { params: { category: string } };

export async function generateStaticParams() {
  let cats: Category[] = [];
  try {
    cats = await client.fetch<Category[]>(allCategoriesQuery);
  } catch {
    cats = [];
  }
  if (!cats.length) cats = fallbackCategories;
  return cats
    .filter((c) => c.slug?.current)
    .map((c) => ({ category: c.slug!.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat =
    (await safeFetch<Category>(categoryBySlugQuery, { slug: params.category })) ||
    fallbackCategoryBySlug(params.category);
  if (!cat) return { title: 'Collection — ISR (Thailand)' };
  return {
    title: `${cat.title} — ISR (Thailand)`,
    description: cat.description,
  };
}

async function safeFetch<T>(
  query: string,
  params: Record<string, unknown> = {}
): Promise<T | null> {
  try {
    return await client.fetch<T>(query, params);
  } catch {
    return null;
  }
}

export default async function CategoryPage({ params }: Props) {
  const sanityCategory = await safeFetch<Category>(categoryBySlugQuery, {
    slug: params.category,
  });
  const category = sanityCategory ?? fallbackCategoryBySlug(params.category);
  if (!category) notFound();

  const sanityProducts = await safeFetch<Product[]>(productsByCategoryQuery, {
    slug: params.category,
  });
  const products =
    sanityProducts?.length
      ? sanityProducts
      : fallbackProductsByCategory(params.category);

  return (
    <main className="bg-bg">
      {/* Breadcrumb + header */}
      <section className="pt-16 pb-16 border-b border-line">
        <div className="container-luxe">
          <nav className="text-[0.68rem] tracking-[0.3em] uppercase text-ink-soft mb-12">
            <Link href="/" className="no-underline hover:text-ink">
              Home
            </Link>
            <span className="mx-3 opacity-40">/</span>
            <Link href="/collection" className="no-underline hover:text-ink">
              Collection
            </Link>
            <span className="mx-3 opacity-40">/</span>
            <span className="text-ink">{category.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-12 items-end">
            <div>
              {category.label && (
                <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-5">
                  {category.label}
                </p>
              )}
              <h1
                className="font-serif font-light leading-[1.05]"
                style={{ fontSize: 'clamp(2.6rem, 5.4vw, 4.6rem)' }}
              >
                {category.title}
              </h1>
            </div>
            {category.description && (
              <p className="text-ink-soft font-light text-[0.98rem] leading-[1.85] max-w-[480px]">
                {category.description}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-20 lg:py-28">
        <div className="container-luxe">
          {products.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {products.map((p) => {
                const brandName =
                  p.brand?.name ||
                  (p.brandSlug
                    ? p.brandSlug.replace(/-/g, ' ')
                    : undefined);
                return (
                  <Link
                    key={p._id}
                    href={`/collection/${params.category}/${p.slug?.current || ''}`}
                    className="group no-underline text-ink"
                  >
                    <div className="overflow-hidden mb-5 bg-bg-warm">
                      {p.image?.url && (
                        <img
                          src={p.image.url}
                          alt={p.name}
                          className="w-full h-[380px] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                    {brandName && (
                      <div className="text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-1.5 capitalize">
                        {brandName}
                      </div>
                    )}
                    <h3 className="font-serif text-[1.4rem] font-normal leading-[1.25] mb-2">
                      {p.name}
                    </h3>
                    {p.description && (
                      <p className="text-[0.85rem] text-ink-soft leading-[1.7]">
                        {p.description}
                      </p>
                    )}
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-ink-soft py-16 font-light">
              This category will be populated soon. Please check back, or
              contact our team for current availability.
            </p>
          )}
        </div>
      </section>

      {/* Back to Collection */}
      <section className="py-16 border-t border-line text-center">
        <Link href="/collection" className="btn-line">
          ← All Categories
        </Link>
      </section>
    </main>
  );
}
