// Serve the pinned browser runtime from our origin. No model weights are
// bundled with the app or fetched when someone opens the settings dialog.
import { copyFile, mkdir } from "node:fs/promises";
const target = "public/translation-runtime";
await mkdir(target, { recursive: true });
const dist = "node_modules/@huggingface/transformers/dist";
for (const file of [
  "transformers.min.js",
  "ort-wasm-simd-threaded.jsep.mjs",
  "ort-wasm-simd-threaded.jsep.wasm",
]) {
  await copyFile(dist + "/" + file, target + "/" + file);
}
await copyFile(
  "node_modules/tinyld/dist/tinyld.normal.browser.js",
  target + "/detect.js",
);
await copyFile(dist + "/../LICENSE", target + "/transformers-LICENSE.txt");
await copyFile("node_modules/tinyld/license", target + "/tinyld-LICENSE.txt");
