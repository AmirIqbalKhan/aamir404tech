import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parse } from "parse5";
import { stories } from "../content/stories.mjs";
import { renderStories } from "./render-stories.mjs";

// The visible HTML is the source of truth for projects and engineering notes.
const portfolioUpdated = "2026-12-14";
const storiesUpdated = "2026-12-02";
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
  ...Object.fromEntries(stories.map((story) => [story.file, story])),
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
const storyPages = pages.filter((p) => p.kind);
const storyText = (page) => findAll(find(page.dom, (n) => hasClass(n, "story-body")), (n) => ["h2", "p", "li"].includes(n.tagName)).map(cleanText).join("\n\n");
const feedNotes = [
  ...storyPages.filter((p) => p.kind === "article").map((p) => ({title:p.heading, url:absolute(p.path), body:storyText(p)})),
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
  const links = findAll(find(card, (node) => hasClass(node, "project-links")), (node) => node.tagName === "a");
  return {
    id: project.id, name: project.name, category: project.category, description: project.description,
    image: new URL(project.image).pathname,
    alt: attr(find(card, (node) => node.tagName === "img"), "alt"),
    links: links.map((link) => ({label: cleanText(link), href: attr(link, "href")})),
  };
});
write("atlas/projects.json", JSON.stringify(globeProjects, null, 2) + "\n");

