import type {
  AboutContent,
  Brand,
  Category,
  HomepageContent,
  HomepageData,
  Product,
  Project,
  SiteSettings,
  Solution,
} from './types';

/**
 * Hardcoded fallback content used when Sanity has no documents yet.
 * Once the user fills in the Studio, real content takes over automatically.
 *
 * Categories, brands, and product data are seeded from isrthailand.com so the
 * site is immediately populated. Slugs intentionally mirror the existing
 * site's URLs where reasonable.
 */

export const fallbackSiteSettings: SiteSettings = {
  title: 'ISR (Thailand)',
  tagline: 'Hospitality Solutions for Hotels & Restaurants',
  address:
    '14/33–34 Moo 15, Bang Kaeo, Bang Phli\nSamut Prakan 10540\nThailand',
  email: 'somruetai.cherry@isrthailand.com',
  phones: ['+66 84 929 1465', '+66 84 935 6265'],
  languages: ['en', 'th'],
};

export const fallbackHero: HomepageContent = {
  eyebrow: 'ISR Thailand · Since 2003',
  headline: 'In the *quiet details,* a guest is moved.',
  subhead:
    'Tableware, glassware, and bespoke pieces — sourced and crafted for hotels and restaurants that hold every detail sacred.',
  statementHeading:
    'A *design-led* hospitality solution provider — partnering with brands that define *refinement,* taste, and the unforgettable guest experience.',
  statementBody:
    "For over two decades, ISR has equipped Thailand's most celebrated luxury hotels and fine-dining establishments with thoughtfully curated collections from the world's leading houses — and bespoke pieces created in collaboration with our clients.",
  sustainabilityHeading: 'Hospitality with a *lighter footprint*',
  ctaHeading: 'Let us shape an *experience* worthy of your guests.',
  ctaBody:
    'Speak with our team about your project, request our catalogue, or arrange a private showroom visit in Bangkok.',
};

export const fallbackSolutions: Solution[] = [
  {
    _id: 'fs-1',
    title: 'Hospitality Solutions',
    description:
      'End-to-end outfitting for luxury hotels, resorts, and fine-dining venues — from front-of-house porcelain to back-of-house functionality.',
    image: {
      url: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80',
    },
  },
  {
    _id: 'fs-2',
    title: 'Custom & Bespoke',
    description:
      'Pieces designed in dialogue with your brand — material, silhouette, and signature finish, considered down to the last detail.',
    image: {
      url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80',
    },
  },
  {
    _id: 'fs-3',
    title: 'Sustainable Concepts',
    description:
      'Conscious materials and circular thinking — for properties that hold environmental responsibility as a part of their identity.',
    image: {
      url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
    },
  },
];

export const fallbackProjects: Project[] = [
  {
    _id: 'fp-1',
    name: 'The Athenee Hotel',
    location: 'Bangkok',
    year: 2024,
    image: {
      url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80',
    },
  },
  {
    _id: 'fp-2',
    name: 'Trisara Resort',
    location: 'Phuket',
    year: 2023,
    image: {
      url: 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?auto=format&fit=crop&w=900&q=80',
    },
  },
  {
    _id: 'fp-3',
    name: 'Four Seasons Tented Camp',
    location: 'Chiang Mai',
    year: 2024,
    image: {
      url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
    },
  },
  {
    _id: 'fp-4',
    name: 'Mandarin Oriental',
    location: 'Bangkok',
    year: 2022,
    image: {
      url: 'https://images.unsplash.com/photo-1587574293340-e0011c4e8ecf?auto=format&fit=crop&w=1200&q=80',
    },
  },
];

/* =============================================================
   CATEGORIES — sourced from isrthailand.com taxonomy
   ============================================================= */
