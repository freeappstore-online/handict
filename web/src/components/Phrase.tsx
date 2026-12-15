import { type ReactNode, useEffect, useState } from "react";
import { loadDictionary, meaningOf, phrases, splitWords } from "../data/meanings";
import { createState } from "../models/state";
import { translate } from "../models/translate";
import { Hanzi } from "./Hanzi";
import { SpeakButton } from "./SpeakButton";
import { useTranslator } from "./useTranslator";

/** The words tapped in one phrase, by their places in it: one phrase on the screen at a time. */
type Selection = { id: string; at: number[] };
const selection = createState<Selection | null>(null);
const clear = () => selection.set(null);

function toggle(id: string, at: number) {
  const current = selection.get();
  const before = current?.id === id ? current.at : [];
  const after = before.includes(at) ? before.filter((place) => place !== at) : [...before, at];
  selection.set(after.length > 0 ? { id, at: after } : null);
}

/**
 * A Chinese phrase whose words can be tapped, as in chinese-chat: what the tapped words mean shows
 * underneath. `actions` (speak, copy) sit at the end of its line. `id` tells phrases apart; the same text in two places needs two ids.
 */
export function Phrase({ id, zh, className = "", actions }: { id: string; zh: string; className?: string; actions?: ReactNode }) {
  const current = selection.use();
  const at = current?.id === id ? current.at : undefined;

  const selecting = !!at;
  useEffect(() => {
    if (!selecting) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !e.isComposing) clear(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selecting]);
  // A phrase that goes away (another screen) takes its selection with it.
  useEffect(() => () => { if (selection.get()?.id === id) clear(); }, [id]);

  return (
    <div className={`min-w-0 ${className}`}>
      {/* Buttons for the whole phrase share its line; the meanings get the full width below. */}
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 flex-1">
          <Hanzi text={zh} ruby={false} selected={at} onWord={(place) => toggle(id, place)} />
        </p>
        {actions && <div className="flex shrink-0 -m-2">{actions}</div>}
      </div>
      {at && <Meanings words={splitWords(zh)} at={at} />}
    </div>
  );
}

type Row = { zh: string; en: string };

/** What the selected words mean: each by itself, and those next to each other together. Each can be played. */
function Meanings({ words, at }: { words: string[]; at: number[] }) {
  const { using, browser, state } = useTranslator();
  const canTranslate = using === "browser" ? browser === "ready" : state.status === "ready";
  const [rows, setRows] = useState<Row[]>([]);
  const wanted = JSON.stringify([words, at]);

  useEffect(() => {
    let live = true;
    const [words, at] = JSON.parse(wanted) as [string[], number[]];
    // Without a translator ready, the dictionary answers alone.
    const translated = async (zh: string) => (canTranslate ? translate(zh, using).catch(() => "") : "");
    const find = async (): Promise<Row[]> => {
      const [dictionary, { pinyin }] = await Promise.all([loadDictionary(), import("pinyin-pro")]);
      const syllables = pinyin(words.join(""), { toneType: "num", v: true, type: "array" });
      const single = [...at].sort((a, b) => a - b).map(async (place) => {
        const zh = words[place]!;
        const start = words.slice(0, place).join("").length;
        return { zh, en: meaningOf(dictionary, zh, syllables.slice(start, start + zh.length)) ?? await translated(zh) };
      });
      const together = phrases(words, at).map(async (zh) => ({ zh, en: await translated(zh) }));
      return [...(await Promise.all(together)).filter((row) => row.en), ...await Promise.all(single)];
    };
    find().then((found) => { if (live) setRows(found); }, () => { if (live) setRows([{ zh: "", en: "The dictionary could not be loaded." }]); });
    return () => { live = false; };
  }, [wanted, canTranslate, using]);

  return (
    <div role="status" className="my-2 flex items-start gap-1 rounded-lg border border-line bg-paper ps-3">
      {/* On a phone each meaning goes under its word; from 640px wide, beside it. */}
      <dl className="max-h-[40dvh] min-w-0 flex-1 overflow-y-auto py-1">
        {rows.map(({ zh, en }, i) => (
          <div key={i} className="flex flex-wrap items-center gap-x-2 py-1 sm:flex-nowrap">
            <dt className="[--chinese-size:1.25rem]"><Hanzi text={zh} /></dt>
            <dd>{zh && <SpeakButton text={zh} />}</dd>
            <dd className="english small basis-full text-ink sm:basis-auto sm:flex-1">{en || "No meaning found."}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={clear}
        aria-label="Clear the selected words (Esc)"
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center text-muted hover:text-ink"
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
          <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
