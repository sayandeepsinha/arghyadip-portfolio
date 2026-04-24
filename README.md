# Solo Designer Portfolio

A modern, brutalist-inspired portfolio built with Next.js, Tailwind CSS, and Sanity CMS.

## Setting Up Your CMS (Sanity)

This portfolio is fully dynamic! All your projects, stats, experience, workflow steps, and homepage text can be edited directly from your own CMS dashboard. Follow these steps to connect the site to your Sanity account:

### Step 1: Create a Sanity Project
1. Go to [Sanity.io](https://www.sanity.io/) and create a free account.
2. In your terminal (in this project's root folder), run:
   ```bash
   npx sanity init
   ```
3. Follow the prompts to log in and create a new project. You don't need to choose a template (we already built the schemas for you in `src/sanity/schemaTypes`).
4. Note your **Project ID** and **Dataset** (usually `production`).

### Step 2: Add Environment Variables
1. Create a file named `.env.local` in the root folder of this project.
2. Add your Sanity credentials to it:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID="your-project-id-here"
   NEXT_PUBLIC_SANITY_DATASET="production"
   ```

### Step 3: Configure CORS
To allow your website to talk to Sanity:
1. Go to your project on the [Sanity Manage Dashboard](https://www.sanity.io/manage).
2. Click on the **API** tab.
3. Under **CORS Origins**, click **Add CORS origin**.
4. Add `http://localhost:3000` (check the box for "Allow credentials").
5. When you deploy your site, remember to add your production URL (e.g., `https://my-portfolio.vercel.app`) here too!

### Step 4: Add Your Content!
1. Start your local server: `npm run dev`
2. Open your browser and go to [http://localhost:3000/studio](http://localhost:3000/studio).
3. Log in. You are now in your CMS!
4. **Important**: Create and publish your content here. 
   - Add a `Profile` document to update your stats.
   - Add `Service` documents to create the Workflow process steps.
   - Add `Project` documents to populate your portfolio grids.

Once you hit "Publish" in the studio, your frontend will automatically update!

---

## Standard Next.js Getting Started

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

First, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
