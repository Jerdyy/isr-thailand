import Link from 'next/link';
import type { Category } from '@/lib/types';

export function Collection({ categories }: { categories: Category[] }) {
  return (
    <section className="py-24 lg:py-32 bg-bg-warm" id="collection">
      <div className="container-luxe">
        <div className="text-center mb-20">
          <span className="block text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-5">
            Curated Collection
          </span>
          <h3
            className="font-serif font-light leading-[1.15]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)' }}
          >
            The <em className="italic">essentials,</em> refined
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.slice(0, 4).map((c) => (
            <Link
              key={c._id}
              href={`/collection/${c.slug?.current || ''}`}
              className="text-center no-underline text-ink group"
            >
              {c.image?.url && (
                <div
                  className="h-[380px] bg-cover bg-center mb-5"
                  style={{ backgroundImage: `url('${c.image.url}')` }}
                />
              )}
              {c.label && (
                <div className="text-[0.65rem] tracking-[0.3em] uppercase text-gold">
                  {c.label}
                </div>
              )}
              <h5 className="font-serif text-[1.3rem] font-normal mt-1">
                {c.title}
              </h5>
            </Link>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link href="/collection" className="btn-line">
            Browse Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
