import { renderLuxe } from '@/lib/luxe';
import type { HomepageContent } from '@/lib/types';

export function Hero({ hero }: { hero: HomepageContent | null }) {
  const heroImageUrl =
    hero?.heroImage?.url ||
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=2200&q=85';

  return (
    <section
      className="relative flex items-center text-white"
      style={{
        minHeight: '78vh',
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%), url('${heroImageUrl}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="px-6 md:px-16 max-w-[600px]">
        <p className="text-[0.68rem] tracking-[0.45em] uppercase opacity-90 mb-6 font-normal">
          {hero?.eyebrow || 'ISR Thailand · Since 2003'}
        </p>
        <h1
          className="font-serif font-light leading-[1.1] tracking-[-0.005em] luxe-italic"
          style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)' }}
          dangerouslySetInnerHTML={{
            __html: renderLuxe(
              hero?.headline || 'In the *quiet details,* a guest is moved.'
            ),
          }}
        />
        {hero?.subhead && (
          <p className="mt-6 max-w-[400px] opacity-90 font-light text-[0.92rem] leading-[1.75]">
            {hero.subhead}
          </p>
        )}
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[0.65rem] tracking-[0.4em] uppercase opacity-70">
        Scroll ↓
      </div>
    </section>
  );
}
