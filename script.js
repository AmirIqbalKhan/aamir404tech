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
