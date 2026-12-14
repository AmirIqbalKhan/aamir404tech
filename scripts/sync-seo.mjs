import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";
import { articles, blog, publications, stories } from "../content/stories.mjs";
import { renderStories } from "./render-stories.mjs";

// The visible HTML is the source of truth for projects and engineering notes.
const portfolioUpdated = "2026-12-14";
const filmsPublished = "2026-12-14";
const origin = "https://aamir404tech.vercel.app";
const email = "aamiriqbalkhan001@gmail.com";
const root = new URL("../", import.meta.url);
const checkOnly = process.argv.includes("--check");
const stale = [];
const metadata = {
  "index.html": {
    path: "/",
    title: "Aamir Iqbal | Full-Stack Developer in Swat, Pakistan",
    description: "Aamir Iqbal builds web apps, mobile products and AI tools in Swat, Pakistan. Watch his motion graphics and showreels or explore his case studies.",
  },
  "work.html": {
    path: "/work.html",
    title: "Desktop, Web & Mobile Projects | Aamir Iqbal",
    description: "Explore projects by Aamir Iqbal, including Parti Desktop for architectural modeling, Klyro for WordPress, M&P Logistics, and the HomeFLY delivery app.",
  },
  ...Object.fromEntries(publications.map((story) => [story.file, story])),
};
const read = (path) => readFileSync(new URL(path, root), "utf8");
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const absolute = (path) => new URL(path, origin).href;
const attr = (node, key) => node.attrs?.find((a) => a.name === key)?.value;
const hasClass = (node, name) => attr(node, "class")?.split(/\s+/).includes(name);
function findAll(node, predicate) {
  return [ ...(predicate(node) ? [node] : []), ...(node.childNodes ?? []).flatMap((child) => findAll(child, predicate)) ];
}
const find = (node, predicate) => findAll(node, predicate)[0];
function text(node) {
  if (!node || attr(node, "aria-hidden") === "true") return "";
  return node.nodeName === "#text" ? node.value : (node.childNodes ?? []).map(text).join("");
}
const cleanText = (node) => text(node).replace(/\s+/g, " ").trim();
const renderedStories = renderStories();
const pages = Object.entries(metadata).map(([file, meta]) => {
  const source = renderedStories[file] ?? read(file);
  return { file, source, dom: parse(source, { sourceCodeLocationInfo: true }), ...meta };
});
const home = pages[0];
const archive = pages[1];
const projects = findAll(archive.dom, (node) => node.tagName === "article" && hasClass(node, "project")).map((node) => ({
  id: attr(node, "id"),
  name: cleanText(find(node, (n) => n.tagName === "h3")),
  description: cleanText(find(node, (n) => hasClass(n, "project-description"))),
  category: cleanText(find(node, (n) => hasClass(n, "project-category"))),
  image: absolute(attr(find(node, (n) => n.tagName === "img"), "src")),
  sources: findAll(find(node, (n) => hasClass(n, "project-links")), (n) => n.tagName === "a" && attr(n, "href")?.startsWith("https://")).map((n) => ({ label: cleanText(n), url: attr(n, "href") })),
}));
if (projects.some((p) => !p.id) || new Set(projects.map((p) => p.id)).size !== projects.length) throw Error("Archive projects must have unique IDs");
const notes = findAll(home.dom, (node) => hasClass(node, "note-detail")).map((node) => ({
  id: attr(node, "id"),
  title: cleanText(find(node, (n) => n.tagName === "summary")),
  body: findAll(find(node, (n) => hasClass(n, "note-body")), (n) => n.tagName === "p").map(cleanText).join("\n\n"),
}));
const storyPages = pages.filter(page => ["article", "case"].includes(page.kind));
const publishedDate = date => new Date(date + "T00:00:00Z").toUTCString();
function storyText(page) {
  const body = find(page.dom, node => hasClass(node, "story-body"));
  return findAll(body, node => ["h2", "p", "li", "caption", "tr"].includes(node.tagName))
    .map(node => node.tagName === "tr"
      ? node.childNodes.filter(cell => cell.tagName).map(cleanText).join(" | ")
      : cleanText(node))
    .join("\n\n");
}
const feedNotes = [
  ...articles.map(article => ({
    title: article.heading, url: absolute(article.path), published: article.published,
    body: storyText(storyPages.find(page => page.file === article.file)),
  })),
  ...notes.map((n) => ({...n, url:`${origin}/#${n.id}`})),
];
const person = {
  "@type": "Person", "@id": `${origin}/#person`, name: "Aamir Iqbal",
  jobTitle: "Founder and full-stack developer", url: `${origin}/`,
  image: `${origin}/portfolio/aamir-iqbal.webp`, email,
  sameAs: ["https://github.com/AmirIqbalKhan", "https://www.linkedin.com/in/aamir404tech/"],
  address: { "@type": "PostalAddress", addressLocality: "Swat District", addressRegion: "Khyber Pakhtunkhwa", addressCountry: "PK" },
  affiliation: [
    { "@type": "Organization", name: "404 Tech" },
    { "@type": "CollegeOrUniversity", name: "University of Engineering & Technology Peshawar" },
  ],
};
const website = {
  "@type": "WebSite", "@id": `${origin}/#website`, name: "Aamir Iqbal",
  url: `${origin}/`, inLanguage: "en", publisher: { "@id": person["@id"] },
};
const projectId = (project) => `${origin}/work.html#${project.id}-project`;
const projectUrl = (project) => absolute(stories.find((s) => s.kind === "case" && s.projectId === project.id)?.path ?? `/work.html#${project.id}`);
const creativeWork = (project) => ({
  "@type": "CreativeWork", "@id": projectId(project), name: project.name,
  description: project.description, genre: project.category,
  url: projectUrl(project), image: project.image,
  contributor: { "@id": person["@id"] },
  citation: project.sources.map((source) => source.url),
});
function write(path, content) {
  let previous;
  try { previous = read(path); } catch { /* New generated file. */ }
  if (previous === content) return;
  if (checkOnly) stale.push(path);
  else {
    mkdirSync(new URL("./", new URL(path, root)), {recursive:true});
    writeFileSync(new URL(path, root), content);
  }
}
function shared(path, content) {
  write(path, content);
  write(`public/${path}`, content);
}

