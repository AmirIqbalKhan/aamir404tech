# SEO plan — implementation record

December 2, 2026. The 90-day plan’s immediate setup and content work has been brought forward. Measurement periods still require real elapsed time.

## Search setup

- Google Search Console ownership verified using the HTML tag on the homepage.
- Bing Webmaster Tools property added manually and ownership verified using its HTML tag.
- Canonical `sitemap.xml` submitted to both services. Google reported Success for the initial two-page sitemap; Bing accepted it for processing.
- Google’s three-month performance report was exported to CSV. The local export is kept in ignored `qa/growth/baseline/`, with queries, pages, countries, devices and daily totals. This data is not part of the public site or repository.
- The existing Search Console overview showed one indexed and one non-indexed URL, with no experience data available. These are pre-expansion counts, not an indexing result for the four new pages.

The report includes a clicked historical route, `/work/madzvisa`, that returned 404. It now permanently redirects to the current project archive. The archive still contains the ten projects selected for this version of the portfolio.

## Published content and structure

| URL | Purpose | Evidence |
| --- | --- | --- |
| `/projects/mp-logistics.html` | Redesign contribution, navigation, visual hierarchy and motion | Aamir’s public walkthrough and the project image |
| `/projects/bite-whatsapp-ordering.html` | Conversational ordering flow and practical evaluation criteria | Aamir’s public BITE demonstration |
| `/projects/homefly-delivery.html` | Local delivery experience and collaborative launch | App Store listing and launch post crediting Aimal Shah |
| `/notes/woocommerce-ai-product-search.html` | Technical explanation of retrieval and validated product cards | Public plugin source pinned to commit `a98f85f` |

The three featured project titles link to their stories. The archive links to all three stories and the technical article; the homepage’s notes section also highlights the article. Each new page has author attribution, a publication date, source links, a table of contents, related work and an email contact action.

The public source establishes the project’s actual scope. Additional commentary explains design principles, trade-offs and evaluation suggestions. It does not invent a framework choice, sole ownership, delivery timeline, client endorsement or measured business outcome. The plugin article follows code rather than treating everything in its roadmap as shipped functionality.

All six pages have unique metadata and self-canonicals. The existing project entity IDs remain stable while the first three project URLs now resolve to their dedicated pages. Breadcrumbs describe the visible hierarchy. The technical article has TechArticle markup. The sitemap lists all six pages, and RSS includes the article plus the existing seven notes. Optional AI-readable files include the new material.

## Measurement and contact

The exported daily data supports an immediate comparison of the latest complete 28-day window with the previous 28 days. The figures are saved locally with the baseline. The exposed query sample is small; it does not support strong conclusions about non-branded demand or language preferences. Page and country totals can differ from property totals, so they should not be summed as a substitute for the daily chart.

New story contact buttons open an email with a project-specific subject. This can help identify which story prompted an enquiry when the sender keeps that subject. It is not automatic conversion tracking or proof that a visitor sent a message.

`docs/enquiry-log-template.csv` provides an empty, minimal log. Copy it into `qa/growth/enquiries.csv` and record only actual enquiries, with confirmed source and qualification where known. Historical enquiry totals are unknown; they are not treated as zero. No third-party visitor recording or analytics account was added.

## Decisions based on the available data

English remains the only published language. The current query sample does not establish demand for an Urdu or Pashto version, so translations and hreflang are deferred until real equivalent content and audience evidence exist.

The next content candidates are a TaleemX case study and a deeper WhatsApp CMS article. They should be written from actual implementation material and current product evidence. Mass city/service variants and competitor comparison pages remain outside this personal portfolio’s needs.

## What still depends on elapsed time

| Check | Next useful evidence | Action |
| --- | --- | --- |
| Indexing | Google/Bing finish fetching the expanded sitemap | Inspect the new canonical URLs and address concrete crawl errors |
| Search response | A complete 28-day period after publication | Compare clicks, impressions, queries and page discovery against the saved baseline |
| Enquiries | Actual incoming messages | Record source and whether the enquiry fits the work offered |
| Translation demand | A meaningful query/audience sample and translation content | Decide whether language-specific pages would help visitors |
| Field performance | Enough eligible real visits | Review field LCP, INP and CLS rather than inferring them from lab scores |

No future traffic, ranking, conversion or indexing result has been filled in. No recurring automation was created. Rechecking immediately cannot replace a later measurement window.

## Validation

The production build and generation checks pass. The expanded browser suite covers responsive story layouts, the article without JavaScript, all internal links and assets, canonical/graph integrity, six-page sitemap coverage, the eight-item feed and automated accessibility checks. Final production and search-submission outcomes are recorded after deployment.
