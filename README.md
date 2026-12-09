# Aamir Iqbal

Personal portfolio for Aamir Iqbal, a full-stack developer in Swat, Pakistan. The home page opens with an interactive Three.js project globe, introduces three featured projects and links to the complete project archive at `/work.html`. Both pages work with JavaScript disabled.

## Local preview

Run `npm ci` and `npm run dev`. To verify the production build, run `npm run build` and then `npm test`. The browser tests use Chrome and start a production preview on port 4188.

The project artwork is sourced from Aamir’s public posts and product pages. It is served locally from `public/portfolio`. Bricolage Grotesque and Hanken Grotesk are bundled with their licences. The hero entrance, interaction layer and portrait effect use modules from the Design Taste Frontend skill.

The globe modules live in `atlas/`. The SEO sync generates `atlas/projects.json` from the archive cards. Globe artwork and its static fallback are served from `public/portfolio/`. See [DESIGN.md](./DESIGN.md) for the reference and interaction design.

Run `node scripts/generate-brand-assets.mjs` to regenerate the social preview and icons.

## SEO maintenance

The visible project articles in `work.html` and notes in `index.html` are the source for structured data, the image sitemap, RSS, and the optional AI-readable text files. Edit those pages first. Set page titles, descriptions, identity details and the substantive content update date in `scripts/sync-seo.mjs`, then run `npm run seo:sync`. `npm run build` also runs the generator; `npm run seo:check` detects stale generated files without changing them. Root crawler files are mirrored into `public/` for Vite.

Keep three featured projects on the homepage and list every project in the archive. Project IDs are public permalinks: preserve them when changing descriptions. The generator uses the existing `.project-description`, `.project-category`, `.project-links`, `.note-detail` and `.note-body` selectors. New responsive image candidates must exist in `public/portfolio` and appear in the image’s `srcset`; keep its original available for the sitemap and structured data.

The canonical host is `https://aamir404tech.vercel.app`. Vercel redirects `/index.html` to `/` and the `/work` aliases to `/work.html`. Hashed build assets are cached immutably; unversioned motion modules revalidate. Preview tests cover content and security headers; production redirect behavior must be checked after deployment.

The three project stories and the WooCommerce engineering article are authored in `content/stories.mjs`. `scripts/render-stories.mjs` supplies their shared layout; `seo:sync` renders the final HTML and all six pages’ metadata together. Edit that source rather than the generated files in `projects/` and `notes/`. `seo:check` also detects changes to story content that have not been regenerated.

Google and Bing ownership tags are included in the homepage through `scripts/sync-seo.mjs`; keep them in place. The sitemap is submitted to both services. The retired `/work/madzvisa` URL redirects to the current archive so visitors from historical links have a useful destination.

See [SEO-REPORT.md](./SEO-REPORT.md) for the original audit and [SEO-IMPLEMENTATION.md](./SEO-IMPLEMENTATION.md) for execution of the 90-day plan. Search Console exports and enquiry records belong in ignored `qa/growth/`, not in the public repository.
