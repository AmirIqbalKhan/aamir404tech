const notes = document.querySelector(".notes-list");

if (notes) {
  const oldAnchors = {
    approach: "notes",
    studio: "about",
    process: "about",
    focus: "work",
    now: "about",
    more: "about",
    frameflow: "work",
    "swat-emeralds": "work",
  };

  function followAnchor() {
    const key = location.hash.slice(1);
    const target = document.getElementById(key);
    if (target?.matches(".note-detail")) {
      target.open = true;
      target.scrollIntoView();
      return;
    }

    if (key === "shopask") {
      location.replace("/work.html#shopask");
      return;
    }

    const replacement =
      oldAnchors[key] ?? (key.startsWith("panel-") ? "work" : "");
    if (replacement) {
      history.replaceState(null, "", "#" + replacement);
      document.getElementById(replacement).scrollIntoView();
    }
  }

  followAnchor();
  window.addEventListener("hashchange", followAnchor);
}

const copyButton = document.querySelector(".copy-email");
if (copyButton) {
  const status = document.querySelector(".copy-status");
  const address = document.querySelector(".email-row a").textContent;
  let timeout;
  copyButton.hidden = false;

  copyButton.addEventListener("click", async () => {
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = "Email address copied.";
    } catch {
      status.textContent = "Select the email address above to copy it.";
    }

    timeout = setTimeout(() => {
      status.textContent = "";
    }, 6500);
  });
}

const hero = document.querySelector(".hero");
if (hero) {
  const entrance = hero.getAnimations({ subtree: true })
    .filter(animation => animation.effect.getTiming().iterations !== Infinity);
  Promise.allSettled(entrance.map(animation => animation.finished))
    .then(() => hero.classList.add("is-entered"));
}

const reelType = document.querySelector(".reel-type");
if (reelType) {
  const label = "PLAY SHOWREEL  ✳  00:31  ✳  ";
  for (const [index, letter] of Array.from(label).entries()) {
    const span = document.createElement("span");
    span.textContent = letter;
    span.style.setProperty("--letter", (index * 360 / label.length) + "deg");
    reelType.append(span);
  }
}

const portrait = document.querySelector(".portrait");
if (portrait) {
  portrait.classList.add("is-developing");
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    portrait.classList.replace("is-developing", "is-done");
    observer.disconnect();
  });
  observer.observe(portrait);
}

const print = document.querySelector(".print");
if (print) {
  const interactive = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  print.addEventListener("pointermove", (event) => {
    if (!interactive.matches) return;
    const rect = print.getBoundingClientRect();
    print.style.setProperty("--px", ((event.clientX - rect.left) / rect.width - .5) * 20 + "px");
    print.style.setProperty("--py", ((event.clientY - rect.top) / rect.height - .5) * 20 + "px");
  });
  print.addEventListener("pointerleave", () => {
    print.style.removeProperty("--px");
    print.style.removeProperty("--py");
  });
}