export const fallbackCategories: Category[] = [
  {
    _id: 'cat-tabletop',
    title: 'Tableware',
    label: 'Porcelain & Fine China',
    slug: { current: 'tableware' },
    description:
      'Curated porcelain, stoneware, and fine china from the world\'s most respected maisons — for the tables that define a property.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/churchill-stonecast-crockery1.jpg',
    },
    order: 1,
  },
  {
    _id: 'cat-glassware',
    title: 'Glassware & Wine',
    label: 'Crystal & Stemware',
    slug: { current: 'glassware' },
    description:
      'Crystal stemware and barware crafted to honour every pour — from the everyday to the connoisseur\'s reserve.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/p1022222-5_2048x20481.png',
    },
    order: 2,
  },
  {
    _id: 'cat-cutlery',
    title: 'Steak Knives',
    label: 'Cutlery',
    slug: { current: 'steak-knives' },
    description:
      'Precision-forged French steak knives — Claude Dozorme and Déjeo — sharpened by hand and finished with provenance.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/Steak-Knife.jpg',
    },
    order: 3,
  },
  {
    _id: 'cat-chafing',
    title: 'Chafing & Buffet',
    label: 'Service',
    slug: { current: 'chafing-buffet' },
    description:
      'Elevated chafing systems, buffet stations, and display pieces — engineered to keep food at its peak and to dignify every service.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/chafing-dishes_01.png',
    },
    order: 4,
  },
  {
    _id: 'cat-design-porcelain',
    title: 'Design Porcelain',
    label: 'Couture',
    slug: { current: 'design-porcelain' },
    description:
      'Editorial porcelain collections from Rosenthal and Narumi — sculptural, sometimes daring, always considered.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/image-asset1-1024x683.jpeg',
    },
    order: 5,
  },
  {
    _id: 'cat-banquet',
    title: 'Banquet',
    label: 'Service',
    slug: { current: 'banquet' },
    description:
      'Pieces sized for the grand occasion — banquet trays, tureens, and serving items that scale without compromise.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/e0b8aae0b881e0b8a3e0b8b5e0b899e0b88ae0b987e0b8ade0b895-2024-04-29-1010401.png',
    },
    order: 6,
  },
  {
    _id: 'cat-buffetware',
    title: 'Buffetware & Display',
    label: 'Display',
    slug: { current: 'buffetware-display' },
    description:
      'Risers, plinths, and modular display systems for hotels that treat the buffet as a stage.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/superbox_web1.jpg',
    },
    order: 7,
  },
  {
    _id: 'cat-hollowware',
    title: 'Hollowware',
    label: 'Silver Service',
    slug: { current: 'hollowware' },
    description:
      'Silver-plated and stainless hollowware — pitchers, sauceboats, and serving vessels for the most formal of services.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/705x420_d0096ec6c83575373e3a21d129ff8fef_15377861761.jpg',
    },
    order: 8,
  },
  {
    _id: 'cat-kitchen',
    title: 'Kitchen Utensils',
    label: 'Back of House',
    slug: { current: 'kitchen-utensils' },
    description:
      'Chef-grade utensils, knives, and tools — the back-of-house essentials behind every uncompromising kitchen.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/kitchen-utensil_01.jpg',
    },
    order: 9,
  },
  {
    _id: 'cat-custom',
    title: 'Custom & Bespoke',
    label: 'Atelier',
    slug: { current: 'custom' },
    description:
      'Pieces conceived in collaboration with your brand — porcelain, glass, and metalware to your specification.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/10/33441f5a4fe41014bd0ef5b82caf2b46.jpg',
    },
    order: 10,
  },
];

/* =============================================================
   BRANDS — partner maisons
   ============================================================= */