for (const page of pages) {
  const isHome = page.path === "/";
  const isArchive = page.path === "/work.html";
  const url = absolute(page.path);
  const selected = page.kind ? projects.filter((p) => p.id === page.projectId) : isHome ? projects.filter((p) => find(page.dom, (n) => n.tagName === "article" && attr(n, "id") === p.id)) : projects;
  if (isHome && selected.length !== 3) throw Error("Expected three featured projects");
  const pageNode = {
    "@type": isHome ? "ProfilePage" : isArchive ? "CollectionPage" : "WebPage", "@id": `${url}#webpage`,
    name: page.title, description: page.description, url, inLanguage: "en",
    isPartOf: { "@id": website["@id"] }, author: { "@id": person["@id"] },
    mainEntity: { "@id": isHome ? person["@id"] : isArchive ? `${url}#projects` : page.kind === "article" ? `${url}#article` : projectId(selected[0]) },
    ...(isHome ? { mentions: selected.map((p) => ({ "@id": projectId(p) })) } : { about: { "@id": person["@id"] }, breadcrumb: { "@id": `${url}#breadcrumb` } }),
  };
  const graph = [website, person, pageNode, ...selected.map(creativeWork)];
  if (isArchive) graph.push({
    "@type": "ItemList", "@id": `${url}#projects`, name: "All projects", numberOfItems: projects.length,
    itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@id": projectId(p) } })),
  }, {
    "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Featured work", item: `${origin}/#work` },
      { "@type": "ListItem", position: 2, name: "All projects", item: url },
    ],
  });
  if (page.kind) {
    const isArticle = page.kind === "article";
    graph.push({
      "@type":"BreadcrumbList", "@id":`${url}#breadcrumb`, itemListElement:[
        {"@type":"ListItem",position:1,name:"Aamir Iqbal",item:`${origin}/`},
        {"@type":"ListItem",position:2,name:isArticle ? "Engineering notes" : "All projects",item:`${origin}/${isArticle ? "#notes" : "work.html"}`},
        {"@type":"ListItem",position:3,name:isArticle ? "Catalog search" : page.heading,item:url},
      ],
    });
    if (isArticle) graph.push({
      "@type":"TechArticle", "@id":`${url}#article`, headline:page.heading,
      description:page.description, url, inLanguage:"en",
      datePublished:storiesUpdated,dateModified:storiesUpdated,
      author:{"@id":person["@id"]},publisher:{"@id":person["@id"]},
      mainEntityOfPage:{"@id":pageNode["@id"]},about:{"@id":projectId(selected[0])},
      image:absolute(`/portfolio/${page.image}.webp`),
      citation:[...new Set(findAll(find(page.dom,(n)=>hasClass(n,"story-body")),(n)=>n.tagName==="a" && attr(n,"href")?.startsWith("https:")).map(n=>attr(n,"href")))],
    });
  }
  const replacements = [];
  const replaceNode = (node, value) => {
    if (!node?.sourceCodeLocation) throw Error(`Missing SEO node in ${page.file}`);
    replacements.push({ start: node.sourceCodeLocation.startOffset, end: node.sourceCodeLocation.endOffset, value });
  };
  replaceNode(find(page.dom, (n) => n.tagName === "title"), `<title>${escape(page.title)}</title>`);
  const metas = {
    description: page.description, "og:title": page.title, "og:description": page.description,
    "og:url": url, "og:locale": "en_PK", "og:image:type": "image/png",
    "twitter:title": page.title, "twitter:description": page.description,
    "twitter:image": `${origin}/og-image.png`,
    "twitter:image:alt": "Aamir Iqbal, full-stack developer in Swat, Pakistan",
    robots: "index, follow, max-image-preview:large",
    ...(isHome ? {
      "google-site-verification": "W4VlYD3tZuE8wnq3O9t3etgvzcB2GLnIDQAaZg8CGCM",
      "msvalidate.01": "9EB153D51EC0A5B1F19E190F2EAA9F7A",
    } : {}),
  };
  const additions = [];
  for (const [key, value] of Object.entries(metas)) {
    const attribute = key.startsWith("og:") ? "property" : "name";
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

const images = (page) => [...new Set(findAll(page.dom, (n) => n.tagName === "img" && attr(n, "src")?.startsWith("/portfolio/")).map((n) => absolute(attr(n, "src"))))];
shared("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<!-- Aamir Iqbal: canonical, indexable pages only. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map((p) => `  <url>\n    <loc>${absolute(p.path)}</loc>\n    <lastmod>${p.kind ? storiesUpdated : portfolioUpdated}</lastmod>\n${images(p).map((image) => `    <image:image><image:loc>${escape(image)}</image:loc></image:image>`).join("\n")}\n  </url>`).join("\n")}
</urlset>
`);
shared("feed.xml", `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Aamir Iqbal — Engineering notes</title>
    <link>${origin}/#notes</link>
    <description>Notes on building web products, by Aamir Iqbal.</description>
    <language>en</language>
    <atom:link href="${origin}/feed.xml" rel="self" type="application/rss+xml" />
${feedNotes.map((note) => `    <item>\n      <title>${escape(note.title)}</title>\n      <link>${note.url}</link>\n      <guid isPermaLink="true">${note.url}</guid>\n      <author>${email} (Aamir Iqbal)</author>\n      <description>${escape(note.body)}</description>\n    </item>`).join("\n")}
  </channel>
</rss>
`);
const summary = `# Aamir Iqbal\n\n> ${metadata["index.html"].description}\n\nAamir founded 404 Tech while studying computer science at the University of Engineering & Technology Peshawar. The portfolio includes shipped work, demos, concepts and creative experiments; each project description states its scope.\n\n## Portfolio\n\n- [Profile and featured work](${origin}/): Biography, three featured projects, engineering notes and contact details.\n- [All projects](${origin}/work.html): Complete archive with public demo, source and repository links.\n\n## Projects\n\n${projects.map((p) => `- [${p.name}](${projectUrl(p)}): ${p.description}`).join("\n")}\n\n## Engineering notes\n\n- [Engineering notes](${origin}/#notes): Architecture, interfaces, AI, performance, maintenance, the TypeScript stack and collaboration.\n- [RSS feed](${origin}/feed.xml): The seven notes, with their text and permanent links.\n\n## Contact and identity\n\n- Email: ${email}\n- [GitHub](${person.sameAs[0]}): Public repositories.\n- [LinkedIn](${person.sameAs[1]}): Profile and public project announcements.\n\n## Optional\n\n- [Full text](${origin}/llms-full.txt): Portfolio descriptions, source links and engineering notes.\n`;
const readingLinks = storyPages.map(p=>`- [${p.heading}](${absolute(p.path)}): ${p.description}`).join("\n");
shared("llms.txt", summary.replace("## Engineering notes",`## Project stories and technical writing\n\n${readingLinks}\n\n## Engineering notes`).replace("The seven notes, with their text and permanent links.","The technical article and seven notes, with text and permanent links."));
const biography = findAll(find(home.dom, (n) => hasClass(n, "bio")), (n) => n.tagName === "p").map(cleanText).join("\n\n");
shared("llms-full.txt", `# Aamir Iqbal — Portfolio text\n\nSource: ${origin}/\nArchive: ${origin}/work.html\nLanguage: English\n\n## Profile\n\n${biography}\n\nBased in Swat, Khyber Pakhtunkhwa, Pakistan.\nEmail: ${email}\nGitHub: ${person.sameAs[0]}\nLinkedIn: ${person.sameAs[1]}\n\n## Projects\n\n${projects.map((p) => `### ${p.name}\n\n${p.category}\n${projectUrl(p)}\n\n${p.description}\n\n${p.sources.map((s) => `- ${s.label}: ${s.url}`).join("\n")}`).join("\n\n")}\n\n## Engineering notes\n\n${notes.map((n) => `### ${n.title}\n\n${origin}/#${n.id}\n\n${n.body}`).join("\n\n")}\n\n## Project stories and technical writing\n\n${storyPages.map(p=>`### ${p.heading}\n\n${absolute(p.path)}\n\n${p.lead}\n\n${storyText(p)}\n\nPrimary source: ${p.sourceUrl}`).join("\n\n")}\n`);
if (stale.length) throw Error(`Generated SEO files are stale. Run npm run seo:sync:\n${stale.join("\n")}`);
console.log(`${checkOnly ? "Verified" : "Synced"} SEO for ${pages.length} pages, ${projects.length} projects and ${notes.length} notes (${fileURLToPath(root)}).`);
