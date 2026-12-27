import { BACKENDAPI } from "@/types/url";

export type Reading = {
  language: string;
  mode: "off" | "device" | "google";
  cloudAvailable: boolean;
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

export async function chatRequest<T>(
  path: string,
  method = "GET",
  body?: object,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(BACKENDAPI + "/api/v1/c/" + path, {
    method,
    cache: "no-store",
    signal,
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
  if (!response.ok) throw Error("Could not complete chat request");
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
export function supportsDevice() {
  return !!(browser.LanguageDetector && browser.Translator);
}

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

export class PackNeeded extends Error {}

// Never switch to a network translator if a local language pair is unavailable.
export async function onDevice(
  text: string,
  language: string,
  allowDownload: boolean,
) {
  const api = browser.Translator;
  if (!api) throw Error("Use a supported browser");
  if (
    !allowDownload &&
    !detector &&
    (await browser.LanguageDetector?.availability()) === "downloadable"
  )
    throw new PackNeeded();
  const [best] = await (await prepareDetector()).detect(text);
  if (!best || best.detectedLanguage === "und" || best.confidence < 0.35)
    return text;
  const sourceLanguage = best.detectedLanguage;
  if (sourceLanguage.split("-")[0] === language.split("-")[0]) return text;
  const pair = { sourceLanguage, targetLanguage: language };
  const availability = await api.availability(pair);
  if (availability === "unavailable") throw Error("Unsupported language pair");
  if (availability === "downloadable" && !allowDownload) throw new PackNeeded();
  const engine = await api.create(pair);
  try {
    return await engine.translate(text);
  } finally {
    engine.destroy();
  }
}
