import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Languages, X } from "lucide-react";
import type { Message } from "@/lib/chat";
import {
  chatRequest,
  languages,
  onDevice,
  PackNeeded,
  savePreferences,
  PairUnavailable,
  type Reading,
} from "@/lib/translation";

export function LanguageButton({
  reading,
  open,
}: {
  reading?: Reading;
  open: () => void;
}) {
  const active = reading && reading.mode !== "off";
  return (
    <button
      className="language-button"
      aria-label="Message language"
      aria-haspopup="dialog"
      title={
        active
          ? "Reading in " + languages[reading.language]
          : "Message language"
      }
      onClick={open}
    >
      <Languages size={20} />
      {active && <span>{reading.language.split("-")[0]}</span>}
    </button>
  );
}

export function LanguageDialog({
  account,
  reading,
  save,
  close,
}: {
  account: number;
  reading: Reading;
  save: (next: Reading) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<Reading["mode"]>(
    reading.mode === "google" && !reading.cloudAvailable ? "off" : reading.mode,
  );
  const [language, setLanguage] = useState(reading.language);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  async function apply() {
    setBusy(true);
    setError("");
    try {
      const next = await savePreferences(account, language, mode);
      save(next);
      if (next.localOnly) toast("Saved in this browser.");
      close();
    } catch {
      setError("Couldn’t save. Check your connection and try again.");
      setBusy(false);
    }
  }
  return (
    <dialog
      className="reading-dialog"
      ref={dialog}
      aria-labelledby="reading-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!busy) close();
      }}
    >
      <div className="reading-heading">
        <Languages size={21} />
        <h2 id="reading-title">Message language</h2>
        <button
          aria-label="Close language settings"
          disabled={busy}
          onClick={close}
        >
          <X size={20} />
        </button>
      </div>
      <label>
        Read messages in
        <select
          value={language}
          disabled={busy}
          onChange={(e) => setLanguage(e.target.value)}
        >
          {Object.entries(languages).map(([code, name]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <fieldset disabled={busy}>
        <legend>Auto-translate</legend>
        <label>
          <input
            type="radio"
            name="translation"
            value="off"
            checked={mode === "off"}
            onChange={() => setMode("off")}
          />
          <span>
            Off<small>Always show the original text.</small>
          </span>
        </label>
        <label>
          <input
            type="radio"
            name="translation"
            value="device"
            checked={mode === "device"}
            onChange={() => setMode("device")}
          />
          <span>On</span>
        </label>
        {reading.cloudAvailable && (
          <label>
            <input
              type="radio"
              name="translation"
              value="google"
              checked={mode === "google"}
              onChange={() => setMode("google")}
            />
            <span>
              Translate with Google
              <small>
                Sends visible incoming message text to Google for translation.
              </small>
            </span>
          </label>
        )}
      </fieldset>
      {error && <p role="alert">{error}</p>}
      <button className="reading-save" disabled={busy} onClick={apply}>
        {busy ? "Saving…" : "Save preferences"}
      </button>
    </dialog>
  );
}

// Parent keys this component by message revision, account, language and mode.
export function IncomingText({
  message,
  reading,
}: {
  message: Message;
  reading: Reading;
}) {
  const { content, id, edited } = message;
  const { language, mode } = reading;
  const element = useRef<HTMLSpanElement>(null);
  const [translated, setTranslated] = useState("");
  const [original, setOriginal] = useState(false);
  const [problem, setProblem] = useState<Error>();
  const [busy, setBusy] = useState(false);
  const request = useRef<AbortController | null>(null);
  const run = useCallback(
    async (pack?: PackNeeded) => {
      request.current?.abort();
      const controller = new AbortController();
      request.current = controller;
      const { signal } = controller;
      setBusy(true);
      setProblem(undefined);
      try {
        const result =
          mode === "device"
            ? await onDevice(content, language, pack, signal)
            : (
                await chatRequest<{ translatedText: string }>(
                  "messages/" + id + "/translate",
                  "POST",
                  { language, edited },
                  signal,
                )
              ).translatedText;
        if (!signal.aborted && result !== content) setTranslated(result);
      } catch (error) {
        if (signal.aborted) return;
        if (
          error instanceof PackNeeded ||
          error instanceof PairUnavailable ||
          (error instanceof Error && error.message === "Retry in a minute")
        ) {
          setProblem(error);
        } else {
          setProblem(new Error("Retry translation"));
        }
      } finally {
        if (!signal.aborted) setBusy(false);
      }
    },
    [content, id, edited, mode, language],
  );
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void run();
    });
    observer.observe(element.current!);
    return () => {
      observer.disconnect();
      request.current?.abort();
    };
  }, [run]);
  useEffect(() => {
    if (!(problem instanceof PackNeeded) || !problem.size) return;
    const retry = () => void run();
    window.addEventListener("omnify-pack-ready", retry);
    return () => window.removeEventListener("omnify-pack-ready", retry);
  }, [problem, run]);
  const showing = !!translated && !original;
  return (
    <>
      <span ref={element} dir="auto" lang={showing ? language : undefined}>
        {showing ? translated : content}
      </span>
      {(busy || problem || translated) && (
        <div className="translation-note">
          {busy &&
            (mode === "device" ? "Preparing translation…" : "Translating…")}
          {problem instanceof PairUnavailable
            ? "Language pair unavailable on this device"
            : problem && (
                <button
                  disabled={busy}
                  onClick={() =>
                    run(problem instanceof PackNeeded ? problem : undefined)
                  }
                >
                  {problem.message}
                  {problem instanceof PackNeeded &&
                    problem.size &&
                    " (" + problem.size + ")"}
                </button>
              )}
          {showing && mode === "google" && (
            <a
              className="google-attribution"
              href="https://translate.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Translated by Google"
            />
          )}
          {translated && (
            <button onClick={() => setOriginal(!original)}>
              {original ? "Show translation" : "Show original"}
            </button>
          )}
        </div>
      )}
    </>
  );
}
