import { readFileSync } from "node:fs";
import { articles, blog, showreel, stories } from "../content/stories.mjs";

const root = new URL("../", import.meta.url);
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
function dateMarkup(date) {
  const label = new Date(date).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" });
  return `<time datetime="${date}">${label}</time>`;
}

function filmPlayer({ video, image }) {
  const captions = video.captions
    ? `<track kind="captions" srclang="en" label="English" src="${video.captions}" />`
    : "";
  return `<figure class="story-visual">
    <video controls playsinline preload="none" width="1280" height="720"
      aria-label="${escape(video.name)}" poster="/portfolio/${image}.webp" src="${video.src}">
      ${captions}<a href="${video.src}">Watch the film</a>
    </video>
    <figcaption>${escape(video.description)} <a href="${video.src}">Open MP4 ↗</a></figcaption>
  </figure>`;
}

function blogIndex() {
  const rows = articles.map((post, i) => `<article>
    <a class="post-preview" href="${post.path}">
      <img src="/portfolio/${post.image}.webp" width="${post.width}" height="${post.height}"
        alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
      <div>
        <p class="label">${escape(post.eyebrow)} · ${dateMarkup(post.published)}</p>
        <h2>${escape(post.heading)} <span aria-hidden="true">↗</span></h2>
        <p>${escape(post.lead)}</p>
      </div>
    </a>
  </article>`).join("\n");
  return `<div class="wrap blog">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Aamir Iqbal</a> / <span aria-current="page">Blog</span></nav>
    <h1>${blog.heading}</h1>
    <p class="blog-intro">I’m Aamir Iqbal, a developer in Swat, Pakistan. These guides follow a product from the first customer request to the way it’s presented on screen. Each one includes a working example, a film or a source file you can inspect.</p>
    <div class="blog-links"><a href="/#notes">Short engineering notes</a><a href="/feed.xml">RSS feed ↗</a></div>
    ${rows}
  </div>`;
}

function reelPage() {
  return `<div class="wrap watch">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Aamir Iqbal</a> / <a href="/#motion">Motion graphics</a> / <span aria-current="page">Showreel</span></nav>
    <h1>${showreel.heading}</h1>
    <div class="watch-grid">
      ${filmPlayer(showreel)}
      <div>
        <p class="label">Aamir Iqbal · ${dateMarkup(showreel.published)}</p>
        <h2>Inside the reel</h2>
        <p>I use motion to show what happens between an action and its result. Watch the shift from an architectural model in <a href="/work.html#parti-desktop">Parti Desktop</a> to a small change in an interface, then to type moving in time with the music.</p>
        <p>The <a href="/blog/saas-product-demo-video.html">Klyro storyboard</a> shows how I plan a single edit across several shots. For a longer sequence, follow an order from a customer’s first message to a kitchen ticket in <a href="/blog/whatsapp-ordering-system-restaurants.html">BITE</a>.</p>
        <a class="btn" href="/#motion">Browse the films ↗</a>
      </div>
    </div>
    <p>Interested in the player? Read <a href="/blog/video-portfolio-performance.html">how the gallery loads 32 videos on demand</a>.</p>
  </div>`;
}

