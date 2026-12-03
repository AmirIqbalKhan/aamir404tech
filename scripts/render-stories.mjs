import { readFileSync } from "node:fs";
import { stories } from "../content/stories.mjs";

const root = new URL("../", import.meta.url);
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
export function renderStories() {
  const rendered = {};
  const home = readFileSync(new URL("index.html", root), "utf8");
  const head = home.match(/<head>[\s\S]*?<\/head>/)[0]
    .replace(/\s*<meta name="(?:google-site-verification|msvalidate\.01)"[^>]*>/g, "")
    .replace('  </head>', '    <link rel="stylesheet" href="/stories.css" />\n  </head>');
  const header = home.match(/<header class="nav">[\s\S]*?<\/header>/)[0].replaceAll('href="#', 'href="/#');
  const footer = home.match(/<footer class="footer">[\s\S]*?<\/footer>/)[0];
  for (const story of stories) {
    const article = story.kind === "article";
    const parent = article ? {url:"/#notes",name:"Engineering notes"} : {url:"/work.html",name:"All projects"};
    const variants = {mp:"/portfolio/mp-400.webp 400w, /portfolio/mp.webp 624w", homefly:"/portfolio/homefly-300.webp 300w, /portfolio/homefly.webp 600w", shopask:"/portfolio/shopask-480.webp 480w, /portfolio/shopask-800.webp 800w, /portfolio/shopask.webp 1160w"};
    const responsive = variants[story.image] ? `srcset="${variants[story.image]}" sizes="${story.image === "homefly" ? "240px" : "(max-width: 720px) 90vw, (min-width: 1600px) 1040px, 70vw"}"` : "";
    const picture = `<figure class="story-visual story-visual--${story.image}"><img src="/portfolio/${story.image}.webp" ${responsive} width="${story.width}" height="${story.height}" alt="${escape(story.imageAlt)}" decoding="async" fetchpriority="high" />\n<figcaption>${article ? "Project interface" : "Project preview"} · <a href="${story.sourceUrl}">View the original source ↗</a></figcaption></figure>`;
    const content = `<!doctype html>
<html lang="en" data-motion>
${head.replace('content="profile"', `content="${article ? "article" : "website"}"`)}
<body id="top" class="story-page ${article ? "article-page" : "case-page"}">
<a class="skip-link" href="#main">Skip to content</a>
${header}
<main id="main" tabindex="-1">
  <article>
    <header class="hero story-hero" data-enter>
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Aamir Iqbal</a><span aria-hidden="true">/</span><a href="${parent.url}">${parent.name}</a><span aria-hidden="true">/</span><span aria-current="page">${article ? "Catalog search" : escape(story.heading)}</span></nav>
        <div class="story-heading">
          <div><p class="label">${escape(story.eyebrow)}</p><h1>${escape(story.heading)}</h1></div>
          <div class="story-intro"><p class="story-subtitle">${escape(story.subtitle)}</p><p>${escape(story.lead)}</p><a class="text-link" href="${story.sourceUrl}">${escape(story.sourceLabel)} <span aria-hidden="true">↗</span></a></div>
        </div>
        <div class="story-byline">By <a href="/#about">Aamir Iqbal</a><span aria-hidden="true">·</span><time datetime="2026-12-02">2 December 2026</time></div>
      </div>
    </header>
    <div class="wrap story-overview">${picture}<dl class="story-facts">${story.facts.map(([key,value])=>`<div><dt>${escape(key)}</dt><dd>${escape(value)}</dd></div>`).join("")}<div><dt>Looking for the full collection?</dt><dd><a href="/work.html">See all ten projects ↗</a></dd></div></dl></div>
    <div class="wrap story-layout">
      <nav class="story-toc" aria-label="On this page"><p class="label">In this ${article ? "note" : "project"}</p><ol>${story.sections.map(s=>`<li><a href="#${s.id}">${escape(s.title)}</a></li>`).join("")}</ol></nav>
      <div class="story-body">${story.sections.map(s=>`<section id="${s.id}" aria-labelledby="${s.id}-heading"><h2 id="${s.id}-heading">${escape(s.title)}</h2>${s.html}</section>`).join("\n")}</div>
    </div>
  </article>
  <aside class="wrap story-related" aria-label="Related work"><h2>Keep exploring</h2><div>${story.related.map(r=>`<a href="${r.path}">${escape(r.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div></aside>
  <section class="story-contact"><div class="wrap"><p class="label">Work with Aamir</p><h2>Have a similar challenge?</h2><p>Tell me what you’re building and where you need a hand.</p><a class="btn btn--primary" href="mailto:aamiriqbalkhan001@gmail.com?subject=${encodeURIComponent("Portfolio enquiry — "+(article?"WooCommerce AI":story.heading))}">Start a conversation <span aria-hidden="true">↗</span></a></div></section>
</main>
${footer}
<script type="module" src="/assets/motion/motion.js"></script>
<script type="module" src="/script.js"></script>
</body>
</html>
`;
    rendered[story.file] = content;
  }
  return rendered;
}
