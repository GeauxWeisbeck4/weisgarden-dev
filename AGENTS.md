# AGENTS.md — Digital Garden Architecture

## Overview

This is a static Astro site (no SSR) using Alpine.js for client-side interactivity and TailwindCSS for styling. Deployed on Netlify.

## Key Directories

```
src/
  components/
    Sidebar.astro        # Fixed sidebar with profile, nav, social links
    SocialIcon.astro     # SVG social media icons by name
    Footer.astro         # Site footer
    PageHero.astro       # Reusable hero banner component
    NewsletterSignup.astro  # Alpine.js-powered newsletter form

  data/
    content.ts           # All sample content data (posts, journal entries, tags, categories, notes)

  layouts/
    BaseLayout.astro     # Root layout — imports Sidebar, Footer, web fonts

  pages/
    index.astro          # Home page
    about.astro          # About page with skills, timeline, experience
    resources.astro      # Resources page
    support.astro        # Support/donations page with contact form
    blog/
      index.astro        # Blog listing with Alpine.js filters
      [slug].astro       # Individual blog post page
    journal/
      index.astro        # Journal entry grid
      [slug].astro       # Individual journal entry
    notes/
      index.astro        # Notes catalog with accordion subcategories
    tags/
      index.astro        # Tag cloud
      [tag].astro        # Posts by tag
    categories/
      index.astro        # Category grid
      [slug].astro       # Posts by category

  entrypoint.ts          # Alpine.js entrypoint for global plugins/stores
  styles/
    global.css           # Tailwind imports + base styles

public/
  favicon.svg            # Site favicon
```

## Color System (Tailwind theme)

Custom color palettes defined in `tailwind.config.mjs`:
- `garden` — greens (primary accent)
- `moss` — muted olive greens (backgrounds, text)
- `earth` — warm browns (secondary accents)

## Interactivity Pattern

All client-side interactivity uses Alpine.js with `x-data`, `x-show`, `x-for`, `x-model`, and `@click`. No React, Vue, or other JS frameworks. Alpine is loaded via `@astrojs/alpinejs` integration.

## Content Data

All content is currently stored as static TypeScript data in `src/data/content.ts`. In production, this should be replaced with Astro content collections using Markdown/MDX files in `src/content/`.

## Static Route Generation

Dynamic pages (`[slug].astro`, `[tag].astro`, etc.) use `getStaticPaths()` to pre-render all routes at build time. The `output: 'static'` mode means no server-side rendering.

## Non-obvious Decisions

- The sidebar uses two separate Alpine `x-data` components: one for the sidebar open/close state, one for the mobile overlay. They communicate via `$dispatch('toggle-sidebar')` window events.
- The blog filter page embeds all post data as inline JSON in the `x-data` attribute to avoid any server-side fetching.
- `SocialIcon.astro` uses Astro's conditional rendering (`{name === 'GitHub' && <svg.../>}`) rather than a lookup map because Astro cannot dynamically import SVGs by string variable.
