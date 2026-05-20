# Digital Garden of Andrew Weisbeck

A personal digital garden built with Astro, Alpine.js, and TailwindCSS — deployed on Netlify.

## What is a Digital Garden?

Unlike a traditional blog with reverse-chronological posts, a digital garden is a living collection of interconnected ideas, notes, and writing that can evolve over time. This site serves as Andrew Weisbeck's public notebook and creative workspace.

## Key Technologies

- **[Astro](https://astro.build)** — Static site framework with component islands
- **[Alpine.js](https://alpinejs.dev)** — Lightweight JavaScript for interactivity
- **[TailwindCSS](https://tailwindcss.com)** — Utility-first CSS framework
- **[Netlify](https://netlify.com)** — Hosting and deployment platform

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, featured posts, journal entries, newsletter |
| About | `/about` | Bio, skills, timeline, experience |
| Blog | `/blog` | Posts with filters by year, tag, and category |
| Journal | `/journal` | Personal journal entries |
| Notes | `/notes` | Categorized notes with subcategory dropdowns |
| Resources | `/resources` | Curated links and tools |
| Tags | `/tags` | All content tags |
| Categories | `/categories` | Content by category |
| Support | `/support` | Buy Me a Coffee, Ko-fi, Patreon, contact form |

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

## Building for Production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/     # Reusable Astro components
  data/           # Content data (posts, journal entries, etc.)
  layouts/        # Page layouts
  pages/          # File-based routing
  styles/         # Global CSS
public/           # Static assets
```
