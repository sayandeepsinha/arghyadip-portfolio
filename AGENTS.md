# Project Overview: Dynamic Portfolio CMS

This document is intended for AI agents or developers picking up this project. It provides a comprehensive overview of the architecture, design patterns, and current state of the application.

## Core Architecture
- **Framework:** Next.js (App Router, currently v16.2.4 with Turbopack)
- **Styling:** Tailwind CSS (using the new v4 `@theme` system) + Framer Motion for animations.
- **CMS:** Sanity.io embedded directly into the Next.js app via `next-sanity` and `next-sanity/studio` at the `/studio` route.

## Design System & Aesthetic
The site employs a **Brutalist / Neo-Brutalist Aesthetic**.
- **Key Visual Elements:** High contrast, solid black borders (`border border-black`), sharp and rounded geometric shapes, and distinct drop shadows without blur.
- **Custom Utility Classes:** 
  - `shadow-offset`: Creates the classic brutalist solid block shadow (e.g., `4px 4px 0px 0px rgba(0,0,0,1)`).
  - `shadow-offset-hover`: Often used to remove the shadow and translate the element down/right to simulate a physical button press.
- **Animations:** 
  - Smooth infinite scroll marquee for the Skills section (`animate-marquee` defined in `globals.css` with a 40s duration).
  - Sticky vertical scrolling for the Design Process section (using `position: sticky` and large `marginBottom` to make cards stack over each other like folders).
  - Custom "Eye" cursor interaction when hovering over portfolio project thumbnails.

## CMS Strategy: "Placeholder Logic"
The entire site is heavily data-driven via Sanity. A core principle of this project is the **Placeholder Strategy**:
- If data is missing in the CMS, the frontend components *do not break or disappear entirely*. Instead, they render stylized `[ Placeholder ]` blocks or instructions (e.g., "Please add your real data in the Sanity Studio").
- Once real data is entered into the CMS and published, it instantly overrides the placeholders on the live site.
- This applies to Footers, Blog entries, Projects, Services, and FAQs.

## Sanity Schema Breakdown (`src/sanity/schemaTypes/`)
1. **`siteSettings.ts`**: Global configuration. Hero text (Headline 1, 2, 3), small taglines, and floating images.
2. **`profile.ts`**: Centralized user identity. Name, Bio, Stats (e.g., "10+ Projects"), and a dynamic array of Social Links (which power the Footer).
3. **`project.ts`**: Portfolio items. Includes Title, Description, Cover Image, Gallery, and Link.
4. **`skill.ts`**: Powers the marquee carousel. Skill Name and an Icon image.
5. **`service.ts`**: Powers the "Creative Design Services We Offer" section. Title and Description.
6. **`faq.ts`**: Powers the common questions accordion.
7. **`testimonial.ts`**: Client reviews and images.
8. **`post.ts`**: Blog entries.

*Note: The "Step-By-Step Design Process" is currently **hardcoded** in `ProcessSection.tsx` to maintain its highly specific sticky-stacking design.*

## File Structure Highlights
- `src/app/page.tsx`: The main landing page. Aggregates data from Sanity and passes it to the respective section components.
- `src/components/home/`: Contains all the individual UI blocks (`HeroSection`, `SkillsCarousel`, `ServicesSection`, `ProcessSection`, `ProjectsSection`, `FaqSection`, `ContactSection`).
- `src/components/layout/Footer.tsx`: Pulls social links dynamically from the `profile` schema.
- `src/sanity/lib/queries.ts`: Contains all the GROQ queries. **CRITICAL:** If you add a new field to a schema, you *must* expose it in these queries for the frontend to receive it.
- `src/app/globals.css`: Contains the Tailwind `@theme` directives and custom `@keyframes` for the marquee.

## Current State & Next Steps
- The platform is structurally complete, fully responsive, and the Sanity Studio is fully integrated.
- **To do (if requested by User):** 
  - The `/blog` subpage architecture is in place, but individual blog post routing/details pages (`/blog/[slug]`) might need final refinement depending on user requirements.
  - Replace placeholders with actual data via `/studio`.
  - Deployment configuration (ensuring CORS domains are added to the Sanity project dashboard).

## Rules for Agents
1. **Maintain the Aesthetic:** Do not remove the brutalist borders or `shadow-offset` utilities unless explicitly asked.
2. **Respect the Placeholders:** When adding new dynamic sections, always include fallback placeholder arrays/data so the UI doesn't look empty before the user populates the CMS.
3. **Verify Queries:** Always double-check `queries.ts` when modifying Sanity schemas.
