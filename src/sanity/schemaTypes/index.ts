import { type SchemaTypeDefinition } from 'sanity'
import { profileType } from './profile'
import { projectType } from './project'
import { skillType } from './skill'
import { serviceType } from './service'
import { testimonialType } from './testimonial'
import { blogType } from './blog'
import { faqType } from './faq'
import { siteSettingsType } from './siteSettings'
import { aboutType } from './about'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    profileType,
    projectType,
    skillType,
    serviceType,
    testimonialType,
    blogType,
    faqType,
    siteSettingsType,
    aboutType,
  ],
}
