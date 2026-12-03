import { chromium } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  viewport: { width: 1200, height: 675 },
  deviceScaleFactor: 1,
});
const assets = new URL("../public/", import.meta.url);
const [portrait, sans, display, favicon] = await Promise.all([
  readFile(new URL("portfolio/aamir-iqbal.webp", assets), "base64"),
  readFile(new URL("fonts/hanken-grotesk.woff2", assets), "base64"),
  readFile(new URL("fonts/bricolage-grotesque.woff2", assets), "base64"),
  readFile(new URL("favicon.svg", assets), "utf8"),
]);
await page.setContent(`
  <style>
    @font-face { font-family: Body; src: url(data:font/woff2;base64,${sans}); }
    @font-face { font-family: Display; font-weight: 400 800; src: url(data:font/woff2;base64,${display}); }
    * { box-sizing: border-box; }
    body { margin: 0; width: 1200px; height: 675px; background: #f3f1e9; color: #1b241f;
      display: grid; grid-template-columns: 1fr 400px; gap: 32px; align-items: center; padding: 56px; }
    p { font: 29px Body; margin: 0; }
    h1 { font: 690 118px/.9 Display; letter-spacing: -.048em; margin: 34px 0; }
    .loc { font: 20px monospace; text-transform: uppercase; display: flex; align-items: center; gap: 12px; }
    .loc::before { content: ""; width: 12px; height: 12px; background: #ff693e; border-radius: 50%; }
    img { width: 400px; height: 400px; }
  </style>
  <main><p class="loc">Swat, Pakistan</p><h1>Aamir<br>Iqbal</h1><p>Full-stack developer</p></main>
  <img src="data:image/webp;base64,${portrait}">
`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og-image.png" });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(
  "<style>body{margin:0;background:#ff693e}svg{width:180px;height:180px}</style>" +
    favicon,
);
await page.screenshot({ path: "public/apple-touch-icon.png" });
await page.setViewportSize({ width: 32, height: 32 });
await page.setContent(
  "<style>body{margin:0}svg{width:32px;height:32px}</style>" + favicon,
);
const icon = await page.screenshot({ omitBackground: true });
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 32;
header[7] = 32;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(icon.length, 14);
header.writeUInt32LE(22, 18);
await writeFile("public/favicon.ico", Buffer.concat([header, icon]));
for (const name of ["og-image.png", "favicon.ico", "apple-touch-icon.png"])
  await writeFile(name, await readFile("public/" + name));
await browser.close();
console.log("Generated social preview, touch icon, and favicon.");
