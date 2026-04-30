import Link from 'next/link';
import type { Solution } from '@/lib/types';

export function Solutions({ solutions }: { solutions: Solution[] }) {
  return (
    <section className="py-24 lg:py-36 bg-bg-warm" id="solutions">
      <div className="container-luxe">
        <div className="text-center mb-20">
          <span className="block text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-5">
            Our Expertise
          </span>
          <h3
            className="font-serif font-light leading-[1.15]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)' }}
          >
            Three pillars of <em className="italic">elevated experience</em>
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((s, i) => (
            <article
              key={s._id}
              className="bg-bg overflow-hidden transition-transform duration-500 hover:-translate-y-1.5"
            >
              {s.image?.url && (
                <div
                  className="h-[360px] bg-cover bg-center"
                  style={{ backgroundImage: `url('${s.image.url}')` }}
                />
              )}
              <div className="px-7 pt-8 pb-10">
                <div className="font-serif text-[0.9rem] text-gold mb-4 tracking-[0.3em]">
                  — {String(i + 1).padStart(2, '0')}
                </div>
                <h4 className="font-serif text-[1.7rem] font-normal mb-3 leading-[1.2]">
                  {s.title}
                </h4>
                <p className="text-[0.88rem] text-ink-soft leading-[1.7]">
                  {s.description}
                </p>
                <Link
                  href={`/solutions/${s.slug?.current || ''}`}
                  className="inline-block mt-6 text-[0.7rem] tracking-[0.3em] uppercase no-underline text-ink border-b border-ink pb-0.5"
                >
                  Discover →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
