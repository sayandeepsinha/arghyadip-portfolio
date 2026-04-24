import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0] {
  ...
}`;

export const aboutQuery = groq`*[_type == "about"][0] {
  ...,
  "aboutImageUrl": aboutImage.asset->url,
  "floatingImage1Url": floatingImage1.asset->url,
  "floatingImage2Url": floatingImage2.asset->url
}`;

export const profileQuery = groq`*[_type == "profile"][0] {
  ...,
  "imageUrl": image.asset->url
}`;

export const projectsQuery = groq`*[_type == "project"] | order(date desc) {
  ...,
  "coverImageUrl": coverImage.asset->url
}`;

export const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0] {
  ...,
  "coverImageUrl": coverImage.asset->url,
  "galleryUrls": gallery[].asset->url
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] {
  ...,
  "imageUrl": image.asset->url
}`;

export const servicesQuery = groq`*[_type == "service"]`;

export const skillsQuery = groq`*[_type == "skill"] {
  ...,
  "iconUrl": icon.asset->url
}`;

export const postsQuery = groq`*[_type == "blog"] | order(publishedAt desc) {
  ...,
  "mainImageUrl": mainImage.asset->url
}`;

export const faqQuery = groq`*[_type == "faq"]`;
