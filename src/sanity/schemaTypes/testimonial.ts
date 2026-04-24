import { defineField, defineType } from 'sanity'

export const testimonialType = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Client Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Client Role/Company',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Client Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'feedback',
      title: 'Feedback',
      type: 'text',
      validation: (rule) => rule.required(),
    }),

  ],
})
