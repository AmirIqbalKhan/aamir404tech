# Aamir Iqbal portfolio — SEO implementation and audit

Reviewed December 2, 2026 (America/Los_Angeles). Scope: the public [homepage](https://aamir404tech.vercel.app/) and [ten-project archive](https://aamir404tech.vercel.app/work.html). Baseline deployment: `14d33b7`.

**Follow-up:** the 90-day plan has since been executed for the work possible immediately. See [SEO-IMPLEMENTATION.md](./SEO-IMPLEMENTATION.md) for verified search ownership, sitemap submission, the four new content pages and measurement status. The two-page audit below records the earlier baseline.

The portfolio now presents a consistent personal identity, crawlable project relationships, complete page-specific sharing metadata and responsive artwork. Three featured projects and all ten archive entries are preserved. Every installed SEO skill was applied through implementation or a documented applicability assessment below.

## 1. seo — overall approach

This is a personal developer portfolio, with hiring and collaboration intent. Its identity is **Aamir Iqbal**, a full-stack developer based in Swat, Pakistan. 404 Tech remains a factual affiliation, not the site’s primary name. Public GitHub and LinkedIn profiles connect that identity to the work. UET Peshawar is an affiliation/education reference; no completed degree or alumni claim was added.

Use the homepage for identity and capabilities, the archive for project evidence, and direct email for contact. No storefront, product pricing, reviews, awards or client outcome numbers were invented. LocalBusiness and Product markup are not appropriate substitutes for the person and creative-work entities used here.

## 2. seo-audit — findings and resolution

| Priority | Finding | Resolution |
| --- | --- | --- |
| High | `/index.html` served a duplicate homepage | Permanent redirect to `/`; canonical and sitemap agree |
| Medium | Schema lacked a site-name entity and explicit project list relationships | Added WebSite, stable project IDs and an ordered archive ItemList |
| Medium | The archive’s lead image was lazy-loaded | Made it eager with high fetch priority; one high-priority image per page |
| Medium | Large artwork downloaded for small rendered images | Added 15 WebP variants across eight projects with responsive selection |
| Medium | Featured project names led readers only to external evidence | Linked titles to their archive sections; added contextual project links in biography and notes |
| Medium | Twitter metadata was incomplete | Added page-specific title, description, image and image alternative text |
| Low | Feed entries had no readable content | Generated descriptions from all seven visible engineering notes |
| Low | Crawl files could drift from the portfolio | Added deterministic build-time synchronization and a check command |
| Low | Unversioned motion files had immutable caching | Made those files revalidate while retaining immutable hashed assets |

No crawl-blocking robots directive, noindex tag, missing canonical, mobile overflow or client-rendering dependency was found on either canonical page. Unknown URLs returned 404 at baseline. Lab SEO scores were already 100; the fixes address issues beyond Lighthouse’s basic SEO checklist.

## 3. seo-page — page-level optimization

| Page | Title | Primary search intent |
| --- | --- | --- |
| `/` | Aamir Iqbal \| Full-Stack Developer in Swat, Pakistan | Find Aamir, understand his work, make contact |
| `/work.html` | Web, Mobile & AI Projects \| Aamir Iqbal | Evaluate projects and supporting evidence |

Both pages have a unique description, one H1, an absolute self-canonical, author metadata, consistent Open Graph/Twitter information and `max-image-preview:large`. The archive explains that it contains shipped work, demos and concepts. A visible breadcrumb matches its structured data. Project links use descriptive names and preserve the existing demo/repository links.

## 4. seo-technical — crawlability, rendering and performance

The initial response includes the headings, biography, all project text and JSON-LD. Navigation and native engineering-note disclosures work without JavaScript. Both pages use HTTPS, mobile viewport metadata and security headers. The existing HTTP-to-HTTPS redirect and HSTS remain in place.

Vercel configuration consolidates `/index.html` into `/` and routes `/work` and `/work/` to `/work.html`. Query-string variants retain the canonical base URL. Permanent redirects, canonical annotations and sitemap URLs provide consistent consolidation signals. See [Google’s canonicalization guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

The dependency check also found a Vite development-server advisory; the compatible update to 6.4.6 clears it. `npm audit` reports zero known vulnerabilities for the installed dependency tree at this audit.

### Mobile Lighthouse baseline

Lighthouse 12.8.2, default mobile simulated throttling, public production URLs, one run per page. Reports are saved locally in `qa/seo/before/` (ignored by Git).

| Metric | Homepage | Archive |
| --- | ---: | ---: |
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest Contentful Paint | 1.9 s | 1.7 s |
| Cumulative Layout Shift | 0 | 0 |
| Total Blocking Time | 0 ms | 0 ms |

These are lab measurements, not field Core Web Vitals or evidence of ranking gains. Field LCP/INP/CLS, Search Console coverage, organic traffic and search impressions were not available in this session. A lab TBT of zero is not a measurement of INP. Field targets are LCP ≤2.5 seconds, INP ≤200 ms and CLS ≤0.1 at the 75th percentile. See [Web Vitals](https://web.dev/articles/vitals).

## 5. seo-content — credibility and useful detail

Descriptions preserve source-backed scope: M&P is a redesign contribution, HomeFLY credits Aimal Shah, Nexora and HomeDrive remain concepts, and Midnight Koi remains an experiment. Public post/demo/repository links remain attached to the corresponding project. An unsupported assertion about rarely needing rewrites was removed from the architecture note.

The biography now links to ShopAsk AI. The architecture note points to TaleemX; the AI note points to BITE and ShopAsk AI. These connections help visitors find examples behind the broader engineering topics. The seven notes remain on the homepage; length was not increased to satisfy an arbitrary word-count target.

The main content opportunity is deeper first-hand evidence for three projects: personal role, constraints, implementation decisions, screenshots and accurately measured results. The existing short descriptions are useful archive entries, but are not yet complete case studies. No inferred stack, client endorsement or usage metric was inserted.

## 6. seo-schema — truthful connected entities

Initial HTML contains a linked JSON-LD graph: WebSite, Person and ProfilePage on the homepage; CollectionPage, ItemList, BreadcrumbList and ten CreativeWork nodes on the archive. The three featured works reuse the same entity identifiers. Person has public profile links and a real location. Project `url` fields point to archive anchors, while `citation` retains external evidence.

JSON parsing, unique node IDs, all local graph references, list positions, counts and links to visible project articles are covered by automated tests. This verifies the implemented graph; it does not claim a Google Rich Results Test approval or guarantee a particular search appearance. `CreativeWork` and `ItemList` describe the archive without inventing offers or review ratings. The homepage’s site name follows [Google’s WebSite guidance](https://developers.google.com/search/docs/appearance/site-names); the profile identifies its Person main entity following [ProfilePage guidance](https://developers.google.com/search/docs/appearance/structured-data/profile-page).

## 7. seo-images — responsive delivery

All content images retain alternative text and intrinsic dimensions. Existing WebP originals remain available; mobile/medium variants are selected with `srcset` and `sizes`. Contained phone screenshots have narrower selection sizes than full-width artwork. The lead image is eager; below-fold content stays lazy.

Examples of actual encoded file sizes (not total page transfer):

| Artwork | Original | Smaller candidate |
| --- | ---: | ---: |
| HomeFLY | 56,996 bytes | 10,892 bytes at 160 px |
| WhatsApp CMS | 87,644 bytes | 9,308 bytes at 240 px |
| Midnight Koi | 205,990 bytes | 19,382 bytes at 240 px |
| HomeDrive | 189,758 bytes | 40,376 bytes at 480 px |

Actual downloads depend on viewport and device pixel ratio. A 390px browser check selected the 160px HomeFLY candidate; desktop selected the 300px candidate. The sitemap now lists the actual portfolio images rather than only the social preview.

## 8. seo-sitemap — canonical inventory

The XML sitemap contains exactly two canonical URLs, 14 page-image associations and 11 unique portfolio images. No fragment, redirect or hypothetical case-study page is listed as a separate URL. `lastmod` records the substantive content update date and does not change automatically on every build. Ignored `priority`/`changefreq` fields were removed in line with [Google’s sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

Robots.txt advertises the sitemap. Existing crawler allow/block choices are preserved; comments now distinguish search, user-request and training agents without implying that every bot generates citations. RSS has a language, self link, stable item URLs and the actual note text.

## 9. seo-geo — AI search discoverability

The relevant work is clear authorship, consistent identity, source links, readable HTML and explicit project status. `llms.txt` now provides canonical page and project links; `llms-full.txt` contains the actual biography, project descriptions, sources and notes. Both regenerate from the same visible content.

These files are optional aids for systems that choose to use them. Google explicitly says it does not use LLMS.txt for search visibility and requires no special AI schema or ideal page length. No AI-citation uplift is claimed. See [Google’s AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## 10. seo-competitor-pages — peer review and comparison-page fit

Five public portfolios were examined from a search for full-stack/WordPress developers in Pakistan. They are useful content peers, not a verified ranking leaderboard. Their self-reported experience and client numbers were not independently audited.

| Peer | Observed content pattern | Useful action for Aamir |
| --- | --- | --- |
| [Ammar Adnan](https://ammaradnan.com/) | Specific WordPress, PHP and React services; public contact and education | Tie capability claims to ShopAsk AI and actual repositories |
| [Usman Nadeem](https://usmannadeem.com/portfolio-standard/) | Categorized projects with product use cases and technical details | Explain the user problem and implementation choices in future case studies |
| [Ali Haider](https://alihaiderdev.com/) | Professional history, stack context and downloadable CV | Add a current CV only when Aamir supplies verified dates and role history |
| [Zaryab Ahmed](https://zaryab.me/) | Project names tied to concrete application domains and technologies | Describe decisions and constraints for each relevant project |
| [Usman Zubair](https://webdesign.usmanzubair.com/index.html) | Clear builder roles and detailed product workflows | Separate personal contribution, collaboration and concept status |

The assessment supports project evidence and role clarity. “Aamir versus developer X” pages do not match a personal portfolio’s visitor needs. No competitor attack pages or unsourced feature/pricing matrices were published. A future comparison on ShopAsk AI’s own product site could be useful only with dated, firsthand feature testing and clear limitations.

## 11. seo-programmatic — scale only with source material

Ten project summaries do not justify dozens of templated city/service pages. No indexable permutations were created. The reusable generator instead keeps entity markup, feeds and crawler assets consistent with the two genuine pages.

If the archive grows, use a case-study template only when each record has a unique problem, confirmed role, implementation narrative, original screenshots, source links and real outcomes or explicit limitations. Require meaningful unique content before adding a page to navigation and the sitemap. Keep empty drafts unpublished. A project anchor is not a separately indexable case-study page.

## 12. seo-hreflang — single-language assessment

Both public pages are English and correctly declare `lang="en"`. No translated equivalents exist, so no hreflang cluster is warranted. Location in Pakistan does not imply that the English page is an Urdu or Pashto translation.

If genuine translations are added, give each language its own URL and self-canonical, add reciprocal and self-referencing `en`/`ur`/`ps` alternates as applicable, and provide a visible language switch. Use `x-default` for a real default/selection page if useful; it is not an unconditional requirement. See [Google’s localized-page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).

## 13. seo-plan — next 90 days

These are editorial priorities and measurement steps, not automatically scheduled work or promised traffic results.

| Period | Priority | Evidence required / completion measure |
| --- | --- | --- |
| Days 1–30 | Verify the site in Google Search Console and Bing Webmaster Tools; submit the canonical sitemap | Owner access or a verification token; inspect the two canonical URLs and record actual indexing status |
| Days 1–30 | Establish a baseline for branded discovery and enquiries | Export impressions, clicks, CTR and queries; record qualified enquiries without inventing an initial baseline |
| Days 31–60 | Expand M&P, BITE and HomeFLY into substantive case studies | Confirm Aamir’s contribution, constraints, collaborator credits, screenshots and outcomes before publication |
| Days 31–60 | Add a technical article about ShopAsk AI or WhatsApp CMS | Use real implementation details and repository/demo links; answer a specific engineering question |
| Days 61–90 | Review real queries and improve the most relevant pages | Compare consistent date windows; distinguish branded traffic, project discovery and qualified contact |
| Days 61–90 | Assess translation or further case studies | Use actual audience demand and available source material; avoid thin duplicates |

Working intent map: homepage → “Aamir Iqbal developer” / “full-stack developer Swat”; archive → named projects and web/mobile/AI development examples; future ShopAsk case study → WooCommerce catalog assistance architecture. These are hypotheses based on the content, not keyword-volume estimates. Contact remains the conversion action. External profile edits, outreach, account setup and indexing submissions were not performed.

## Validation and maintenance

- `npm run build`: passed; SEO artifacts regenerate before Vite builds.
- `npm run seo:check`: passed; generated files are deterministic and current.
- `npm test`: 17 passed, including six viewport widths, keyboard navigation, motion completion, no-JavaScript behavior, automated WCAG AA checks, raw-HTML graph integrity, local links, responsive assets, sitemap and RSS.
- Mobile homepage, mobile archive and desktop archive screenshots were inspected after the edits. No clipping or overlap was observed.
- Production deployment `5fde4f3` succeeded. Both canonical pages returned 200 with the new metadata and 3/10 project counts. `/index.html` → `/`, `/work` → `/work.html` and `/work/` → `/work.html` each returned 308. A missing URL still returned 404.
- Sitemap, feed, robots, both AI-readable files and a new responsive image returned 200. The unversioned motion module returned `Cache-Control: public, max-age=0, must-revalidate`.

### Live measurements after deployment

Two sequential rounds used the same Lighthouse 12.8.2 mobile settings as the baseline. A second round investigated higher blocking time in the first round; both are retained here to avoid selecting only the better scores. Raw reports and HTTP evidence are in `qa/seo/after/` locally.

| Metric | Homepage run 1 / run 2 | Archive run 1 / run 2 |
| --- | ---: | ---: |
| Performance | 94 / 100 | 97 / 100 |
| Accessibility | 100 / 100 | 100 / 100 |
| Best practices | 100 / 100 | 100 / 100 |
| SEO | 100 / 100 | 100 / 100 |
| Largest Contentful Paint | 1.86 s / 1.55 s | 1.52 s / 1.48 s |
| Cumulative Layout Shift | 0 / 0 | 0 / 0 |
| Total Blocking Time | 248 ms / 0 ms | 182 ms / 74 ms |

The first after-run recorded 80,813 image-transfer bytes on the homepage versus 110,344 before (about 27% less), and 213,045 versus 480,577 on the archive (about 56% less). Responsive-image estimated waste fell from 51 to 18 KiB on the homepage and 374 to 65 KiB on the archive; the lead-image lazy-loading finding is resolved. These are Lighthouse-observed requests, not a guarantee for every viewport or device.

Host CPU benchmark readings varied considerably between runs. Blocking time and performance scores also varied; a reliable overall speed gain cannot be inferred from this small sample. The image-transfer reduction and deployed crawl fixes are directly verified. Small pre-existing unminified motion assets and remaining responsive-image opportunities are lower-priority improvements, not crawl blockers.

Edit visible project/notes content first, then run `npm run seo:sync`. Metadata, canonical origin and identity live in `scripts/sync-seo.mjs`. Keep public project IDs stable. Lab artifacts and screenshots are stored locally under `qa/seo/` and are not part of the production bundle.
