import { useEffect, useState } from "react";
import { useSetting } from "@freeappstore/sdk/ui";
import { phone } from "../models/on-device";
import { browserTranslator, isChinese, modelTranslator, startBrowserTranslator, translate, type Translator } from "../models/translate";
import { recordTranslation } from "../data/lists";
import { CopyButton } from "./CopyButton";
import { SpeakButton } from "./SpeakButton";
import { ToneText } from "./ToneText";

type Result = { text: string; translated: string; pinyin: string };

/** pinyin-pro spaces punctuation like a syllable: "zǒu ？" reads better as "zǒu？". */
const spaced = (pinyin: string) => pinyin.replace(/\s+([，。！？、；：,.!?;:])/g, "$1");

/** Translates what was searched for, with the translator chosen in Settings. */
export function Translation({ text }: { text: string }) {
  const [chosen] = useSetting<Translator>("translator");
  // A phone is not offered the model; one chosen there before uses the browser's translator.
  const using: Translator = phone && chosen === "model" ? "browser" : chosen;
  const browser = browserTranslator.use();
  const model = modelTranslator.use();
  const ready = using === "browser" ? browser === "ready" : model.status === "ready";
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { if (using === "model") modelTranslator.load({ auto: true }).catch(() => {}); }, [using]);

  // The browser starts its translator only from a click or a key press, so take the first ones.
  useEffect(() => {
    if (using !== "browser" || browser === "ready" || browser === "unsupported") return;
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
      ? browser === "unsupported" ? `This browser has no translator of its own. It needs Chrome or Edge on a computer${phone ? "" : ", or choose the translation model in Settings"}.`
        : browser === "downloading" ? "The browser is downloading its Chinese language pack…"
          : browser === "waiting" ? "Starting the browser’s translator…" : null
      : model.status === "loading" ? `Downloading the translation model: ${model.percent}%`
        : model.status === "failed" ? `${model.message} Download it under Models in Settings, or choose the browser’s translator.`
          : model.status === "idle" ? "Starting the translation model…" : null;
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
        Translation · {using === "browser" ? "browser" : "model"}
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
