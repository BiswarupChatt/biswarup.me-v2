// Renders the CV PDF named in src/content/profile.json to the image shown on the
// CV page. Runs automatically before dev, build and test.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const WIDTH = 1414;
const root = new URL("../", import.meta.url);
// pdf.js needs paths ending in "/", also on Windows.
const pdfjs = (folder) =>
  fileURLToPath(new URL(`node_modules/pdfjs-dist/${folder}/`, root)).replaceAll(
    "\\",
    "/"
  );

const { cv } = JSON.parse(
  await readFile(new URL("src/content/profile.json", root), "utf8")
);
const pdf = await getDocument({
  data: new Uint8Array(await readFile(new URL(`.${cv}`, root))),
  standardFontDataUrl: pdfjs("standard_fonts"),
  cMapUrl: pdfjs("cmaps"),
}).promise;

const pages = [];
for (let number = 1; number <= pdf.numPages; number++) {
  const page = await pdf.getPage(number);
  const scale = WIDTH / page.getViewport({ scale: 1 }).width;
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(WIDTH, Math.round(viewport.height));
  await page.render({ canvas, viewport }).promise;
  pages.push(canvas);
}

// Stack the pages into one image.
const height = pages.reduce((total, page) => total + page.height, 0);
const preview = createCanvas(WIDTH, height);
const context = preview.getContext("2d");
let top = 0;
for (const page of pages) {
  context.drawImage(page, 0, top);
  top += page.height;
}

const output = new URL("src/generated/", root);
await mkdir(output, { recursive: true });
await writeFile(
  new URL("cv-preview.webp", output),
  await preview.encode("webp", 82)
);
console.log(`CV preview: ${pages.length} page(s), ${WIDTH}x${height}`);
