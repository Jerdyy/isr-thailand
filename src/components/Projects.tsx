import Link from 'next/link';
import type { Project } from '@/lib/types';

export function Projects({ projects }: { projects: Project[] }) {
  // layouts: lg/sm/md/md
  const layout = ['lg', 'sm', 'md', 'md'] as const;
  const colSpan = { lg: 'lg:col-span-8', sm: 'lg:col-span-4', md: 'lg:col-span-6' };
  const heights = { lg: 'h-[560px]', sm: 'h-[560px]', md: 'h-[420px]' };

  return (
    <section className="py-24 lg:py-36" id="projects">
      <div className="container-luxe">
        <div className="text-center mb-20">
          <span className="block text-[0.7rem] tracking-[0.4em] uppercase text-gold mb-5">
            Selected Works
          </span>
          <h3
            className="font-serif font-light leading-[1.15]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)' }}
          >
            Trusted by houses of <em className="italic">distinction</em>
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {projects.slice(0, 4).map((p, i) => {
            const tile = layout[i] || 'md';
            return (
              <Link
                key={p._id}
                href={`/projects/${p.slug?.current || ''}`}
                className={`relative overflow-hidden group cursor-pointer h-[320px] ${heights[tile]} ${colSpan[tile]}`}
              >
                {p.image?.url && (
                  <img
                    src={p.image.url}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                )}
                <div className="absolute bottom-6 left-6 text-white drop-shadow-lg">
                  <div className="text-[0.65rem] tracking-[0.3em] uppercase opacity-85 mb-1.5">
                    {p.location}
                    {p.year ? ` · ${p.year}` : ''}
                  </div>
                  <div className="font-serif text-[1.4rem] font-normal">
                    {p.name}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-16">
          <Link href="/projects" className="btn-line">
            View Full Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
