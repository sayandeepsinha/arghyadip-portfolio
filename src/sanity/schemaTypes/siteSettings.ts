import { defineField, defineType } from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Site Title',
      type: 'string',
      description: 'Used for SEO and browser tabs.',
    }),
    
    // HERO SECTION
    defineField({
      name: 'heroTag',
      title: 'Hero Tag',
      type: 'string',
      description: 'e.g. Freelance Graphic Designer',
      group: 'hero',
    }),
    defineField({
      name: 'heroHeadline1',
      title: 'Hero Headline (Top Line - Gray)',
      type: 'string',
      description: 'e.g. Creative',
      group: 'hero',
    }),
    defineField({
      name: 'heroHeadline2',
      title: 'Hero Headline (Middle Line - Black)',
      type: 'string',
      description: 'e.g. Graphic Design',
      group: 'hero',
    }),
    defineField({
      name: 'heroHeadline3',
      title: 'Hero Headline (Bottom Line - Gray)',
      type: 'string',
      description: 'e.g. Portfolio',
      group: 'hero',
    }),
    defineField({
      name: 'heroSubheadline',
      title: 'Hero Subheadline',
      type: 'text',
      group: 'hero',
    }),
  ],
  groups: [
    { name: 'hero', title: 'Hero Section' },
  ],
})
