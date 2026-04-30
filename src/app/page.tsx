import { client } from '@/sanity/client';
import { homepageQuery } from '@/sanity/queries';
import { Hero } from '@/components/Hero';
import { Statement } from '@/components/Statement';
import { Solutions } from '@/components/Solutions';
import { Projects } from '@/components/Projects';
import { Collection } from '@/components/Collection';
import { Sustainability } from '@/components/Sustainability';
import { Partners } from '@/components/Partners';
import { CtaSection } from '@/components/CtaSection';
import type { HomepageData } from '@/lib/types';
import {
  fallbackBrands,
  fallbackCategories,
  fallbackHero,
  fallbackProjects,
  fallbackSolutions,
} from '@/lib/fallback';

export const revalidate = 60;

async function getHomepage(): Promise<HomepageData> {
  try {
    const data = await client.fetch<HomepageData>(homepageQuery);
    return {
      settings: data?.settings ?? null,
      hero: data?.hero ?? fallbackHero,
      solutions: data?.solutions?.length ? data.solutions : fallbackSolutions,
      projects: data?.projects?.length ? data.projects : fallbackProjects,
      categories: data?.categories?.length
        ? data.categories
        : fallbackCategories,
      brands: data?.brands?.length ? data.brands : fallbackBrands,
    };
  } catch (err) {
    console.warn('Sanity fetch failed, using fallback content.', err);
    return {
      settings: null,
      hero: fallbackHero,
      solutions: fallbackSolutions,
      projects: fallbackProjects,
      categories: fallbackCategories,
      brands: fallbackBrands,
    };
  }
}

export default async function HomePage() {
  const data = await getHomepage();

  return (
    <main>
      <Hero hero={data.hero} />
      <Statement hero={data.hero} />
      <Solutions solutions={data.solutions} />
      <Projects projects={data.projects} />
      <Collection categories={data.categories} />
      <Sustainability hero={data.hero} />
      <Partners brands={data.brands} />
      <CtaSection hero={data.hero} />
    </main>
  );
}
