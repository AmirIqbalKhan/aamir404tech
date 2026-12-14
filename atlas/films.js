const gallery = document.querySelector("#motion");
const more = gallery.querySelector("#more-films");
const toggle = gallery.querySelector("[aria-controls='more-films']");
const cards = [...gallery.querySelectorAll(".film-link")];

export const films = new Map(
  [...gallery.querySelectorAll("a[data-view]")].map((link) => [link.dataset.view, link]),
);

function expandGallery(expanded) {
  more.hidden = !expanded;
  toggle.setAttribute("aria-expanded", String(expanded));
  toggle.textContent = expanded ? "Show fewer ↑" : `View all ${cards.length} films ↓`;
}

toggle.addEventListener("click", () => expandGallery(more.hidden));
toggle.hidden = false;
expandGallery(false);

// With JavaScript disabled the alternate cuts are direct links under each poster.
for (const cuts of gallery.querySelectorAll(".film-cuts")) cuts.hidden = true;

function playerLink(source, label) {
  const link = document.createElement("a");
  link.href = source.href;
  link.dataset.view = source.dataset.view;
  link.textContent = label;
  return link;
}

export function showFilm(source, content, title) {
  const card = source.closest(".film");
  const primary = card.querySelector(".film-link");
  const name = primary.querySelector(".film-title").textContent;
  const subtitle = primary.querySelector(".film-subtitle").textContent;
  title.textContent = name + " · " + subtitle;
  content.dataset.format = source.dataset.format || "landscape";

  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.src = source.href;
  video.setAttribute("aria-label", source === primary ? title.textContent : name + " · " + source.textContent);
  if (source === primary) video.poster = primary.querySelector("img").src;
  if (source.dataset.captions) {
    const track = document.createElement("track");
    track.kind = "captions";
    track.srclang = "en";
    track.label = "English";
    track.src = source.dataset.captions;
    video.append(track);
  }

  const fallback = document.createElement("a");
  fallback.href = source.href;
  fallback.textContent = "Open video file ↗";
  video.append(fallback);
  video.addEventListener("error", () => {
    if (video.hasAttribute("src")) video.replaceWith(fallback);
  });
  content.append(video);

  const cuts = card.querySelector(".film-cuts");
  if (cuts) {
    const versions = document.createElement("nav");
    versions.setAttribute("aria-label", "Film versions");
    versions.className = "film-versions";
    for (const cut of [primary, ...cuts.children]) {
      const link = playerLink(cut, cut === primary ? "Original" : cut.textContent);
      if (cut === source) link.setAttribute("aria-current", "true");
      versions.append(link);
    }
    content.append(versions);
  }

  const index = cards.indexOf(primary);
  const navigation = document.createElement("nav");
  navigation.setAttribute("aria-label", "Browse films");
  navigation.className = "film-sequence";
  navigation.append(
    playerLink(cards.at(index - 1), "← Previous"),
    `${index + 1} / ${cards.length}`,
    playerLink(cards[(index + 1) % cards.length], "Next film →"),
  );
  content.append(navigation);
  // Native controls are available when a direct link needs a playback gesture.
  video.play().catch(() => {});
}
