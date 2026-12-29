import { BACKENDAPI } from "@/types/url";

export type Reading = {
  language: string;
  mode: "off" | "device" | "google";
  cloudAvailable: boolean;
  localOnly?: boolean;
};

export const languages: Record<string, string> = {
  en: "English",
  hi: "Hindi · हिन्दी",
  bn: "Bengali · বাংলা",
  mr: "Marathi · मराठी",
  ta: "Tamil · தமிழ்",
  te: "Telugu · తెలుగు",
  gu: "Gujarati · ગુજરાતી",
  kn: "Kannada · ಕನ್ನಡ",
  ml: "Malayalam · മലയാളം",
  pa: "Punjabi · ਪੰਜਾਬੀ",
  ur: "Urdu · اردو",
  or: "Odia · ଓଡ଼ିଆ",
  as: "Assamese · অসমীয়া",
  ne: "Nepali · नेपाली",
  ar: "Arabic · العربية",
  ja: "Japanese · 日本語",
  ko: "Korean · 한국어",
  "zh-CN": "Chinese · 简体中文",
  es: "Spanish · Español",
  fr: "French · Français",
  de: "German · Deutsch",
  it: "Italian · Italiano",
  pt: "Portuguese · Português",
  ru: "Russian · Русский",
};

// Scope local preferences to the signed-in account, including on shared devices.
// Cloud mode always requires fresh server consent and is never restored locally.
const localKey = (account: number) => "omnify:reading:" + account;
export function localReading(account: number): Reading {
  try {
    const value = JSON.parse(localStorage.getItem(localKey(account)) ?? "null");
    if (
      value &&
      Object.hasOwn(languages, value.language) &&
      (value.mode === "device" || value.mode === "off")
    ) {
      return {
        language: value.language,
        mode: value.mode,
        localOnly: true,
        cloudAvailable: false,
      };
    }
  } catch {
    /* Storage may be disabled or contain an older format. */
  }
  return {
    language: "en",
    mode: "off",
    localOnly: true,
    cloudAvailable: false,
  };
}

export async function readPreferences(account: number): Promise<Reading> {
  try {
    const remote = await chatRequest<Reading>("language");
    if (!remote.localOnly) {
      // A previous offline opt-out must not silently re-enable cloud translation.
      if (localStorage.getItem(localKey(account))) {
        return {
          ...localReading(account),
          cloudAvailable: remote.cloudAvailable,
        };
      }
      return remote;
    }
  } catch {
    /* The original messages and browser translation remain available. */
  }
  return localReading(account);
}

export async function savePreferences(
  account: number,
  language: string,
  mode: Reading["mode"],
): Promise<Reading> {
  try {
    const result = await chatRequest<Reading>("language", "PATCH", {
      language,
      mode,
    });
    try {
      localStorage.removeItem(localKey(account));
    } catch {
      /* Saved remotely. */
    }
    return result;
  } catch (error) {
    if (mode === "google" || !localStorage.getItem("user_token")) throw error;
    localStorage.setItem(localKey(account), JSON.stringify({ language, mode }));
    return localReading(account);
  }
}

export async function chatRequest<T>(
  path: string,
  method = "GET",
  body?: object,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(BACKENDAPI + "/api/v1/c/" + path, {
    method,
    cache: "no-store",
    signal:
      signal ?? (path === "language" ? AbortSignal.timeout(6500) : undefined),
    headers: {
      Authorization: "Bearer " + localStorage.getItem("user_token"),
      "Content-Type": "application/json",
    },
    body: body && JSON.stringify(body),
  });
  if (response.status === 401) {
    localStorage.removeItem("user_token");
    location.replace("/login");
    throw Error("Sign in again");
  }
  if (response.status === 429) throw Error("Retry in a minute");
  if (!response.ok) {
    if (path === "profile" || path.startsWith("blocks")) {
      const failure = await response.json().catch(() => null);
      if (failure?.message) throw Error(failure.message);
    }
    throw Error("Could not complete chat request");
  }
  return response.json();
}

