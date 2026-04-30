export type SanityImage = {
  url: string;
  metadata?: {
    dimensions?: { width: number; height: number };
    lqip?: string;
  };
};

export type SiteSettings = {
  title: string;
  tagline?: string;
  address?: string;
  email?: string;
  phones?: string[];
  lineUrl?: string;
  socialLinks?: { platform: string; url: string }[];
  languages?: string[];
};

export type Solution = {
  _id: string;
  title: string;
  description?: string;
  slug?: { current: string };
  image?: SanityImage;
};

export type Project = {
  _id: string;
  name: string;
  location?: string;
  year?: number;
  slug?: { current: string };
  image?: SanityImage;
};

export type Category = {
  _id: string;
  title: string;
  label?: string;
  slug?: { current: string };
  description?: string;
  image?: SanityImage;
  order?: number;
};

export type Brand = {
  _id: string;
  name: string;
  slug?: { current: string };
  country?: string;
  logo?: SanityImage;
  description?: unknown;
  website?: string;
  order?: number;
};

export type Product = {
  _id: string;
  name: string;
  slug?: { current: string };
  /** Category slug (denormalized in fallback for simplicity). */
  categorySlug?: string;
  /** Brand slug (denormalized in fallback for simplicity). */
  brandSlug?: string;
  /** Resolved category from Sanity reference (when present). */
  category?: { title: string; slug: { current: string } };
  /** Resolved brand from Sanity reference (when present). */
  brand?: { name: string; slug: { current: string } };
  description?: string;
  body?: unknown;
  image?: SanityImage;
  gallery?: SanityImage[];
  specs?: { label: string; value: string }[];
  order?: number;
};

export type HomepageContent = {
  eyebrow?: string;
  headline?: string;
  subhead?: string;
  heroImage?: SanityImage;
  statementHeading?: string;
  statementBody?: string;
  sustainabilityHeading?: string;
  sustainabilityBody?: unknown;
  sustainabilityImage?: SanityImage;
  ctaHeading?: string;
  ctaBody?: string;
};

export type AboutGalleryImage = {
  url: string;
  alt?: string;
  caption?: string;
};

export type AboutContent = {
  eyebrow?: string;
  headline?: string;
  introBody?: string;
  introImage?: SanityImage;
  storyHeading?: string;
  storyBody?: unknown;
  stats?: { value: string; label: string }[];
  showroomHeading?: string;
  showroomBody?: string;
  showroomGallery?: AboutGalleryImage[];
  momentsHeading?: string;
  momentsGallery?: AboutGalleryImage[];
  ctaHeading?: string;
  ctaBody?: string;
};

export type HomepageData = {
  settings: SiteSettings | null;
  hero: HomepageContent | null;
  solutions: Solution[];
  projects: Project[];
  categories: Category[];
  brands: Brand[];
};