// Power the interactive globe from the same articles as the static archive.
const globeProjects = projects.map((project) => {
  const card = find(archive.dom, (node) => attr(node, "id") === project.id);
  const image = find(card, node => node.tagName === "img");
  const thumbnail = attr(image, "srcset")?.split(",")
    .map(source => source.trim().split(/\s+/))
    .find(([, width]) => parseInt(width, 10) >= 480)?.[0];
  const links = findAll(find(card, (node) => hasClass(node, "project-links")), (node) => node.tagName === "a");
  return {
    id: project.id, name: project.name, category: project.category, description: project.description,
    image: new URL(project.image).pathname,
    ...(thumbnail && thumbnail !== attr(image, "src") && { thumbnail }),
    alt: attr(image, "alt"),
    links: links.map((link) => ({label: cleanText(link), href: attr(link, "href")})),
  };
});
write("atlas/projects.json", JSON.stringify(globeProjects, null, 2) + "\n");

function breadcrumb(url, ...crumbs) {
  return {
    "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
    itemListElement: crumbs.map(([name, item], index) => ({
      "@type": "ListItem", position: index + 1, name, item: absolute(item),
    })),
  };
}

function videoData(page) {
  const { name, description, duration, src } = page.video;
  return {
    "@type": "VideoObject", "@id": absolute(page.path) + "#video",
    name, description, duration, uploadDate: filmsPublished,
    contentUrl: absolute(src), thumbnailUrl: absolute("/portfolio/" + page.image + ".webp"),
    creator: { "@id": person["@id"] },
    isPartOf: { "@id": absolute(page.path) + "#webpage" },
  };
}

