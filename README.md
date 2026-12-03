# Aamir Iqbal

Personal portfolio for Aamir Iqbal, a full-stack developer in Swat, Pakistan. The home page introduces three featured projects and links to the complete ten-project archive at `/work.html`. Both pages work with JavaScript disabled.

## Local preview

Run `npm ci` and `npm run dev`. To verify the production build, run `npm run build` and then `npm test`. The browser tests use Chrome and start a production preview on port 4188.

The project artwork is sourced from Aamir’s public posts and product pages. It is served locally from `public/portfolio`. Bricolage Grotesque and Hanken Grotesk are bundled with their licences. The hero entrance, interaction layer and portrait effect use modules from the Design Taste Frontend skill.

Run `node scripts/generate-brand-assets.mjs` to regenerate the social preview and icons.

## SEO maintenance

The visible project articles in `work.html` and notes in `index.html` are the source for structured data, the image sitemap, RSS, and the optional AI-readable text files. Edit those pages first. Set page titles, descriptions, identity details and the substantive content update date in `scripts/sync-seo.mjs`, then run `npm run seo:sync`. `npm run build` also runs the generator; `npm run seo:check` detects stale generated files without changing them. Root crawler files are mirrored into `public/` for Vite.

Keep three featured projects on the homepage and ten in the archive. Project IDs are public permalinks: preserve them when changing descriptions. The generator uses the existing `.project-description`, `.project-category`, `.project-links`, `.note-detail` and `.note-body` selectors. New responsive image candidates must exist in `public/portfolio` and appear in the image’s `srcset`; keep its original available for the sitemap and structured data.

The canonical host is `https://aamir404tech.vercel.app`. Vercel redirects `/index.html` to `/` and the `/work` aliases to `/work.html`. Hashed build assets are cached immutably; unversioned motion modules revalidate. Preview tests cover content and security headers; production redirect behavior must be checked after deployment.

See [SEO-REPORT.md](./SEO-REPORT.md) for the audit, all 13 SEO skill assessments, measurements and the next 90 days of priorities.
