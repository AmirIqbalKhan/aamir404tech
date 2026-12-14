import { test, expect } from "@playwright/test";
import { parse } from "parse5";
import { articles, publications } from "../content/stories.mjs";

const origin = "https://aamir404tech.vercel.app";
const routes = ["/", "/work.html", ...publications.map(page => page.path)];
const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
const all = (node, predicate) => [
  ...(predicate(node) ? [node] : []),
  ...(node.childNodes ?? []).flatMap((child) => all(child, predicate)),
];
const text = (node) => node.nodeName === "#text" ? node.value : (node.childNodes ?? []).map(text).join("");
const first = (dom, predicate) => all(dom, predicate)[0];
const meta = (dom, key) => attr(first(dom, (n) => n.tagName === "meta" && (attr(n, "name") === key || attr(n, "property") === key)), "content");

test("initial HTML connects canonical pages, identity and all archive projects", async ({ request }) => {
  const titles = [];
  const descriptions = [];
  for (const path of routes) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const errors = [];
    const dom = parse(await response.text(), {onParseError: error => errors.push(error.code)});
    expect(errors).toEqual([]);
    const canonicals = all(dom, (n) => n.tagName === "link" && attr(n, "rel") === "canonical");
    expect(canonicals).toHaveLength(1);
    expect(attr(canonicals[0], "href")).toBe(origin + path);
    expect(all(dom, (n) => n.tagName === "h1")).toHaveLength(1);
    expect(attr(first(dom, (n) => n.tagName === "html"), "lang")).toBe("en");
    const title = text(first(dom, (n) => n.tagName === "title"));
    titles.push(title);
    descriptions.push(meta(dom, "description"));
    expect(meta(dom, "og:title")).toBe(title);
    expect(meta(dom, "twitter:title")).toBe(title);
    expect(meta(dom, "twitter:description")).toBe(meta(dom, "description"));
    expect(meta(dom, "twitter:image")).toBe(meta(dom, "og:image"));
    expect(meta(dom, "robots")).not.toContain("noindex");
    const graph = JSON.parse(text(first(dom, (n) => attr(n, "type") === "application/ld+json")))["@graph"];
    const ids = graph.map((node) => node["@id"]);
    expect(new Set(ids).size).toBe(ids.length);
    function checkReferences(value) {
      if (!value || typeof value !== "object") return;
      if (value["@id"]) expect(ids).toContain(value["@id"]);
      Object.values(value).forEach(checkReferences);
    }
    graph.forEach(checkReferences);
    expect(graph.find((n) => n["@type"] === "WebSite").name).toBe("Aamir Iqbal");
    expect(graph.find((n) => n["@type"] === "Person").alumniOf).toBeUndefined();
    const works = graph.filter((n) => n["@type"] === "CreativeWork");
    const publication = publications.find(page => page.path === path);
    const workCount = path === "/" ? 3 : path === "/work.html" ? 12 : Number(!!publication.projectId);
    expect(works).toHaveLength(workCount);
    if (publication?.video) {
      const film = graph.find(entity => entity["@type"] === "VideoObject");
      const video = first(dom, n => n.tagName === "video");
      expect(film.contentUrl).toBe(origin + attr(video, "src"));
      expect(film.thumbnailUrl).toBe(origin + attr(video, "poster"));
      expect(film.duration).toBe(publication.video.duration);
      expect(attr(video, "preload")).toBe("none");
    }
    if (path === "/work.html") {
      const list = graph.find((n) => n["@type"] === "ItemList");
      expect(list.numberOfItems).toBe(works.length);
      expect(list.itemListElement.map((n) => n.position)).toEqual(works.map((_, i) => i + 1));
      for (const work of works) {
        const anchor = new URL(work["@id"]).hash.slice(1).replace(/-project$/, "");
        const article = first(dom, (n) => n.tagName === "article" && attr(n, "id") === anchor);
        expect(article).toBeTruthy();
        expect(text(first(article, (n) => n.tagName === "h3"))).toBe(work.name);
        expect(work.citation.every((url) => /^https:\/\//.test(url))).toBe(true);
      }
    }
    const highPriority = all(dom, node => attr(node, "fetchpriority") === "high");
    expect(highPriority).toHaveLength(1);
    const lead = highPriority[0];
    if (publication?.video) expect(attr(lead, "href")).toBe(attr(first(dom, n => n.tagName === "video"), "poster"));
    else expect(lead.tagName).toBe("img");
    expect(attr(lead, "loading")).not.toBe("lazy");
    expect(attr(lead, "fetchpriority")).toBe("high");
    if (publication?.kind === "article") {
      const isBlogPost = path.startsWith("/blog/");
      const article = graph.find((n) => n["@type"] === (isBlogPost ? "BlogPosting" : "TechArticle"));
      expect(meta(dom, "article:published_time")).toBe(article.datePublished);
      expect(article.datePublished).toBe(attr(first(dom, n => n.tagName === "time"), "datetime"));
      expect(article.image).toBe(meta(dom, "og:image"));
      expect(article.headline).toBe(text(first(dom, n => n.tagName === "h1")));
      expect(article.author["@id"]).toBe(origin + "/#person");
      expect(article.citation.length).toBeGreaterThan(isBlogPost ? 0 : 3);
    }
    if (path === "/") {
      expect(meta(dom,"google-site-verification")).toBeTruthy();
      expect(meta(dom,"msvalidate.01")).toBeTruthy();
    }
  }
  expect(new Set(titles).size).toBe(routes.length);
  expect(new Set(descriptions).size).toBe(routes.length);
});

test("internal links, project anchors and responsive image candidates resolve", async ({ request }) => {
  const documents = new Map();
  const assets = new Set();
  for (const path of routes) {
    documents.set(path, parse(await (await request.get(path)).text()));
  }
  for (const [path, dom] of documents) {
    for (const anchor of all(dom, (n) => n.tagName === "a")) {
      const url = new URL(attr(anchor, "href"), origin + path);
      if (url.origin !== origin) continue;
      if (documents.has(url.pathname)) {
        if (url.hash) expect(first(documents.get(url.pathname), (n) => attr(n, "id") === decodeURIComponent(url.hash.slice(1)))).toBeTruthy();
      } else assets.add(url.pathname);
    }
    for (const img of all(dom, (n) => n.tagName === "img")) {
      expect(attr(img, "alt")).toBeDefined();
      expect(Number(attr(img, "width"))).toBeGreaterThan(0);
      expect(Number(attr(img, "height"))).toBeGreaterThan(0);
      assets.add(attr(img, "src"));
      if (attr(img, "srcset")) {
        expect(attr(img, "sizes")).toBeTruthy();
        for (const candidate of attr(img, "srcset").split(",")) assets.add(candidate.trim().split(/\s+/)[0]);
      }
    }
  }
  for (const asset of assets) {
    const response = asset.endsWith(".mp4") ? await request.head(asset) : await request.get(asset);
    expect(response.status(), asset).toBe(200);
  }
});

test("sitemap and RSS are valid XML with canonical URLs and useful note content", async ({ page, request }) => {
  await page.goto("/");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const feed = await (await request.get("/feed.xml")).text();
  const result = await page.evaluate(({ sitemap, feed }) => {
    const parser = new DOMParser();
    const map = parser.parseFromString(sitemap, "application/xml");
    const rss = parser.parseFromString(feed, "application/xml");
    return {
      errors: map.getElementsByTagName("parsererror").length + rss.getElementsByTagName("parsererror").length,
      urls: [...map.getElementsByTagName("loc")].map((n) => n.textContent),
      videos: [...map.getElementsByTagNameNS("http://www.google.com/schemas/sitemap-video/1.1", "content_loc")].map(n => n.textContent),
      images: [...map.getElementsByTagName("url")].map(entry =>
        [...entry.getElementsByTagNameNS("http://www.google.com/schemas/sitemap-image/1.1", "loc")]
          .map(node => node.textContent)),
      notes: [...rss.getElementsByTagName("item")].map((n) => ({
        link: n.querySelector("link").textContent,
        body: n.querySelector("description").textContent,
      })),
    };
  }, { sitemap, feed });
  expect(result.errors).toBe(0);
  expect(result.urls).toEqual(routes.map(path=>origin+path));
  expect(result.videos).toEqual([origin + "/portfolio/showreel.mp4"]);
  for (const [index, path] of routes.entries()) {
    const dom = parse(await (await request.get(path)).text());
    const media = all(dom, node => node.tagName === "img" || node.tagName === "video");
    const images = media.map(node => attr(node, node.tagName === "video" ? "poster" : "src"))
      .filter(src => src?.startsWith("/portfolio/"));
    expect(result.images[index], path).toEqual([...new Set(images)].map(src => origin + src));
  }
  for (const image of new Set(result.images.flat())) expect((await request.get(new URL(image).pathname)).status()).toBe(200);
  expect(result.notes).toHaveLength(7 + articles.length);
  for (const note of result.notes) {
    const url = new URL(note.link);
    await page.goto(url.pathname);
    const content = url.hash ? await page.locator(url.hash).locator(".note-body").textContent()
      : await page.locator(".story-body :is(h2,p,li,caption,tr)").evaluateAll(nodes =>
        nodes.map(node => node.matches("tr") ? [...node.cells].map(cell => cell.textContent).join(" | ") : node.textContent).join(" "));
    expect(note.body.replace(/\s+/g, " ")).toBe(content.replace(/\s+/g, " ").trim());
  }
});