for (const page of pages) {
  const isHome = page.path === "/";
  const isArchive = page.path === "/work.html";
  const isBlog = page.kind === "blog";
  const isArticle = page.kind === "article";
  const url = absolute(page.path);
  let selected = projects;
  if (isHome) {
    selected = projects.filter(project => find(page.dom, node => node.tagName === "article" && attr(node, "id") === project.id));
    if (selected.length !== 3) throw Error("Expected three featured projects");
  } else if (page.kind) {
    selected = projects.filter(project => project.id === page.projectId);
    if (page.projectId && !selected.length) throw Error("Unknown project on " + page.file);
  }

  const pageNode = {
    "@type": isHome ? "ProfilePage" : isArchive || isBlog ? "CollectionPage" : "WebPage",
    "@id": url + "#webpage", name: page.title, description: page.description, url, inLanguage: "en",
    isPartOf: { "@id": website["@id"] }, author: { "@id": person["@id"] },
    dateModified: page.updated ?? page.published ?? portfolioUpdated,
  };
  if (page.published) pageNode.datePublished = page.published;
  if (!isHome) pageNode.breadcrumb = { "@id": url + "#breadcrumb" };
  const graph = [website, person, pageNode, ...selected.map(creativeWork)];
  const homeCrumb = ["Aamir Iqbal", "/"];
  if (isHome) {
    pageNode.mainEntity = { "@id": person["@id"] };
    pageNode.mentions = selected.map(p => ({ "@id": projectId(p) }));
  } else if (isArchive || isBlog) {
    const listId = url + (isBlog ? "#articles" : "#projects");
    const name = isBlog ? "Blog" : "All projects";
    const items = isBlog
      ? articles.map(article => ({ name: article.heading, url: absolute(article.path) }))
      : projects.map(project => ({ item: { "@id": projectId(project) } }));
    pageNode.mainEntity = { "@id": listId };
    graph.push({
      "@type": "ItemList", "@id": listId, name, numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })),
    }, breadcrumb(url, isBlog ? homeCrumb : ["Featured work", "/#work"], [name, url]));
  } else if (page.kind === "reel") {
    pageNode.mainEntity = { "@id": url + "#video" };
    graph.push(breadcrumb(url, homeCrumb, ["Motion graphics", "/#motion"], ["Showreel", url]));
  } else {
    const parent = isArticle ? ["Blog", blog.path] : ["All projects", "/work.html"];
    graph.push(breadcrumb(url, homeCrumb, parent, [page.shortTitle ?? page.heading, url]));
    const about = { "@id": page.projectId ? projectId(selected[0]) : website["@id"] };
    pageNode.mainEntity = isArticle ? { "@id": url + "#article" } : about;
    if (isArticle) {
      const body = find(page.dom, node => hasClass(node, "story-body"));
      const citations = findAll(body, node => node.tagName === "a" && attr(node, "href")?.startsWith("https:"));
      graph.push({
        "@type": page.path.startsWith("/blog/") ? "BlogPosting" : "TechArticle",
        "@id": url + "#article", headline: page.heading, description: page.description,
        url, inLanguage: "en", datePublished: page.published, dateModified: pageNode.dateModified,
        author: { "@id": person["@id"] }, publisher: { "@id": person["@id"] },
        mainEntityOfPage: { "@id": pageNode["@id"] }, about,
        image: absolute("/portfolio/" + page.image + ".webp"),
        citation: [...new Set(citations.map(node => attr(node, "href")))],
        ...(page.video && { video: { "@id": url + "#video" } }),
      });
    }
  }
  if (page.video) graph.push(videoData(page));

  const replacements = [];
  const replaceNode = (node, value) => {
    if (!node?.sourceCodeLocation) throw Error(`Missing SEO node in ${page.file}`);
    replacements.push({ start: node.sourceCodeLocation.startOffset, end: node.sourceCodeLocation.endOffset, value });
  };
  replaceNode(find(page.dom, (n) => n.tagName === "title"), `<title>${escape(page.title)}</title>`);
  const preview = page.image ? absolute("/portfolio/" + page.image + ".webp") : absolute("/og-image.png");
  const alt = page.imageAlt ?? "Aamir Iqbal, full-stack developer in Swat, Pakistan";
  const metas = {
    description: page.description, "og:title": page.title, "og:description": page.description,
    "og:url": url, "og:locale": "en_PK", "og:image:type": page.image ? "image/webp" : "image/png",
    "og:image": preview, "og:image:alt": alt,
    "og:image:width": page.width ?? 1200, "og:image:height": page.height ?? 675,
    ...(isArticle && { "article:published_time": page.published, "article:modified_time": pageNode.dateModified }),
    "twitter:title": page.title, "twitter:description": page.description,
    "twitter:image": preview, "twitter:image:alt": alt,
    robots: "index, follow, max-image-preview:large",
    ...(isHome ? {
      "google-site-verification": "W4VlYD3tZuE8wnq3O9t3etgvzcB2GLnIDQAaZg8CGCM",
      "msvalidate.01": "9EB153D51EC0A5B1F19E190F2EAA9F7A",
    } : {}),
  };
  const additions = [];
  for (const [key, value] of Object.entries(metas)) {
    const attribute = key.startsWith("og:") || key.startsWith("article:") ? "property" : "name";
    const markup = `<meta ${attribute}="${key}" content="${escape(value)}" />`;
    const node = find(page.dom, (n) => n.tagName === "meta" && attr(n, attribute) === key);
    if (node) replaceNode(node, markup);
    else additions.push(markup);
  }
  replaceNode(find(page.dom, (n) => n.tagName === "link" && attr(n, "rel") === "canonical"), `<link rel="canonical" href="${url}" />`);
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/</g, "\\u003c");
  replaceNode(find(page.dom, (n) => n.tagName === "script" && attr(n, "type") === "application/ld+json"), `<script type="application/ld+json">\n${json.split("\n").map((line) => `      ${line}`).join("\n")}\n    </script>`);
  let output = page.source;
  for (const edit of replacements.sort((a, b) => b.start - a.start)) output = output.slice(0, edit.start) + edit.value + output.slice(edit.end);
  if (additions.length) output = output.replace("  </head>", `    ${additions.join("\n    ")}\n  </head>`);
  write(page.file, output);
}

