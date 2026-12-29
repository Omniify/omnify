// Only the model and its runtime are fetched. Chat text never leaves this worker.
import { detectAll } from "./translation-runtime/detect.js";

const multilingual = "m2m100_418M";
const revisions = {
  "opus-mt-en-hi": "7aad72006a1588a9c3485ed6203aed99eebbc872",
  "opus-mt-hi-en": "99853100ed9d932987a6816e8cf7b1b6742a6116",
  [multilingual]: "9c374f0b7aca709787cea97b047bfbbd1559d177",
};
const supported = new Set(
  "en hi bn mr ta gu kn ml pa ur or ne ar ja ko zh es fr de it pt ru".split(
    " ",
  ),
);

function detect(text) {
  const [best] = detectAll(text);
  if (/\p{Script=Devanagari}/u.test(text))
    return ["ne", "mr"].includes(best?.lang) ? best.lang : "hi";
  if (/\p{Script=Telugu}/u.test(text)) return "te";
  if (/\p{Script=Tamil}/u.test(text)) return "ta";
  if (/\p{Script=Kannada}/u.test(text)) return "kn";
  if (/\p{Script=Malayalam}/u.test(text)) return "ml";
  if (/\p{Script=Gujarati}/u.test(text)) return "gu";
  if (/\p{Script=Gurmukhi}/u.test(text)) return "pa";
  if (/\p{Script=Bengali}/u.test(text)) return "bn";
  if (/\p{Script=Oriya}/u.test(text)) return "or";
  if (/^[a-z\s!?.,']+$/i.test(text) && !(best?.accuracy > 0.25)) return "en";
  return best?.lang || (/[a-z]/i.test(text) ? "en" : "");
}

async function cached(model) {
  try {
    const cache = await caches.open("transformers-cache");
    const base =
      "https://huggingface.co/Xenova/" +
      model +
      "/resolve/" +
      revisions[model] +
      "/";
    const keys = new Set((await cache.keys()).map((key) => key.url));
    return [
      "config.json",
      "tokenizer_config.json",
      "tokenizer.json",
      "onnx/encoder_model_quantized.onnx",
      "onnx/decoder_model_merged_quantized.onnx",
    ].every((file) => keys.has(base + file));
  } catch {
    return false;
  }
}

let active, translator;
async function translate({ text, source, language, download }) {
  const src = source?.split("-")[0] || detect(text);
  const tgt = language.split("-")[0];
  if (!src || src === tgt) return { result: text };
  if (!supported.has(src) || !supported.has(tgt)) return { unsupported: true };
  const model = ["en-hi", "hi-en"].includes(src + "-" + tgt)
    ? "opus-mt-" + src + "-" + tgt
    : multilingual;
  if (active !== model) {
    if (!download && !(await cached(model)))
      return {
        source: src,
        pack: model === multilingual ? "≈660 MB" : "≈140 MB",
      };
    const { pipeline, env } =
      await import("./translation-runtime/transformers.min.js");
    env.allowLocalModels = false;
    env.backends.onnx.wasm.numThreads = 1;
    env.backends.onnx.wasm.wasmPaths = new URL(
      "./translation-runtime/",
      self.location.href,
    ).href;
    await translator?.dispose();
    active = translator = undefined;
    translator = await pipeline("translation", "Xenova/" + model, {
      revision: revisions[model],
      dtype: "q8",
      device: "wasm",
    });
    active = model;
    if (download) self.postMessage({ ready: true });
  }
  const options =
    model === multilingual ? { src_lang: src, tgt_lang: tgt } : {};
  const parts = [];
  // Keep long messages within the model's input window.
  for (const part of text.match(/[\s\S]{1,300}(?:\s|$)|[\s\S]{1,300}/gu)) {
    const [output] = await translator(part, {
      ...options,
      num_beams: 1,
      max_new_tokens: 384,
    });
    parts.push(output.translation_text.trim() || part);
  }
  return { result: parts.join(" ") };
}

// Serialize inference to limit memory on phones and share a single pack.
let queue = Promise.resolve();
self.onmessage = ({ data }) => {
  queue = queue.then(async () => {
    try {
      self.postMessage({ id: data.id, ...(await translate(data)) });
    } catch {
      self.postMessage({ id: data.id, failed: true });
    }
  });
};
