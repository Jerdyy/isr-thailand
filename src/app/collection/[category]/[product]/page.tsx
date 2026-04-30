import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { client } from '@/sanity/client';
import {
  allProductSlugsQuery,
  productBySlugQuery,
  productsByCategoryQuery,
} from '@/sanity/queries';
import type { Product } from '@/lib/types';
import {
  fallbackBrandBySlug,
  fallbackCategoryBySlug,
  fallbackProductBySlug,
  fallbackProducts,
  fallbackProductsByCategory,
} from '@/lib/fallback';

export const revalidate = 60;

type Props = { params: { category: string; product: string } };

export async function generateStaticParams() {
  let pairs: { category: string | null; product: string | null }[] = [];
  try {
    pairs = await client.fetch(allProductSlugsQuery);
  } catch {
    pairs = [];
  }
  const fromSanity = pairs
    .filter((p): p is { category: string; product: string } =>
      Boolean(p.category && p.product)
    )
    .map((p) => ({ category: p.category, product: p.product }));

  const fromFallback = fallbackProducts
    .filter((p) => p.categorySlug && p.slug?.current)
    .map((p) => ({
      category: p.categorySlug!,
      product: p.slug!.current,
    }));

  // Merge unique
  const seen = new Set<string>();
  return [...fromSanity, ...fromFallback].filter((x) => {
    const k = `${x.category}/${x.product}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sanityProduct = await safeFetch<Product>(productBySlugQuery, {
    categorySlug: params.category,
    productSlug: params.product,
  });
  const product =
    sanityProduct ?? fallbackProductBySlug(params.category, params.product);
  if (!product) return { title: 'Product — ISR (Thailand)' };
  return {
    title: `${product.name} — ISR (Thailand)`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const sanityProduct = await safeFetch<Product>(productBySlugQuery, {
    categorySlug: params.category,
    productSlug: params.product,
  });
  const product =
    sanityProduct ?? fallbackProductBySlug(params.category, params.product);
  if (!product) notFound();

  const category = fallbackCategoryBySlug(params.category);
  const brand =
    product.brand
      ? { name: product.brand.name, slug: product.brand.slug?.current }
      : product.brandSlug
        ? {
            name: fallbackBrandBySlug(product.brandSlug)?.name ?? product.brandSlug,
            slug: product.brandSlug,
          }
        : undefined;

  // Related products in the same category, excluding this one
  const sanityRelated = await safeFetch<Product[]>(productsByCategoryQuery, {
    slug: params.category,
  });
  const allInCategory = sanityRelated?.length
    ? sanityRelated
    : fallbackProductsByCategory(params.category);
  const related = allInCategory
    .filter((p) => p.slug?.current !== params.product)
    .slice(0, 3);

  return (
    <main className="bg-bg">
      {/* Breadcrumb */}
      <section className="pt-16 pb-8">
        <div className="container-luxe">
          <nav className="text-[0.68rem] tracking-[0.3em] uppercase text-ink-soft">
            <Link href="/" className="no-underline hover:text-ink">
              Home
            </Link>
            <span className="mx-3 opacity-40">/</span>
            <Link href="/collection" className="no-underline hover:text-ink">
              Collection
            </Link>
            <span className="mx-3 opacity-40">/</span>
            <Link
              href={`/collection/${params.category}`}
              className="no-underline hover:text-ink"
            >
              {category?.title || params.category}
            </Link>
            <span className="mx-3 opacity-40">/</span>
            <span className="text-ink">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Hero: image + details */}
      <section className="pb-24">
        <div className="container-luxe">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-start">
            <div className="bg-bg-warm">
              {product.image?.url && (
                <img
                  src={product.image.url}
                  alt={product.name}
                  className="w-full h-[640px] object-cover"
                />
              )}
            </div>
            <div className="lg:sticky lg:top-32 py-4">
              {brand?.name && (
                <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-5 capitalize">
                  {brand.name}
                </p>
              )}
              <h1
                className="font-serif font-light leading-[1.05] mb-8"
                style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.8rem)' }}
              >
                {product.name}
              </h1>
              {product.description && (
                <p className="text-ink-soft text-[1rem] leading-[1.85] mb-8 max-w-[480px]">
                  {product.description}
                </p>
              )}

              <div className="w-10 h-px bg-gold my-8" />

              {/* Specs (placeholder when none provided) */}
              <dl className="grid grid-cols-1 gap-y-3 mb-10">
                {(product.specs?.length
                  ? product.specs
                  : [
                      { label: 'Origin', value: brand?.name ? brandOrigin(brand.name) : '—' },
                      { label: 'Material', value: 'On request' },
                      { label: 'Customisation', value: 'Available' },
                    ]
                ).map((s) => (
                  <div
                    key={s.label}
                    className="flex justify-between py-3 border-b border-line text-[0.85rem]"
                  >
                    <dt className="uppercase tracking-[0.2em] text-[0.7rem] text-ink-soft">
                      {s.label}
                    </dt>
                    <dd className="text-ink font-light">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn-line">
                  Request a Quotation
                </Link>
                <Link href="/contact" className="btn-line">
                  Enquire by LINE
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-20 lg:py-28 bg-bg-warm">
          <div className="container-luxe">
            <div className="text-center mb-16">
              <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-4">
                More from
              </p>
              <h2
                className="font-serif font-light leading-[1.1]"
                style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)' }}
              >
                {category?.title || 'This Collection'}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-12">
              {related.map((r) => (
                <Link
                  key={r._id}
                  href={`/collection/${params.category}/${r.slug?.current || ''}`}
                  className="group no-underline text-ink"
                >
                  <div className="overflow-hidden mb-4 bg-bg">
                    {r.image?.url && (
                      <img
                        src={r.image.url}
                        alt={r.name}
                        className="w-full h-[320px] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                      />
                    )}
                  </div>
                  <h3 className="font-serif text-[1.2rem] font-normal leading-[1.25]">
                    {r.name}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

/** Best-effort brand → country mapping for the placeholder Origin spec. */
function brandOrigin(brandName: string): string {
  const m: Record<string, string> = {
    WMF: 'Germany',
    Rosenthal: 'Germany',
    Hepp: 'Germany',
    'Stölzle Lausitz': 'Germany',
    Frilich: 'Germany',
    Churchill: 'United Kingdom',
    Narumi: 'Japan',
    EKOBO: 'France',
    'Claude Dozorme': 'France',
    Déjeo: 'France',
    'Andy Mannhart': 'Switzerland',
  };
  return m[brandName] || '—';
}
