# cmmdr.studio

Portfolio site of Charmyne Mamador — information design, data visualization, geospatial products and mapping communities.

Nuxt 3 + Vuetify 3, statically generated. Live at <https://cmmdr.studio>.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Build the static site:

```bash
npm run generate   # writes .output/public (+ sitemap.xml)
npm run preview    # serve the generated site locally
```

Publishing to the live site (`gh-pages` branch, custom domain via `public/CNAME`):

```bash
git add -A && git commit -m "..."   # push-dir refuses to run on a dirty tree
npm run generate && npm run deploy
```

`public/.nojekyll` must stay in the repo — GitHub Pages runs Jekyll, which hides the `_nuxt` folder without it, and the site loads unstyled. A GitHub Action that deploys on push is planned; until then use the commands above.

## Where content lives

All content is plain JS in `data/`, images in `public/images/`.

| File | What it holds |
| --- | --- |
| `data/portfolio.js` | Every project card: title, description, date, source, link, image |
| `data/about.js` | About page: roles, work items, education, publications |
| `data/blog.js` | Blog/community posts shown on `/blog` |
| `data/dataStories.js` | Cards on `/data-stories` (placeholders until published) |
| `data/datasets.js` | Cards on `/datasets` (placeholders until published) |
| `data/products.js` | Cards on `/product` (placeholders until published) |

Pages are in `pages/`, shared pieces in `components/`.

### Add a project

1. Put the cover image in `public/images/portfolio/` (or `public/images/portfolio/projects/`).
2. Add an entry to `data/portfolio.js` under `dataViz`, `product` or `gisDev`:

   ```js
   {
     src: "/images/portfolio/my-project.jpg",
     title: "My project",
     desc: "One or two sentences shown on the card and the Projects page.",
     data: "Data source / client",
     date: "January 2026",
     page: "/my-project"   // must match a page in pages/
   }
   ```

   The first `dataViz` entry is featured on the home page, the rest fill the grid.

3. Add the page, e.g. `pages/my-project.vue`, and set its title/description:

   ```vue
   <template>
     <v-container class="pt-10">
       <h1 class="text-h1">{{ title }}</h1>
       <p>...</p>
     </v-container>
   </template>

   <script setup>
   useHead({ title: "My project" });
   const title = "My project";
   </script>
   ```

### Add a blog post

Add an entry to `data/blog.js` and a matching page under `pages/content/`. The newest entry is the featured post.

## Notes

- Images are served from `public/` (not bundled), so reference them as `/images/...`.
- Per-page `<title>`/description come from `useHead` in each page; the site name suffix is set once in `nuxt.config.ts`.
- Theme colours and DM Sans live in `nuxt.config.ts` / `assets/settings.scss`.
