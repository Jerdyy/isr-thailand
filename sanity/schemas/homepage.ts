import { defineField, defineType } from 'sanity';

export const homepage = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Hero Eyebrow',
      type: 'string',
      initialValue: 'ISR Thailand · Since 2003',
    }),
    defineField({
      name: 'headline',
      title: 'Hero Headline',
      type: 'text',
      rows: 2,
      description:
        'Use *italic* asterisks to mark words that should appear italic.',
      initialValue: 'In the *quiet details,* a guest is moved.',
    }),
    defineField({
      name: 'subhead',
      title: 'Hero Sub-headline',
      type: 'text',
      rows: 3,
      initialValue:
        "Tableware, glassware, and bespoke pieces — sourced and crafted for hotels and restaurants that hold every detail sacred.",
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'statementHeading',
      title: 'Brand Statement Heading',
      type: 'text',
      rows: 4,
      initialValue:
        'A *design-led* hospitality solution provider — partnering with brands that define *refinement*, taste, and the unforgettable guest experience.',
    }),
    defineField({
      name: 'statementBody',
      title: 'Brand Statement Body',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'sustainabilityHeading',
      title: 'Sustainability Section Heading',
      type: 'text',
      rows: 2,
      initialValue: 'Hospitality with a *lighter footprint*',
    }),
    defineField({
      name: 'sustainabilityBody',
      title: 'Sustainability Section Body',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'sustainabilityImage',
      title: 'Sustainability Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'text',
      rows: 2,
      initialValue: 'Let us shape an *experience* worthy of your guests.',
    }),
    defineField({
      name: 'ctaBody',
      title: 'CTA Body',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: { prepare: () => ({ title: 'Homepage Content' }) },
});
