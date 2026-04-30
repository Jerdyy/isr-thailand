import { defineField, defineType } from 'sanity';

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'heroBlock',
          title: 'Hero',
          fields: [
            { name: 'eyebrow', type: 'string', title: 'Eyebrow' },
            { name: 'headline', type: 'text', rows: 2, title: 'Headline' },
            { name: 'subhead', type: 'text', rows: 3, title: 'Subhead' },
            {
              name: 'image',
              type: 'image',
              title: 'Image',
              options: { hotspot: true },
            },
          ],
        },
        {
          type: 'object',
          name: 'richTextBlock',
          title: 'Rich Text',
          fields: [{ name: 'body', type: 'array', of: [{ type: 'block' }] }],
        },
        {
          type: 'object',
          name: 'imageTextBlock',
          title: 'Image + Text',
          fields: [
            { name: 'heading', type: 'text', rows: 2, title: 'Heading' },
            { name: 'body', type: 'array', of: [{ type: 'block' }] },
            {
              name: 'image',
              type: 'image',
              title: 'Image',
              options: { hotspot: true },
            },
            {
              name: 'imagePosition',
              type: 'string',
              title: 'Image Position',
              options: { list: ['left', 'right'] },
              initialValue: 'left',
            },
          ],
        },
        {
          type: 'object',
          name: 'galleryBlock',
          title: 'Gallery',
          fields: [
            {
              name: 'images',
              type: 'array',
              of: [{ type: 'image', options: { hotspot: true } }],
            },
          ],
        },
      ],
    }),
  ],
});