export const fallbackBrands: Brand[] = [
  {
    _id: 'b-wmf',
    name: 'WMF',
    slug: { current: 'wmf' },
    country: 'Germany',
    logo: { url: 'https://isrthailand.com/wp-content/uploads/2026/04/WMF-Logo-3.png' },
    order: 1,
  },
  {
    _id: 'b-rosenthal',
    name: 'Rosenthal',
    slug: { current: 'rosenthal' },
    country: 'Germany',
    logo: { url: 'https://isrthailand.com/wp-content/uploads/2024/03/Rosenthal1.jpg' },
    order: 2,
  },
  {
    _id: 'b-hepp',
    name: 'Hepp',
    slug: { current: 'hepp' },
    country: 'Germany',
    logo: { url: 'https://isrthailand.com/wp-content/uploads/2024/03/Hepp1.jpg' },
    order: 3,
  },
  {
    _id: 'b-churchill',
    name: 'Churchill',
    slug: { current: 'churchill' },
    country: 'United Kingdom',
    logo: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/Churchill-Logo1-e1726128723121.jpg',
    },
    order: 4,
  },
  {
    _id: 'b-narumi',
    name: 'Narumi',
    slug: { current: 'narumi' },
    country: 'Japan',
    logo: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/11/Narumi.png1_-e1731318129828.png',
    },
    order: 5,
  },
  {
    _id: 'b-ekobo',
    name: 'EKOBO',
    slug: { current: 'ekobo' },
    country: 'France',
    logo: { url: 'https://isrthailand.com/wp-content/uploads/2024/11/ekoobo.png' },
    order: 6,
  },
  { _id: 'b-stolzle', name: 'Stölzle Lausitz', slug: { current: 'stolzle' }, country: 'Germany', order: 7 },
  { _id: 'b-frilich', name: 'Frilich', slug: { current: 'frilich' }, country: 'Germany', order: 8 },
  { _id: 'b-claude-dozorme', name: 'Claude Dozorme', slug: { current: 'claude-dozorme' }, country: 'France', order: 9 },
  { _id: 'b-andy-mannhart', name: 'Andy Mannhart', slug: { current: 'andy-mannhart' }, country: 'Switzerland', order: 10 },
  { _id: 'b-deejo', name: 'Déjeo', slug: { current: 'deejo' }, country: 'France', order: 11 },
];

/* =============================================================
   PRODUCTS — curated representative selection per category.
   Names reference the actual collections each maison produces.
   ============================================================= */
