import { useEffect, useState } from "react";
import { useSetting } from "@freeappstore/sdk/ui";
import { phone } from "../models/on-device";
import { browserTranslator, isChinese, modelTranslator, smallTranslator, startBrowserTranslator, translate, type Translator } from "../models/translate";
import { recordTranslation } from "../data/lists";
import { CopyButton } from "./CopyButton";
import { SpeakButton } from "./SpeakButton";
import { ToneText } from "./ToneText";

type Result = { text: string; translated: string; pinyin: string };

/** pinyin-pro spaces punctuation like a syllable: "zǒu ？" reads better as "zǒu？". */
const spaced = (pinyin: string) => pinyin.replace(/\s+([，。！？、；：,.!?;:])/g, "$1");

/** Translates what was searched for, with the translator chosen in Settings. */
export function Translation({ text }: { text: string }) {
  const [chosen, choose] = useSetting<Translator>("translator");
  // A phone is not offered the model; one chosen there before uses the browser's translator.
  const using: Translator = phone && chosen === "model" ? "browser" : chosen;
  const browser = browserTranslator.use();
  const small = smallTranslator.use();
  const large = modelTranslator.use();
  const downloaded = using === "small" ? small : large;
  const ready = using === "browser" ? browser === "ready" : downloaded.status === "ready";
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (using === "browser") return;
    (using === "small" ? smallTranslator : modelTranslator).load({ auto: true }).catch(() => {});
  }, [using]);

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

  const name = using === "small" ? "small translation model" : "large translation model";
  const status = error ? `The translation did not work: ${error}`
    : using === "browser"
      ? browser === "unsupported" ? "This browser has no translator of its own (only Chrome and Edge on a computer do)."
        : browser === "failed" ? "The browser’s translator could not start here."
          : browser === "downloading" ? "The browser is downloading its Chinese language pack…"
            : browser === "waiting" ? "Starting the browser’s translator…" : null
      : downloaded.status === "loading" ? `Downloading the ${name}: ${downloaded.percent}%`
        : downloaded.status === "failed" ? `${downloaded.message} Download it under Models in Settings, or choose another translator.`
          : downloaded.status === "idle" ? `Starting the ${name}…` : null;
  // Without the browser's translator (every phone), offer the model that works everywhere.
  const offerSmall = using === "browser" && (browser === "unsupported" || browser === "failed");
  const current = result?.text === text ? result : null;
  const chinese = current && (isChinese(text) ? text : current.translated);
  const english = current && (isChinese(text) ? current.translated : text);

  // Kept in History once it has stayed on screen a moment, so that half-typed words are not.
  useEffect(() => {
    if (!chinese || !english || !current) return;
    const kept = setTimeout(() => recordTranslation({ zh: chinese, en: english, pinyin: current.pinyin }), 2000);
    return () => clearTimeout(kept);
  }, [chinese, english, current]);

  return (
    <section aria-labelledby="translation-heading" className="rounded-xl border-[1.5px] border-line bg-panel p-4">
      <h2 id="translation-heading" className="mb-2 font-[inherit] text-sm font-bold text-muted">
        Translation · {using === "browser" ? "browser" : using === "small" ? "small model" : "large model"}
      </h2>
      {status ? (
        <div>
          <p role="status" className="text-sm text-muted">{status}</p>
          {offerSmall && (
            <button type="button" onClick={() => choose("small")} className="mt-3 min-h-11 rounded-full bg-accent px-4 text-sm font-bold text-paper">
              Use the small model (225 MB download)
            </button>
          )}
        </div>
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
