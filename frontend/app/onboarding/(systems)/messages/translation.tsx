import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Languages, X } from "lucide-react";
import type { Message } from "@/lib/chat";
import {
  chatRequest,
  languages,
  onDevice,
  PackNeeded,
  prepareDetector,
  savePreferences,
  supportsDevice,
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
  const [mode, setMode] = useState(reading.mode);
  const [language, setLanguage] = useState(reading.language);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const device = supportsDevice();
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  async function apply() {
    setBusy(true);
    setError("");
    try {
      if (mode === "device") await prepareDetector();
      const next = await savePreferences(account, language, mode);
      save(next);
      if (next.localOnly)
        toast(
          "Saved in this browser. Save again when connected to sync your account.",
        );
      close();
    } catch {
      setError(
        "Couldn’t save. Check your connection and translation availability.",
      );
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
      <p>
        Choose how you read incoming messages in all chats. Other people’s views
        stay the same.
      </p>
      {reading.localOnly && (
        <p role="status">
          Using settings from this browser. Save again to try syncing with your
          account.
        </p>
      )}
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
        {(
          [
            ["off", "Off", "Always show the original text.", false],
            [
              "device",
              "On this device",
              device
                ? "Uses browser language packs. A download may be needed."
                : "Unavailable in this browser.",
              !device,
            ],
            [
              "google",
              "Google Translate",
              reading.cloudAvailable
                ? "Sends visible incoming message text to Google for translation."
                : "Cloud translation is not configured.",
              !reading.cloudAvailable,
            ],
          ] as const
        ).map(([value, name, note, disabled]) => (
          <label key={value}>
            <input
              type="radio"
              name="translation"
              value={value}
              checked={mode === value}
              disabled={disabled}
              onChange={() => setMode(value)}
            />
            <span>
              {name}
              <small>{note}</small>
            </span>
          </label>
        ))}
      </fieldset>
      {error && <p role="alert">{error}</p>}
      <button
        className="reading-save"
        disabled={
          busy ||
          (mode === "device" && !device) ||
          (mode === "google" && !reading.cloudAvailable)
        }
        onClick={apply}
      >
        {busy ? "Preparing…" : "Save preferences"}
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
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const request = useRef<AbortController | null>(null);
  const run = useCallback(
    async (download: boolean) => {
      const controller = new AbortController();
      request.current = controller;
      const { signal } = controller;
      setBusy(true);
      setProblem("");
      try {
        const result =
          mode === "device"
            ? await onDevice(content, language, download)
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
        if (!signal.aborted)
          setProblem(
            error instanceof PackNeeded
              ? "Download language pack"
              : error instanceof Error && error.message === "Retry in a minute"
                ? error.message
                : "Retry translation",
          );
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
      void run(false);
    });
    observer.observe(element.current!);
    return () => {
      observer.disconnect();
      request.current?.abort();
    };
  }, [run]);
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
          {problem && (
            <button disabled={busy} onClick={() => run(true)}>
              {problem}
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
