import { defineField, defineType } from 'sanity'

export const aboutType = defineType({
  name: 'about',
  title: 'About',
  type: 'document',
  fields: [
    defineField({
      name: 'aboutHeadline',
      title: 'About Headline',
      type: 'string',
      initialValue: 'The Story Behind My Designs',
    }),
    defineField({
      name: 'aboutImage',
      title: 'About Section Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'aboutText',
      title: 'About Text',
      type: 'text',
      initialValue: 'I help brands grow through thoughtful and effective design. My approach combines creativity, clarity, and strategy to create digital experiences that work.',
    }),
    defineField({
      name: 'aboutBullets',
      title: 'About Bullets',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: [
        'Strategic and creative design',
        'Clear and professional layouts',
        'Built for real business needs'
      ],
    }),

    // FLOATING TEXT SECTION (Moved from Site Settings)
    defineField({
      name: 'floatingText1',
      title: 'Floating Text (Part 1)',
      type: 'string',
      description: 'Text before the first floating image.',
      initialValue: 'Design portfolio for modern brands',
      group: 'floatingText',
    }),
    defineField({
      name: 'floatingImage1',
      title: 'First Floating Image',
      type: 'image',
      options: { hotspot: true },
      group: 'floatingText',
    }),
    defineField({
      name: 'floatingText2',
      title: 'Floating Text (Part 2)',
      type: 'string',
      description: 'Text between the two floating images.',
      initialValue: 'With 2+ years of hands-on experience and a strong passion for simple, bold visuals',
      group: 'floatingText',
    }),
    defineField({
      name: 'floatingImage2',
      title: 'Second Floating Image',
      type: 'image',
      options: { hotspot: true },
      group: 'floatingText',
    }),
  ],
  groups: [
    { name: 'floatingText', title: 'Floating Text Section' },
  ],
})
