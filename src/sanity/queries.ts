import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0]{
    title,
    tagline,
    address,
    email,
    phones,
    lineUrl,
    socialLinks,
    languages
  }
`;

export const homepageQuery = groq`{
  "settings": *[_type == "siteSettings"][0]{
    title, tagline, address, email, phones, lineUrl
  },
  "hero": *[_type == "homepage"][0]{
    eyebrow, headline, subhead,
    "heroImage": heroImage.asset->{url, metadata}
  },
  "solutions": *[_type == "solution"] | order(order asc){
    _id, title, description, slug,
    "image": image.asset->{url, metadata}
  },
  "projects": *[_type == "project"] | order(year desc)[0..3]{
    _id, name, location, year, slug,
    "image": coverImage.asset->{url, metadata}
  },
  "categories": *[_type == "category"] | order(order asc)[0..3]{
    _id, title, label, slug,
    "image": image.asset->{url, metadata}
  },
  "brands": *[_type == "brand"] | order(order asc){
    _id, name,
    "logo": logo.asset->{url, metadata}
  }
}`;

export const allCategoriesQuery = groq`
  *[_type == "category"] | order(order asc){
    _id, title, label, slug, description,
    "image": image.asset->{url, metadata},
    order
  }
`;

export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0]{
    _id, title, label, slug, description,
    "image": image.asset->{url, metadata},
    order
  }
`;

export const productsByCategoryQuery = groq`
  *[_type == "product" && category->slug.current == $slug] | order(order asc){
    _id, name, slug, description,
    "image": image.asset->{url, metadata},
    "category": category->{title, "slug": slug},
    "brand": brand->{name, "slug": slug}
  }
`;

export const productBySlugQuery = groq`
  *[_type == "product" && slug.current == $productSlug
    && category->slug.current == $categorySlug][0]{
    _id, name, slug, description, body, specs,
    "image": image.asset->{url, metadata},
    "gallery": gallery[]{ "url": asset->url, "alt": alt },
    "category": category->{title, "slug": slug},
    "brand": brand->{name, "slug": slug}
  }
`;

export const allProductSlugsQuery = groq`
  *[_type == "product"]{
    "category": category->slug.current,
    "product": slug.current
  }
`;

export const aboutPageQuery = groq`
  *[_type == "aboutPage"][0]{
    eyebrow, headline, introBody, storyHeading, storyBody,
    "introImage": introImage.asset->{url, metadata},
    stats,
    showroomHeading, showroomBody,
    "showroomGallery": showroomGallery[]{
      "url": asset->url, alt
    },
    momentsHeading,
    "momentsGallery": momentsGallery[]{
      "url": asset->url, alt, caption
    },
    ctaHeading, ctaBody
  }
`;

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0]{
    name, location, year, description, body,
    "coverImage": coverImage.asset->{url, metadata},
    "gallery": gallery[]{ "url": asset->url, "alt": alt }
  }
`;
