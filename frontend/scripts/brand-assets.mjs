// Run from frontend with node scripts/brand-assets.mjs after updating the master SVG.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile("public/images/omnify.svg");
const mark = (size) =>
  sharp(svg, { density: 720 }).resize(size, size).png().toBuffer();

await writeFile("public/images/logo.png", await mark(256));
await sharp({
  create: { width: 180, height: 180, channels: 3, background: "white" },
})
  .composite([{ input: await mark(138) }])
  .png()
  .toFile("public/apple-touch-icon.png");

// ICO with PNG entries for normal, high-density and large browser tabs.
const sizes = [16, 32, 64];
const entries = await Promise.all(sizes.map(mark));
const header = Buffer.alloc(6 + 16 * entries.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(entries.length, 4);
let offset = header.length;
entries.forEach((png, i) => {
  const start = 6 + 16 * i;
  header[start] = header[start + 1] = sizes[i];
  header.writeUInt16LE(1, start + 4);
  header.writeUInt16LE(32, start + 6);
  header.writeUInt32LE(png.length, start + 8);
  header.writeUInt32LE(offset, start + 12);
  offset += png.length;
});
await writeFile("app/favicon.ico", Buffer.concat([header, ...entries]));

const card =
  Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="glow"><stop stop-color="white"/><stop offset="1" stop-color="#e9faf3"/></radialGradient></defs>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <text x="600" y="458" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-weight="bold" letter-spacing="-6" font-size="110" fill="#073f35">Omnify</text>
</svg>`);
await sharp(card)
  .composite([{ input: await mark(212), left: 494, top: 126 }])
  .png({ palette: true })
  .toFile("public/og.png");
