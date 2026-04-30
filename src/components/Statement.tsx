import { renderLuxe } from '@/lib/luxe';
import type { HomepageContent } from '@/lib/types';

export function Statement({ hero }: { hero: HomepageContent | null }) {
  return (
    <section className="py-36 text-center" id="about">
      <div className="container-luxe">
        <p className="text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-8">
          The House of ISR
        </p>
        <h2
          className="font-serif font-light leading-[1.25] max-w-[920px] mx-auto mb-8 luxe-italic"
          style={{ fontSize: 'clamp(1.8rem, 3.6vw, 3rem)' }}
          dangerouslySetInnerHTML={{
            __html: renderLuxe(hero?.statementHeading),
          }}
        />
        <div className="w-10 h-px bg-gold mx-auto my-10" />
        {hero?.statementBody && (
          <p className="max-w-[620px] mx-auto text-ink-soft font-light text-[0.98rem] leading-[1.85]">
            {hero.statementBody}
          </p>
        )}
      </div>
    </section>
  );
}