shared("robots.txt", read("robots.txt"));

function sitemapEntry(page) {
  const tags = [
    "<loc>" + absolute(page.path) + "</loc>",
    "<lastmod>" + (page.updated ?? page.published ?? portfolioUpdated) + "</lastmod>",
  ];
  const images = findAll(page.dom, node => node.tagName === "img" && attr(node, "src")?.startsWith("/portfolio/"));
  const urls = new Set(images.map(node => absolute(attr(node, "src"))));
  if (page.video) urls.add(videoData(page).thumbnailUrl);
  for (const url of urls) tags.push(`<image:image><image:loc>${escape(url)}</image:loc></image:image>`);
  // The reel is the main content of its watch page. The guides use supporting clips.
  if (page.kind === "reel") {
    const film = videoData(page);
    tags.push(`<video:video>
      <video:thumbnail_loc>${film.thumbnailUrl}</video:thumbnail_loc>
      <video:title>${escape(film.name)}</video:title>
      <video:description>${escape(film.description)}</video:description>
      <video:content_loc>${film.contentUrl}</video:content_loc>
      <video:publication_date>${film.uploadDate}</video:publication_date>
    </video:video>`);
  }
  return "  <url>\n    " + tags.join("\n    ") + "\n  </url>";
}
shared("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<!-- Aamir Iqbal: canonical, indexable pages only. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${pages.map(sitemapEntry).join("\n")}
</urlset>
`);
shared("feed.xml", `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Aamir Iqbal — Articles and engineering notes</title>
    <link>${absolute(blog.path)}</link>
    <description>Web development, ordering systems and motion graphics by Aamir Iqbal.</description>
    <language>en</language>
    <atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml" />
${feedNotes.map((note) => `    <item>\n      <title>${escape(note.title)}</title>\n      <link>${note.url}</link>\n      <guid isPermaLink="true">${note.url}</guid>\n      ${note.published ? `<pubDate>${publishedDate(note.published)}</pubDate>\n      ` : ""}<author>${email} (Aamir Iqbal)</author>\n      <description>${escape(note.body)}</description>\n    </item>`).join("\n")}
  </channel>
</rss>
`);
const summary = `# Aamir Iqbal\n\n> ${metadata["index.html"].description}\n\nAamir founded 404 Tech while studying computer science at the University of Engineering & Technology Peshawar. The portfolio includes shipped work, demos, concepts and creative experiments; each project description states its scope.\n\n## Portfolio\n\n- [Blog](${origin}/blog.html): Practical guides on restaurant software, motion graphics and web performance.\n- [Motion graphics showreel](${origin}/showreel.html): A 31-second introduction to the [film collection](${origin}/#motion).\n- [Profile and featured work](${origin}/): Biography, three featured projects, engineering notes and contact details.\n- [All projects](${origin}/work.html): Complete archive with public demo, source and repository links.\n\n## Projects\n\n${projects.map((p) => `- [${p.name}](${projectUrl(p)}): ${p.description}`).join("\n")}\n\n## Engineering notes\n\n- [Engineering notes](${origin}/#notes): Architecture, interfaces, AI, performance, maintenance, the TypeScript stack and collaboration.\n- [RSS feed](${origin}/feed.xml): The seven notes, with their text and permanent links.\n\n## Contact and identity\n\n- Email: ${email}\n- [GitHub](${person.sameAs[0]}): Public repositories.\n- [LinkedIn](${person.sameAs[1]}): Profile and public project announcements.\n\n## Optional\n\n- [Full text](${origin}/llms-full.txt): Portfolio descriptions, source links and engineering notes.\n`;
const readingLinks = storyPages.map(p=>`- [${p.heading}](${absolute(p.path)}): ${p.description}`).join("\n");
shared("llms.txt", summary.replace("## Engineering notes",`## Project stories and technical writing\n\n${readingLinks}\n\n## Engineering notes`).replace("The seven notes, with their text and permanent links.","Articles and engineering notes with text and permanent links."));
const biography = findAll(find(home.dom, (n) => hasClass(n, "bio")), (n) => n.tagName === "p").map(cleanText).join("\n\n");
shared("llms-full.txt", `# Aamir Iqbal — Portfolio text\n\nSource: ${origin}/\nArchive: ${origin}/work.html\nBlog: ${origin}/blog.html\nShowreel: ${origin}/showreel.html\nLanguage: English\n\n## Profile\n\n${biography}\n\nBased in Swat, Khyber Pakhtunkhwa, Pakistan.\nEmail: ${email}\nGitHub: ${person.sameAs[0]}\nLinkedIn: ${person.sameAs[1]}\n\n## Projects\n\n${projects.map((p) => `### ${p.name}\n\n${p.category}\n${projectUrl(p)}\n\n${p.description}\n\n${p.sources.map((s) => `- ${s.label}: ${s.url}`).join("\n")}`).join("\n\n")}\n\n## Engineering notes\n\n${notes.map((n) => `### ${n.title}\n\n${origin}/#${n.id}\n\n${n.body}`).join("\n\n")}\n\n## Project stories and technical writing\n\n${storyPages.map(p=>`### ${p.heading}\n\n${absolute(p.path)}\n\n${p.lead}\n\n${storyText(p)}\n\nSource: ${absolute(p.sourceUrl)}`).join("\n\n")}\n`);
if (stale.length) throw Error(`Generated SEO files are stale. Run npm run seo:sync:\n${stale.join("\n")}`);
console.log(`${checkOnly ? "Verified" : "Synced"} SEO for ${pages.length} pages, ${projects.length} projects and ${notes.length} notes (${fileURLToPath(root)}).`);
