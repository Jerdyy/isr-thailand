import type { Brand } from '@/lib/types';

export function Partners({ brands }: { brands: Brand[] }) {
  return (
    <section className="py-28 text-center border-t border-b border-line">
      <div className="container-luxe">
        <h6 className="text-[0.7rem] tracking-[0.4em] uppercase text-ink-soft mb-12">
          Maisons We Represent
        </h6>
        <div className="flex flex-wrap justify-center gap-x-16 gap-y-12 items-center">
          {brands.map((b) =>
            b.logo?.url ? (
              <img
                key={b._id}
                src={b.logo.url}
                alt={b.name}
                className="brand-logo"
              />
            ) : (
              <span
                key={b._id}
                className="font-serif text-[1.4rem] tracking-[0.15em] text-ink-soft opacity-70 hover:opacity-100 transition-opacity duration-300"
              >
                {b.name}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
