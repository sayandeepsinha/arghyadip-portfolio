import { defineField, defineType } from 'sanity'

export const skillType = defineType({
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Design', value: 'design' },
          { title: 'Tools', value: 'tools' },
          { title: 'Software', value: 'software' },
        ],
      },
    }),
    defineField({
      name: 'icon',
      title: 'Icon or Logo',
      type: 'image',
    }),
    defineField({
      name: 'organization',
      title: 'Organization',
      type: 'string',
      description: 'Optional, e.g., Arena Animation',
    }),
  ],
})
