import { defineField, defineType } from 'sanity';

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Page Eyebrow',
      type: 'string',
      initialValue: 'About ISR · Since 2003',
    }),
    defineField({
      name: 'headline',
      title: 'Page Headline',
      type: 'text',
      rows: 2,
      description: 'Use *italic* asterisks to mark words for italic emphasis.',
      initialValue: 'A house of *hospitality,* in dialogue with the world\'s great maisons.',
    }),
    defineField({
      name: 'introBody',
      title: 'Intro Body',
      type: 'text',
      rows: 6,
    }),
    defineField({
      name: 'introImage',
      title: 'Intro / Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'storyHeading',
      title: 'Story Section Heading',
      type: 'text',
      rows: 2,
      initialValue: 'Founded to *elevate* the everyday of hospitality.',
    }),
    defineField({
      name: 'storyBody',
      title: 'Story Section Body',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'stats',
      title: 'Stats Strip',
      description: 'Numbers shown beneath the story (e.g. years, maisons, projects).',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'value', type: 'string', title: 'Value' },
            { name: 'label', type: 'string', title: 'Label' },
          ],
        },
      ],
    }),
    defineField({
      name: 'showroomHeading',
      title: 'Showroom Section Heading',
      type: 'text',
      rows: 2,
      initialValue: 'The *Bangkok* Showroom',
    }),
    defineField({
      name: 'showroomBody',
      title: 'Showroom Section Body',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'showroomGallery',
      title: 'Showroom Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', type: 'string', title: 'Alt Text' }],
        },
      ],
    }),
    defineField({
      name: 'momentsHeading',
      title: 'Recent Moments Heading',
      type: 'text',
      rows: 2,
      initialValue: 'Recent *Moments*',
    }),
    defineField({
      name: 'momentsGallery',
      title: 'Recent Moments Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', type: 'string', title: 'Alt Text' },
            { name: 'caption', type: 'string', title: 'Caption' },
          ],
        },
      ],
    }),
    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'text',
      rows: 2,
      initialValue: 'Begin a *conversation.*',
    }),
    defineField({
      name: 'ctaBody',
      title: 'CTA Body',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: { prepare: () => ({ title: 'About Page' }) },
});