type Detector = {
  detect(
    text: string,
  ): Promise<{ detectedLanguage: string; confidence: number }[]>;
};
type Pair = { sourceLanguage: string; targetLanguage: string };
type Engine = { translate(text: string): Promise<string>; destroy(): void };
type BrowserAI = {
  LanguageDetector?: {
    availability(): Promise<string>;
    create(): Promise<Detector>;
  };
  Translator?: {
    availability(pair: Pair): Promise<string>;
    create(pair: Pair): Promise<Engine>;
  };
};
const browser = globalThis as BrowserAI;
let detector: Promise<Detector> | undefined;
export async function prepareDetector() {
  const api = browser.LanguageDetector;
  if (!api || (await api.availability()) === "unavailable")
    throw Error("Language detection unavailable");
  detector ??= api.create().catch((error) => {
    detector = undefined;
    throw error;
  });
  return detector;
}

export class PackNeeded extends Error {
  constructor(
    readonly size = "",
    readonly source?: string,
  ) {
    super("Download language pack");
  }
}

export class PairUnavailable extends Error {}

let worker: Worker | undefined;
let sequence = 0;
const pending = new Map<
  number,
  { resolve: (value: string) => void; reject: (error: Error) => void }
>();
let idle: ReturnType<typeof setTimeout> | undefined;
function releaseWorker() {
  if (pending.size) return;
  clearTimeout(idle);
  idle = setTimeout(() => {
    worker?.terminate();
    worker = undefined;
  }, 120000);
}

function localPack(
  text: string,
  source: string | undefined,
  language: string,
  download: boolean,
  signal: AbortSignal,
) {
  if (signal.aborted) throw signal.reason;
  if (!worker) {
    worker = new Worker("/translation-worker.js", { type: "module" });
    worker.onmessage = ({ data }) => {
      if (data.ready) {
        window.dispatchEvent(new Event("omnify-pack-ready"));
        return;
      }
      const job = pending.get(data.id);
      if (!job) return;
      if (data.pack) job.reject(new PackNeeded(data.pack, data.source));
      else if (data.unsupported) job.reject(new PairUnavailable());
      else if (data.failed) job.reject(new Error("Translation unavailable"));
      else job.resolve(data.result);
    };
    worker.onerror = () => {
      worker?.terminate();
      worker = undefined;
      for (const job of pending.values())
        job.reject(new Error("Translation unavailable"));
    };
  }
  clearTimeout(idle);
  const id = ++sequence;
  const cancel = () => pending.get(id)?.reject(signal.reason);
  return new Promise<string>((resolve, reject) => {
    pending.set(id, { resolve, reject });
    signal.addEventListener("abort", cancel, { once: true });
    worker!.postMessage({ id, text, source, language, download });
  }).finally(() => {
    pending.delete(id);
    signal.removeEventListener("abort", cancel);
    releaseWorker();
  });
}

// Saving a preference never requires a browser API or a model download.
// A native download and a fallback pack require separate user gestures.
export async function onDevice(
  text: string,
  language: string,
  pack: PackNeeded | undefined,
  signal: AbortSignal,
) {
  if (!/\p{L}/u.test(text)) return text;
  let source = pack?.source;
  const api = browser.Translator;
  if (!pack?.size && api && browser.LanguageDetector) {
    try {
      if (
        !pack &&
        !detector &&
        (await browser.LanguageDetector.availability()) === "downloadable"
      )
        throw new PackNeeded();
      const [best] = await (await prepareDetector()).detect(text);
      if (best && best.detectedLanguage !== "und" && best.confidence >= 0.35) {
        source = best.detectedLanguage;
        if (source.split("-")[0] === language.split("-")[0]) return text;
        const pair = { sourceLanguage: source, targetLanguage: language };
        const availability = await api.availability(pair);
        if (availability === "downloadable" && !pack) throw new PackNeeded();
        if (availability !== "unavailable") {
          const engine = await api.create(pair);
          try {
            return await engine.translate(text);
          } finally {
            engine.destroy();
          }
        }
      }
    } catch (error) {
      if (error instanceof PackNeeded) throw error;
    }
  }
  return localPack(text, source, language, !!pack?.size, signal);
}