export const fallbackProducts: Product[] = [
  // ── Tableware ────────────────────────────────────────────
  {
    _id: 'p-stonecast',
    name: 'Stonecast Collection',
    slug: { current: 'stonecast' },
    categorySlug: 'tableware',
    brandSlug: 'churchill',
    description:
      'Hand-decorated stoneware in slate-grey, peppercorn, and barley-white — Churchill\'s signature artisanal range.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/churchill-stonecast-crockery1.jpg',
    },
    order: 1,
  },
  {
    _id: 'p-tac',
    name: 'TAC by Walter Gropius',
    slug: { current: 'tac' },
    categorySlug: 'tableware',
    brandSlug: 'rosenthal',
    description:
      'A Bauhaus icon — Rosenthal\'s TAC dinnerware, conceived by Walter Gropius and produced in Selb since 1969.',
    image: {
      url: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },
  {
    _id: 'p-narumi-bone-china',
    name: 'Narumi Bone China',
    slug: { current: 'narumi-bone-china' },
    categorySlug: 'tableware',
    brandSlug: 'narumi',
    description:
      'Ultra-fine Japanese bone china with a translucent quality and exceptional ring — favoured by Asia\'s grandest hotels.',
    image: {
      url: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=900&q=80',
    },
    order: 3,
  },
  {
    _id: 'p-hepp-tableware',
    name: 'Hepp Profile Range',
    slug: { current: 'hepp-profile' },
    categorySlug: 'tableware',
    brandSlug: 'hepp',
    description:
      'Hepp\'s signature flatware and tableware — German engineering for service that runs flawlessly, every cover.',
    image: {
      url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    },
    order: 4,
  },

  // ── Glassware ────────────────────────────────────────────
  {
    _id: 'p-power',
    name: 'Power Stemware',
    slug: { current: 'power' },
    categorySlug: 'glassware',
    brandSlug: 'stolzle',
    description:
      'Stölzle Lausitz\'s reinforced-rim stemware — performance crystal that performs under hospitality conditions.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/p1022222-5_2048x20481.png',
    },
    order: 1,
  },
  {
    _id: 'p-quatrophil',
    name: 'Quatrophil',
    slug: { current: 'quatrophil' },
    categorySlug: 'glassware',
    brandSlug: 'stolzle',
    description:
      'A four-element lead-free crystal — exceptionally clear, exceptionally light, exceptionally enduring.',
    image: {
      url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },
  {
    _id: 'p-tac-stemware',
    name: 'TAC Wine Glasses',
    slug: { current: 'tac-stemware' },
    categorySlug: 'glassware',
    brandSlug: 'rosenthal',
    description:
      'Rosenthal\'s TAC stemware — geometric, architectural, and unmistakable on any table.',
    image: {
      url: 'https://images.unsplash.com/photo-1568213816046-0a1da4f7df3a?auto=format&fit=crop&w=900&q=80',
    },
    order: 3,
  },

  // ── Steak Knives ─────────────────────────────────────────
  {
    _id: 'p-le-thiers',
    name: 'Le Thiers',
    slug: { current: 'le-thiers' },
    categorySlug: 'steak-knives',
    brandSlug: 'claude-dozorme',
    description:
      'Forged in Thiers — the historic French knife capital — Claude Dozorme\'s Le Thiers is the steak knife other steak knives aspire to.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/Steak-Knife.jpg',
    },
    order: 1,
  },
  {
    _id: 'p-deejo-steak',
    name: 'Déjeo Steak Knife',
    slug: { current: 'deejo-steak' },
    categorySlug: 'steak-knives',
    brandSlug: 'deejo',
    description:
      'Lightweight tattoo-engraved steak knives from France — for chefs who treat the knife as a signature.',
    image: {
      url: 'https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },

  // ── Chafing & Buffet ─────────────────────────────────────
  {
    _id: 'p-frilich-chafer',
    name: 'Frilich Chafing System',
    slug: { current: 'frilich-chafing' },
    categorySlug: 'chafing-buffet',
    brandSlug: 'frilich',
    description:
      'German-engineered chafing systems with induction-ready bases and signature wood-and-metal aesthetics.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/chafing-dishes_01.png',
    },
    order: 1,
  },
  {
    _id: 'p-hepp-chafer',
    name: 'Hepp Chafer Series',
    slug: { current: 'hepp-chafer' },
    categorySlug: 'chafing-buffet',
    brandSlug: 'hepp',
    description:
      'Banquet-grade chafing dishes built for hours of service without dignity loss.',
    image: {
      url: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },
  {
    _id: 'p-mannhart-buffet',
    name: 'Mannhart Buffet System',
    slug: { current: 'mannhart-buffet' },
    categorySlug: 'chafing-buffet',
    brandSlug: 'andy-mannhart',
    description:
      'Modular Swiss buffet stations — risers, lights, glass, slate — composed for the property\'s signature service.',
    image: {
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    },
    order: 3,
  },

  // ── Design Porcelain ─────────────────────────────────────
  {
    _id: 'p-versace-medusa',
    name: 'Versace Medusa',
    slug: { current: 'versace-medusa' },
    categorySlug: 'design-porcelain',
    brandSlug: 'rosenthal',
    description:
      'Rosenthal meets Versace — the iconic Medusa range, gilded and unmistakably Italian.',
    image: {
      url: 'https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?auto=format&fit=crop&w=900&q=80',
    },
    order: 1,
  },
  {
    _id: 'p-narumi-aves',
    name: 'Narumi Aves',
    slug: { current: 'narumi-aves' },
    categorySlug: 'design-porcelain',
    brandSlug: 'narumi',
    description:
      'A study in restraint — Narumi\'s most graceful pattern, suited to the most refined of dining rooms.',
    image: {
      url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },

  // ── Banquet ──────────────────────────────────────────────
  {
    _id: 'p-wmf-banquet',
    name: 'WMF Banquet Service',
    slug: { current: 'wmf-banquet' },
    categorySlug: 'banquet',
    brandSlug: 'wmf',
    description:
      'WMF tureens, cloches, and serving platters — sized for the grand occasion.',
    image: {
      url: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=900&q=80',
    },
    order: 1,
  },
  {
    _id: 'p-mannhart-banquet',
    name: 'Mannhart Banquet Solutions',
    slug: { current: 'mannhart-banquet' },
    categorySlug: 'banquet',
    brandSlug: 'andy-mannhart',
    description:
      'Banquet trolleys, plate covers, and large-format service from the Swiss specialists.',
    image: {
      url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },

  // ── Buffetware & Display ─────────────────────────────────
  {
    _id: 'p-mannhart-display',
    name: 'Mannhart Display Risers',
    slug: { current: 'mannhart-display' },
    categorySlug: 'buffetware-display',
    brandSlug: 'andy-mannhart',
    description:
      'Slate, wood, glass — modular risers and plinths for buffet compositions worthy of the property.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/superbox_web1.jpg',
    },
    order: 1,
  },
  {
    _id: 'p-frilich-lounge',
    name: 'Frilich Lounge Buffet',
    slug: { current: 'frilich-lounge' },
    categorySlug: 'buffetware-display',
    brandSlug: 'frilich',
    description:
      'Frilich\'s lounge-style buffet systems — composed of warm wood, brushed metal, and integrated lighting.',
    image: {
      url: 'https://images.unsplash.com/photo-1551776235-dde6d482980b?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },

  // ── Hollowware ───────────────────────────────────────────
  {
    _id: 'p-wmf-hollowware',
    name: 'WMF Silver Plated Service',
    slug: { current: 'wmf-hollowware' },
    categorySlug: 'hollowware',
    brandSlug: 'wmf',
    description:
      'Silver-plated pitchers, sauceboats, and salvers — the formal silver service, by WMF.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/705x420_d0096ec6c83575373e3a21d129ff8fef_15377861761.jpg',
    },
    order: 1,
  },
  {
    _id: 'p-hepp-hollowware',
    name: 'Hepp Hotel Hollowware',
    slug: { current: 'hepp-hollowware' },
    categorySlug: 'hollowware',
    brandSlug: 'hepp',
    description:
      'Hepp\'s hotel-grade hollowware — coffee pots, milk jugs, and breakfast service in seamless 18/10.',
    image: {
      url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },

  // ── Kitchen Utensils ─────────────────────────────────────
  {
    _id: 'p-wmf-profi',
    name: 'WMF Profi Resist',
    slug: { current: 'wmf-profi-resist' },
    categorySlug: 'kitchen-utensils',
    brandSlug: 'wmf',
    description:
      'Cromargan-steel kitchen tools designed for relentless professional kitchens.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/09/kitchen-utensil_01.jpg',
    },
    order: 1,
  },
  {
    _id: 'p-mannhart-prep',
    name: 'Mannhart Prep Tools',
    slug: { current: 'mannhart-prep' },
    categorySlug: 'kitchen-utensils',
    brandSlug: 'andy-mannhart',
    description:
      'Specialty prep tools, mandolines, and presentation aids for the modern kitchen.',
    image: {
      url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },

  // ── Custom & Bespoke ─────────────────────────────────────
  {
    _id: 'p-bespoke-porcelain',
    name: 'Bespoke Porcelain Programme',
    slug: { current: 'bespoke-porcelain' },
    categorySlug: 'custom',
    brandSlug: undefined,
    description:
      'Custom porcelain conceived alongside your team — shape, glaze, and signature, considered down to the kiln mark.',
    image: {
      url: 'https://isrthailand.com/wp-content/uploads/2024/10/33441f5a4fe41014bd0ef5b82caf2b46.jpg',
    },
    order: 1,
  },
  {
    _id: 'p-bespoke-glassware',
    name: 'Engraved Glassware',
    slug: { current: 'bespoke-glassware' },
    categorySlug: 'custom',
    brandSlug: undefined,
    description:
      'Acid-etched and laser-engraved glassware bearing your signature — for the room that earns its glass.',
    image: {
      url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=900&q=80',
    },
    order: 2,
  },
];

/* =============================================================
   ABOUT PAGE — sourced from isrthailand.com/about-us
   Original copy elevated to match the Dior-style tone.
   ============================================================= */
export const fallbackAbout: AboutContent = {
  eyebrow: 'About ISR · Since 2003',
  headline:
    'A house of *hospitality,* in dialogue with the world\'s great maisons.',
  introBody:
    'For more than two decades, ISR (Thailand) has equipped Thailand\'s most celebrated hotels and restaurants with thoughtfully curated tableware, glassware, and bespoke pieces — sourced from the houses that define their craft, and finished in our Bangkok atelier.',
  introImage: {
    url: 'https://isrthailand.com/wp-content/uploads/2025/06/Hotelsolution.jpg',
  },
  storyHeading: 'Founded to *elevate* the everyday of hospitality.',
  showroomHeading: 'The *Bangkok* Showroom',
  showroomBody:
    'Our showroom in Samut Prakan is open to hospitality professionals by appointment — a curated space where porcelain, crystal, and silver service can be experienced in the way they will be lived with.',
  showroomGallery: [
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/A1A02773-2-scaled.jpg',
      alt: 'ISR Bangkok Showroom — porcelain display',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/A1A02775-1-scaled.jpg',
      alt: 'ISR Bangkok Showroom — table setting',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/A1A02944-1-scaled.jpg',
      alt: 'ISR Bangkok Showroom — vignette',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/A1A02955-1-scaled.jpg',
      alt: 'ISR Bangkok Showroom — service detail',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/A1A02780-1-scaled.jpg',
      alt: 'ISR Bangkok Showroom — display',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/Hotelsolution-2.jpg',
      alt: 'ISR Bangkok Showroom — overview',
    },
  ],
  momentsHeading: 'Recent *Moments*',
  momentsGallery: [
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/LINE_ALBUM_ISR-New-Showroom-2024_241112_2-2.jpg',
      caption: 'New Showroom Launch · Bangkok 2024',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/LINE_ALBUM_ISR-New-Showroom-2024_241112_3-3.jpg',
      caption: 'New Showroom Launch · Bangkok 2024',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/LINE_ALBUM_ISR-Event-6.11.24_241112_5-2.jpg',
      caption: 'ISR Hospitality Event · November 2024',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/LINE_ALBUM_Thaifex-2025-Day1_250311_1.jpg',
      caption: 'THAIFEX-Anuga Asia 2025',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/LINE_ALBUM_Thaifex-2025-Day1_250311_5.jpg',
      caption: 'THAIFEX-Anuga Asia 2025',
    },
    {
      url: 'https://isrthailand.com/wp-content/uploads/2025/06/LINE_ALBUM_Thaifex-2025-Day1_250311_12.jpg',
      caption: 'THAIFEX-Anuga Asia 2025',
    },
  ],
  stats: [
    { value: '20+', label: 'Years of Practice' },
    { value: '11', label: 'Maisons Represented' },
    { value: '100+', label: 'Hospitality Partners' },
    { value: '3', label: 'Continents Sourced' },
  ],
  ctaHeading: 'Begin a *conversation.*',
  ctaBody:
    'Speak with our team about your project, request our catalogue, or arrange a private showroom visit in Bangkok.',
};

export const fallbackHomepage: HomepageData = {
  settings: fallbackSiteSettings,
  hero: fallbackHero,
  solutions: fallbackSolutions,
  projects: fallbackProjects,
  categories: fallbackCategories.slice(0, 4),
  brands: fallbackBrands,
};

/**
 * Helper: get a category by slug from the fallback set.
 */
export function fallbackCategoryBySlug(slug: string): Category | undefined {
  return fallbackCategories.find((c) => c.slug?.current === slug);
}

/**
 * Helper: get all products for a category from the fallback set.
 */
export function fallbackProductsByCategory(slug: string): Product[] {
  return fallbackProducts
    .filter((p) => p.categorySlug === slug)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

/**
 * Helper: get a single product by category slug + product slug.
 */
export function fallbackProductBySlug(
  categorySlug: string,
  productSlug: string
): Product | undefined {
  return fallbackProducts.find(
    (p) => p.categorySlug === categorySlug && p.slug?.current === productSlug
  );
}

/**
 * Helper: lookup brand by slug from fallback list (used for product detail).
 */
export function fallbackBrandBySlug(slug: string | undefined): Brand | undefined {
  if (!slug) return undefined;
  return fallbackBrands.find((b) => b.slug?.current === slug);
}
