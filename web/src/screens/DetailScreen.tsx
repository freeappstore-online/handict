import { useEffect } from "react";
import type { DictEntry } from "../data/dictionary";
import { CopyButton } from "../components/CopyButton";
import { Phrase } from "../components/Phrase";
import { SpeakButton } from "../components/SpeakButton";
import { ToneText } from "../components/ToneText";

interface Props {
  entry: DictEntry;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onBack: () => void;
}

const POS_COLORS: Record<string, string> = {
  noun: "#2980b9",
  verb: "#27ae60",
  adjective: "#8e44ad",
  adverb: "#d97706",
  phrase: "#c0392b",
  "modal verb": "#16a34a",
  "proper noun": "#0891b2",
};

const HSK_COLOR: Record<number, string> = {
  1: "#16a34a",
  2: "#2563eb",
  3: "#7c3aed",
  4: "#d97706",
  5: "#dc2626",
  6: "#0f172a",
};

export function DetailScreen({ entry, saved, onToggleSave, onBack }: Props) {
  useEffect(() => {
    document.title = `${entry.simplified} – HanDict`;
    return () => {
      document.title = "HanDict – Chinese Dictionary";
    };
  }, [entry.simplified]);

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1 min-h-11 -ms-1 ps-1 pe-3 text-sm font-medium mb-3 hover:opacity-70 transition-opacity"
        style={{ color: "var(--accent)" }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path
            d="M10 3L5 8l5 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back
      </button>

      {/* Character hero */}
      <div
        className="hero rounded-2xl p-8 mb-6 text-center relative"
        style={{ background: "var(--accent-soft)", border: "1.5px solid var(--line)" }}
      >
        {/* Save button */}
        <button
          onClick={() => onToggleSave(entry.id)}
          aria-label={saved ? "Remove from saved" : "Save word"}
          className="absolute top-4 right-4 p-2 rounded-lg transition-all hover:opacity-70"
          style={{ color: saved ? "var(--accent)" : "var(--muted)" }}
        >
          <svg width="22" height="22" viewBox="0 0 20 20" fill={saved ? "currentColor" : "none"} aria-hidden>
            <path
              d="M5 3h10a1 1 0 011 1v12.5l-6-3-6 3V4a1 1 0 011-1z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Character: the page's heading, where Shell puts focus after navigating here. */}
        <h1
          className="chinese headword mb-3 focus:outline-none"
          style={{ color: "var(--accent)" }}
          lang="zh"
          tabIndex={-1}
          data-fas-page-heading=""
        >
          {entry.simplified}
        </h1>

        {/* Traditional (if different) */}
        {entry.traditional !== entry.simplified && (
          <div className="text-sm mb-2" style={{ color: "var(--muted)" }}>
            Traditional: <span className="chinese font-medium" lang="zh">{entry.traditional}</span>
          </div>
        )}

        {/* Pinyin */}
        <div className="pinyin font-semibold mb-3 flex items-center justify-center gap-1">
          <ToneText pinyin={entry.pinyin} />
          <SpeakButton text={entry.simplified} />
          <CopyButton zh={entry.simplified} en={entry.definitions.join("; ")} pinyin={entry.pinyin} />
        </div>

        {/* Badges */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {entry.hsk !== null && (
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
              style={{ background: HSK_COLOR[entry.hsk] ?? "#666" }}
            >
              HSK {entry.hsk}
            </span>
          )}
          {entry.partOfSpeech.map((pos) => (
            <span
              key={pos}
              className="text-xs font-semibold px-2.5 py-1 rounded-full text-white"
              style={{ background: POS_COLORS[pos] ?? "#666" }}
            >
              {pos}
            </span>
          ))}
        </div>
      </div>

      {/* Definitions */}
      <section className="mb-6">
        <h2 className="text-lg font-bold mb-3" style={{ color: "var(--ink)" }}>
          Definitions
        </h2>
        <ol className="space-y-2">
          {entry.definitions.map((def, i) => (
            <li key={i} className="flex gap-3">
              <span
                className="shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white"
                style={{ background: "var(--accent)" }}
              >
                {i + 1}
              </span>
              <span className="english" style={{ color: "var(--ink)" }}>{def}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Example sentences */}
      {entry.examples.length > 0 && (
        <section>
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--ink)" }}>
            Example Sentences
          </h2>
          <div className="space-y-3">
            {entry.examples.map((ex, i) => (
              <div
                key={i}
                className="rounded-xl p-4"
                style={{ background: "var(--panel)", border: "1.5px solid var(--line)" }}
              >
                <Phrase
                  id={`example-${entry.id}-${i}`}
                  zh={ex.zh}
                  className="mb-1 text-ink"
                  actions={<><SpeakButton text={ex.zh} /><CopyButton zh={ex.zh} en={ex.en} pinyin={ex.pinyin} /></>}
                />
                <p className="pinyin mb-1" style={{ color: "var(--accent)" }}>
                  <ToneText pinyin={ex.pinyin} />
                </p>
                <p className="english small" style={{ color: "var(--muted)" }}>
                  {ex.en}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
