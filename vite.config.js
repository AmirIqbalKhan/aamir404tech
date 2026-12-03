import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { stories } from "./content/stories.mjs";

const hosting = JSON.parse(
  readFileSync(new URL("./vercel.json", import.meta.url), "utf8"),
);
const headers = Object.fromEntries(
  hosting.headers[0].headers.map(({ key, value }) => [key, value]),
);

export default defineConfig({
  preview: { headers },
  build: {
    target: "es2022",
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        work: fileURLToPath(new URL("./work.html", import.meta.url)),
        ...Object.fromEntries(stories.map((story) => [story.file.replaceAll("/", "-"), fileURLToPath(new URL(`./${story.file}`, import.meta.url))])),
      },
    },
  },
});
