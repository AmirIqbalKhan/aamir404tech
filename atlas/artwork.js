// These label panels share a texture with each project's own screenshot.
const editions = {
  "parti-desktop": ["#eee7d9", "#601e2f", "Parti", "parti-terrace.webp"],
  klyro: ["#eab2a0", "#41192e", "Klyro", "klyro-studio.webp"],
  mp: ["#ed4435", "#201a18", "M&P"],
  bite: ["#e0eb54", "#17181b", "BITE"],
  homefly: ["#faaa66", "#39251e", "HomeFLY"],
  taleemx: ["#bae4dc", "#153d38", "TaleemX"],
  shopask: ["#aea6fb", "#251b48", "ShopAsk"],
  cms: ["#abdf89", "#123b2a", "CMS"],
  nexora: ["#f4bf5a", "#312719", "Nexora"],
  homedrive: ["#abd5eb", "#172c3a", "HomeDrive"],
  brand: ["#c04b30", "#fff0b9", "Midnight Koi"],
  code: ["#425bc4", "#f3efd8", "Code / Film"],
};

export function edition(project) {
  return editions[project.id] ?? ["#ddd8be", "#211f1c", project.name];
}

export async function makeArtwork(project, index) {
  const [paper, ink, title, cover] = edition(project);
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 480;
  const ctx = canvas.getContext("2d");
  const split = 340;
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = ink;
  ctx.font = "20px monospace";
  ctx.fillText(String(index + 1).padStart(2, "0") + "  /  A.IQBAL", 26, 44);
  ctx.fillRect(26, 66, split - 52, 2);
  const serif = ["parti-desktop", "brand", "klyro"].includes(project.id);
  let size = 85;
  const font = () => (serif ? "italic " : "bold ") + size + "px " + (serif ? "Georgia" : "Hanken, sans-serif");
  ctx.font = font();
  while (ctx.measureText(title).width > split - 42 && size > 26) { size -= 2; ctx.font = font(); }
  ctx.fillText(title, 22, 268);
  ctx.font = "18px monospace";
  ctx.fillText(project.category.toUpperCase(), 26, 445, split - 48);
  ctx.fillRect(26, 405, split - 52, 2);

  const img = new Image();
  const thumbnail = project.thumbnail || project.image;
  img.src = cover ? "/portfolio/" + cover : thumbnail;
  try {
    await img.decode();
    const width = canvas.width - split;
    ctx.save();
    ctx.beginPath();
    ctx.rect(split, 0, width, canvas.height);
    ctx.clip();
    if (img.height > img.width * 1.1) {
      ctx.fillStyle = ink;
      ctx.fillRect(split, 0, width, canvas.height);
      const scale = canvas.height * 0.93 / img.height;
      ctx.drawImage(img, split + (width - img.width * scale) / 2, canvas.height * 0.035, img.width * scale, img.height * scale);
    } else {
      const scale = Math.max(width / img.width, canvas.height / img.height);
      ctx.drawImage(img, split + (width - img.width * scale) / 2, (canvas.height - img.height * scale) / 2, img.width * scale, img.height * scale);
    }
    ctx.restore();
  } catch {
    ctx.fillText(project.name, split + 32, 245, 535);
  }
  return canvas;
}
