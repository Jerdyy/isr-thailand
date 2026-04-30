import type { SiteSettings } from '@/lib/types';

export function TopBar({ settings }: { settings: SiteSettings }) {
  const langs = settings.languages?.length ? settings.languages : ['en'];
  return (
    <div className="bg-ink text-[#EAE5D9] text-[0.7rem] tracking-[0.15em] uppercase py-[0.6rem] text-center font-normal">
      {langs.map((l, i) => (
        <span key={l}>
          <a href="#" className="opacity-60 hover:opacity-100 mx-2 no-underline text-inherit">
            {l === 'en' ? 'EN' : l === 'th' ? 'TH' : l === 'zh' ? '中文' : l.toUpperCase()}
          </a>
          {i < langs.length - 1 && <span className="opacity-30">/</span>}
        </span>
      ))}
      <span className="opacity-30 mx-6">|</span>
      <span>{settings.tagline}</span>
    </div>
  );
}
