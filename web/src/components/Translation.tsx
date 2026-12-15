import { useEffect, useState } from "react";
import { isChinese, startBrowserTranslator, translate } from "../models/translate";
import { recordTranslation } from "../data/lists";
import { CopyButton } from "./CopyButton";
import { SpeakButton } from "./SpeakButton";
import { ToneText } from "./ToneText";
import { TranslatorDownload } from "./TranslatorDownload";
import { useTranslator } from "./useTranslator";

type Result = { text: string; translated: string; pinyin: string };

/** pinyin-pro spaces punctuation like a syllable: "zǒu ？" reads better as "zǒu？". */
const spaced = (pinyin: string) => pinyin.replace(/\s+([，。！？、；：,.!?;:])/g, "$1");

/** Translates what was searched for, with the translator chosen in Settings. */
export function Translation({ text }: { text: string }) {
  const { using, browser, state, needsDownload } = useTranslator();
  const ready = using === "browser" ? browser === "ready" : state.status === "ready";
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  // The browser starts its translator only from a click or a key press, so take the first ones.
  useEffect(() => {
    if (using !== "browser" || browser === "ready" || browser === "unsupported" || browser === "failed") return;
    document.addEventListener("keydown", startBrowserTranslator);
    document.addEventListener("click", startBrowserTranslator);
    startBrowserTranslator();
    return () => {
      document.removeEventListener("keydown", startBrowserTranslator);
      document.removeEventListener("click", startBrowserTranslator);
    };
  }, [using, browser]);

  useEffect(() => {
    if (!ready) return;
    const controller = new AbortController();
    // Waits for typing to pause, so that a model is not asked about every letter.
    const pause = setTimeout(async () => {
      try {
        setError(null);
        const translated = await translate(text, using, controller.signal);
        const { pinyin } = await import("pinyin-pro");
        if (!controller.signal.aborted) setResult({ text, translated, pinyin: spaced(pinyin(isChinese(text) ? text : translated)) });
      } catch (e) {
        if (!controller.signal.aborted) setError(e instanceof Error ? e.message : String(e));
      }
    }, 400);
    return () => { clearTimeout(pause); controller.abort(); };
  }, [text, using, ready]);

  const status = error ? `The translation did not work: ${error}`
    : using === "browser"
      ? browser === "failed" ? "The browser’s translator could not start here. Choose the small model in Settings."
        : browser === "downloading" ? "The browser is downloading its Chinese language pack…"
          : browser === "waiting" ? "Starting the browser’s translator…" : null
      : state.status === "failed" ? `${state.message} Download it under Models in Settings, or choose another translator.`
        : state.status !== "ready" ? "Starting the translator…" : null;
  const current = result?.text === text ? result : null;
  const chinese = current && (isChinese(text) ? text : current.translated);
  const english = current && (isChinese(text) ? current.translated : text);

  // Kept in History once it has stayed on screen a moment, so that half-typed words are not.
  useEffect(() => {
    if (!chinese || !english || !current) return;
    const kept = setTimeout(() => recordTranslation({ zh: chinese, en: english, pinyin: current.pinyin }), 2000);
    return () => clearTimeout(kept);
  }, [chinese, english, current]);

  // A model still to download, or downloading, is shown by TranslatorDownload.
  if (needsDownload || state.status === "loading") return <TranslatorDownload />;

  return (
    <section aria-labelledby="translation-heading" className="rounded-xl border-[1.5px] border-line bg-panel p-4">
      <h2 id="translation-heading" className="mb-2 font-[inherit] text-sm font-bold text-muted">
        Translation · {using === "browser" ? "browser" : using === "small" ? "small model" : "large model"}
      </h2>
      {status ? (
        <p role="status" className="text-sm text-muted">{status}</p>
      ) : !current || !chinese ? (
        <p role="status" className="text-sm text-muted">Translating…</p>
      ) : (
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="chinese text-ink" lang="zh">{chinese}</p>
            <p className="pinyin mb-1 text-accent"><ToneText pinyin={current.pinyin} /></p>
            {isChinese(text) && <p className="english text-ink">{current.translated}</p>}
          </div>
          <div className="flex shrink-0 -m-2">
            <SpeakButton text={chinese} />
            <CopyButton zh={chinese} en={english!} pinyin={current.pinyin} />
          </div>
        </div>
      )}
    </section>
  );
}