export function renderStories() {
  const rendered = {};
  const home = readFileSync(new URL("index.html", root), "utf8");
  const head = home.match(/<head>[\s\S]*?<\/head>/)[0]
    .replace(/\s*<meta name="(?:google-site-verification|msvalidate\.01)"[^>]*>/g, "")
    .replace('  </head>', '    <link rel="stylesheet" href="/stories.css" />\n  </head>');
  const header = home.match(/<header class="nav">[\s\S]*?<\/header>/)[0].replaceAll('href="#', 'href="/#');
  const footer = home.match(/<footer class="footer">[\s\S]*?<\/footer>/)[0];
  function layout(page, main) {
    const article = page.kind === "article";
    const preload = page.video
      ? `<link rel="preload" as="image" href="/portfolio/${page.image}.webp" fetchpriority="high" />`
      : "";
    const pageHead = head.replace('content="profile"', `content="${article ? "article" : "website"}"`)
      .replace("  </head>", preload ? "    " + preload + "\n  </head>" : "  </head>");
    rendered[page.file] = `<!doctype html>
<html lang="en" data-motion>
${pageHead}
<body id="top" class="story-page ${page.kind}-page">
<a class="skip-link" href="#main">Skip to content</a>
${header}
<main id="main" tabindex="-1">
${main}
</main>
${footer}
<script type="module" src="/script.js"></script>
</body>
</html>
`;
  }
  layout(blog, blogIndex());
  layout(showreel, reelPage());
  for (const story of stories) {
    const article = story.kind === "article";
    const parent = article ? {url:blog.path,name:"Blog"} : {url:"/work.html",name:"All projects"};
    const variants = {mp:"/portfolio/mp-400.webp 400w, /portfolio/mp.webp 624w", homefly:"/portfolio/homefly-300.webp 300w, /portfolio/homefly.webp 600w", shopask:"/portfolio/shopask-480.webp 480w, /portfolio/shopask-800.webp 800w, /portfolio/shopask.webp 1160w"};
    const responsive = variants[story.image] ? `srcset="${variants[story.image]}" sizes="${story.image === "homefly" ? "240px" : "(max-width: 720px) 90vw, (min-width: 1600px) 1040px, 70vw"}"` : "";
    const picture = story.video ? filmPlayer(story) : `<figure class="story-visual story-visual--${story.image.replaceAll("/", "-")}"><img src="/portfolio/${story.image}.webp" ${responsive} width="${story.width}" height="${story.height}" alt="${escape(story.imageAlt)}" decoding="async" fetchpriority="high" />\n<figcaption>${article ? "Project interface" : "Project preview"} · <a href="${story.sourceUrl}">${escape(story.sourceLabel)} ↗</a></figcaption></figure>`;
    layout(story, `  <article>
    <header class="hero story-hero" data-enter>
      <div class="wrap">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Aamir Iqbal</a><span aria-hidden="true">/</span><a href="${parent.url}">${parent.name}</a><span aria-hidden="true">/</span><span aria-current="page">${escape(story.shortTitle ?? story.heading)}</span></nav>
        <div class="story-heading">
          <div><p class="label">${escape(story.eyebrow)}</p><h1>${escape(story.heading)}</h1></div>
          <div class="story-intro"><p class="story-subtitle">${escape(story.subtitle)}</p><p>${escape(story.lead)}</p><a class="text-link" href="${story.sourceUrl}">${escape(story.sourceLabel)} <span aria-hidden="true">↗</span></a></div>
        </div>
        <div class="story-byline">By <a rel="author" href="/#about">Aamir Iqbal</a><span aria-hidden="true">·</span>${dateMarkup(story.published)}</div>
      </div>
    </header>
    <div class="wrap story-overview">${picture}<dl class="story-facts">${story.facts.map(([key,value])=>`<div><dt>${escape(key)}</dt><dd>${escape(value)}</dd></div>`).join("")}<div><dt>Looking for the full collection?</dt><dd><a href="/work.html">See all projects ↗</a></dd></div></dl></div>
    <div class="wrap story-layout">
      <nav class="story-toc" aria-label="On this page"><p class="label">In this ${article ? "note" : "project"}</p><ol>${story.sections.map(s=>`<li><a href="#${s.id}">${escape(s.title)}</a></li>`).join("")}</ol></nav>
      <div class="story-body">${story.sections.map(s=>`<section id="${s.id}" aria-labelledby="${s.id}-heading"><h2 id="${s.id}-heading">${escape(s.title)}</h2>${s.html}</section>`).join("\n")}</div>
    </div>
  </article>
  <aside class="wrap story-related" aria-label="Related work"><h2>Keep exploring</h2><div>${story.related.map(r=>`<a href="${r.path}">${escape(r.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div></aside>
  <section class="story-contact"><div class="wrap"><p class="label">Work with Aamir</p><h2>Have a similar challenge?</h2><p>Tell me what you’re building and where you need a hand.</p><a class="btn btn--primary" href="mailto:aamiriqbalkhan001@gmail.com?subject=${encodeURIComponent("Portfolio enquiry — " + (story.shortTitle ?? story.heading))}">Start a conversation <span aria-hidden="true">↗</span></a></div></section>`);
  }
  return rendered;
}
