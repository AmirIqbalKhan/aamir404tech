import { projects, state } from "./state.js";
import { edition } from "./artwork.js";
import { films, showFilm } from "./films.js";

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}
function link(text, href, className) {
  const a = node("a", text, className);
  a.href = href;
  return a;
}
const routeFor = (project) => "project/" + project.id;
const prefix = "#atlas/";

export function createUI(stage) {
  const viewport = stage.querySelector(".atlas-viewport");
  const selection = stage.querySelector("[data-selected-link]");
  const category = stage.querySelector("[data-selected-category]");
  const name = stage.querySelector("[data-selected-name]");
  const tip = stage.querySelector(".atlas-tip");
  const sheet = node("dialog", "", "atlas-sheet");
  sheet.setAttribute("aria-labelledby", "atlas-panel-title");
  const frame = node("div", "", "atlas-sheet-frame");
  const toolbar = node("div", "", "atlas-sheet-bar");
  const back = link("Project index", prefix + "index", "atlas-back");
  const filmTitle = node("h2");
  filmTitle.id = "atlas-panel-title";
  const close = node("button", "Close ×");
  close.type = "button";
  toolbar.append(back, close);
  const content = node("div", "", "atlas-sheet-content");
  frame.append(toolbar, content);
  sheet.append(frame);
  document.body.append(sheet);
  let opener;
  let openedAt;

  sheet.addEventListener("close", () => {
    // History traversal can refocus the #motion section after popstate.
    if (!sheet.open && opener?.matches(".film-link, .reel") && openedAt.url === location.href) {
      window.scrollTo({ top: openedAt.scroll, behavior: "instant" });
      opener.focus({ preventScroll: true });
    }
  });

  function select(index) {
    state.selected = index;
    const project = projects[index];
    name.textContent = project.name;
    category.textContent = project.category;
    selection.href = "/work.html#" + project.id;
  }
  function hover(mesh, event) {
    state.hover = mesh?.userData.index ?? null;
    tip.hidden = !mesh || event.pointerType === "touch";
    viewport.classList.toggle("on-print", !!mesh);
    if (!mesh) return;
    select(mesh.userData.index);
    tip.textContent = projects[state.selected].name + " ↗";
    const r = stage.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(event.clientX - r.left + 15, r.width - tip.offsetWidth - 8)) + "px";
    tip.style.top = Math.max(8, Math.min(event.clientY - r.top + 15, r.height - tip.offsetHeight - 8)) + "px";
  }
  function heading(kicker, title) {
    const h = node("h2", title);
    h.id = "atlas-panel-title";
    content.append(node("p", kicker, "atlas-kicker"), h);
  }
  function showProject(index) {
    select(index);
    const p = projects[index];
    heading(p.category, p.name);
    const gallery = node("div", "", "atlas-proof");
    const [paper, ink, , cover] = edition(p);
    gallery.style.setProperty("--paper", paper);
    gallery.style.setProperty("--print-ink", ink);
    const image = node("img");
    image.src = p.image;
    image.alt = p.alt;
    const fullImage = link("", p.image, "atlas-full-image");
    fullImage.setAttribute("aria-label", "Open full-size image of " + p.name);
    fullImage.append(image);
    gallery.append(fullImage);
    if (cover) {
      const extra = node("img", "", "atlas-cover");
      extra.src = "/portfolio/" + cover;
      extra.alt = p.id === "parti-desktop" ? "Exterior of the Terrace House example modeled in Parti." : "Designers reviewing page wireframes in Klyro’s studio campaign.";
      gallery.append(extra);
    }
    content.append(gallery, node("p", p.description, "atlas-summary"));
    const links = node("div", "", "atlas-source-links");
    for (const source of p.links) links.append(link(source.label + " ↗", source.href));
    content.append(links);
    const next = projects[(index + 1) % projects.length];
    const previous = projects[(index + projects.length - 1) % projects.length];
    const nav = node("nav", "", "atlas-sequence");
    nav.setAttribute("aria-label", "Browse projects");
    nav.append(link("← Previous", prefix + routeFor(previous)), link("Next project →", prefix + routeFor(next)));
    content.append(nav);
  }
  function showIndex() {
    heading(projects.length + " projects", "Project index");
    const list = node("ol", "", "atlas-directory");
    projects.forEach((p, i) => {
      const row = node("li");
      const a = link("", prefix + routeFor(p));
      const art = node("img");
      art.src = p.image;
      art.alt = "";
      a.append(node("small", String(i + 1).padStart(2, "0")), art, node("span", p.name), node("i", "↗"));
      row.append(a);
      list.append(row);
    });
    const links = node("div", "", "atlas-source-links");
    links.append(link("Open full archive ↗", "/work.html"), link("Motion graphics ↓", "#motion"));
    content.append(list, links);
  }
  function showAbout() {
    heading("About", "Aamir Iqbal");
    const portrait = document.querySelector(".portrait img").cloneNode();
    portrait.loading = "eager";
    portrait.className = "atlas-portrait";
    content.append(portrait);
    for (const p of document.querySelectorAll(".bio > p")) content.append(p.cloneNode(true));
    const links = node("div", "", "atlas-source-links");
    links.append(link("GitHub ↗", "https://github.com/AmirIqbalKhan"), link("Engineering notes ↓", "#notes"));
    content.append(links);
  }
  function showContact() {
    heading("Contact", "Start a project");
    content.append(node("p", "Tell me what you’re building and where you need a hand.", "atlas-summary"));
    const address = document.querySelector(".email-row a");
    content.append(link(address.textContent + " ↗", address.href, "atlas-email"));
    const form = node("form", "", "atlas-brief");
    const label = node("label", "Project brief");
    label.htmlFor = "atlas-brief";
    const brief = node("textarea");
    brief.id = label.htmlFor;
    brief.rows = 5;
    brief.required = true;
    const send = node("button", "Open email draft ↗");
    send.type = "submit";
    form.append(label, brief, send);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      location.href = address.href + "?subject=Portfolio%20enquiry&body=" + encodeURIComponent(brief.value.trim());
    });
    content.append(form);
  }

  function render() {
    const route = location.hash.startsWith(prefix) ? location.hash.slice(prefix.length) : "";
    const index = projects.findIndex((p) => route === routeFor(p));
    const film = films.get(route);
    if (film && sheet.open && sheet.dataset.route === route) return;
    const video = content.querySelector("video");
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
      video.remove();
    }
    if (!film && index < 0 && !["index", "about", "contact"].includes(route)) {
      if (sheet.open) {
        sheet.close();
        document.documentElement.classList.remove("atlas-panel-open");
        if (!location.hash || location.hash === "#top") opener?.focus({ preventScroll: true });
      }
      state.panel = false;
      return;
    }
    state.panel = true;
    state.hover = null;
    tip.hidden = true;
    content.replaceChildren();
    back.hidden = route === "index" || !!film;
    if (film) toolbar.prepend(filmTitle);
    else filmTitle.remove();
    sheet.dataset.route = route;
    sheet.dataset.view = film ? "reel" : index >= 0 ? "project" : route;
    if (index >= 0) showProject(index);
    else if (route === "index") showIndex();
    else if (route === "about") showAbout();
    else if (film) showFilm(film, content, filmTitle);
    else showContact();
    if (!sheet.open) {
      opener = document.activeElement instanceof HTMLElement ? document.activeElement : viewport;
      openedAt = { url: history.state?.returnTo, scroll: window.scrollY };
      document.documentElement.classList.add("atlas-panel-open");
      sheet.showModal();
    }
    close.focus({ preventScroll: true });
    frame.scrollTop = 0;
  }
  function open(route) {
    if (location.hash === prefix + route) return;
    const fromPanel = location.hash.startsWith(prefix);
    // A visit to the globe creates one history entry; paging through the sheet replaces it.
    const entry = { atlasPanel: true, returnTo: fromPanel ? history.state?.returnTo : location.href };
    history[fromPanel ? "replaceState" : "pushState"](entry, "", prefix + route);
    render();
  }
  function dismiss() {
    if (history.state?.atlasPanel && history.state.returnTo) history.back();
    else {
      history.replaceState(null, "", location.pathname + location.search);
      render();
    }
  }
  let lastTurn = 0, wheelTravel = 0, lastWheel = 0;
  function turnProject(direction) {
    const next = (state.selected + direction + projects.length) % projects.length;
    open(routeFor(projects[next]));
    lastTurn = performance.now();
    wheelTravel = 0;
  }
  frame.addEventListener("wheel", (event) => {
    if (sheet.dataset.view !== "project" || event.ctrlKey) return;
    const down = event.deltaY > 0;
    const edge = down ? frame.scrollTop + frame.clientHeight >= frame.scrollHeight - 1 : frame.scrollTop <= 1;
    if (!edge) { wheelTravel = 0; return; }
    const now = performance.now();
    if (now - lastWheel > 220 || Math.sign(wheelTravel) !== Math.sign(event.deltaY)) wheelTravel = 0;
    lastWheel = now;
    if (now - lastTurn < 850) return;
    wheelTravel += event.deltaY * (event.deltaMode === 1 ? 16 : 1);
    if (Math.abs(wheelTravel) > 90) turnProject(down ? 1 : -1);
  }, { passive: true });
  sheet.addEventListener("keydown", (event) => {
    if (sheet.dataset.view !== "project" || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    turnProject(event.key === "ArrowRight" ? 1 : -1);
  });
  close.addEventListener("click", dismiss);
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); dismiss(); });
  sheet.addEventListener("click", (e) => { if (e.target === sheet) dismiss(); });
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const a = event.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href");
    const route = a.dataset.view || (a === selection ? routeFor(projects[state.selected]) : href?.startsWith(prefix) ? href.slice(prefix.length) : null);
    if (route) { event.preventDefault(); open(route); }
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("popstate", render);
  render();
  return { hover, select, openProject(index) { open(routeFor(projects[index])); } };
}
