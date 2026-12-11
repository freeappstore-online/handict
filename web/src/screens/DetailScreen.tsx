import { useDocumentTitle } from "@freeappstore/sdk/ui";
import type { DictEntry } from "../data/dictionary";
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
  useDocumentTitle(`${entry.simplified} – HanDict`);

  return (
    <div className="max-w-2xl mx-auto">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm font-medium mb-6 hover:opacity-70 transition-opacity"
        style={{ color: "var(--accent)" }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back
      </button>

      {/* Character hero */}
      <div
        className="rounded-2xl p-8 mb-6 text-center relative"
        style={{ background: "var(--accent-soft)", border: "1.5px solid var(--line)" }}
      >
        {/* Save button */}
        <button
          onClick={() => onToggleSave(entry.id)}
          aria-label={saved ? "Remove from saved" : "Save word"}
          className="absolute top-4 right-4 text-2xl hover:scale-110 transition-transform"
        >
          {saved ? "🔖" : "🏷️"}
        </button>

        {/* Simplified */}
        <div
          className="hanzi text-7xl mb-2 leading-none"
          style={{ color: "var(--accent)" }}
          lang="zh"
        >
          {entry.simplified}
        </div>

        {/* Traditional (if different) */}
        {entry.traditional !== entry.simplified && (
          <div className="text-sm mb-2" style={{ color: "var(--muted)" }}>
            Traditional: <span className="hanzi text-lg" lang="zh">{entry.traditional}</span>
          </div>
        )}

        {/* Pinyin with tones */}
        <div className="text-2xl font-semibold mb-3">
          <ToneText pinyin={entry.pinyin} />
        </div>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-2">
          {entry.hsk !== null && (
            <span
              className="px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ background: HSK_COLOR[entry.hsk] ?? "#666" }}
            >
              HSK {entry.hsk}
            </span>
          )}
          {entry.partOfSpeech.map((pos) => (
            <span
              key={pos}
              className="px-3 py-1 rounded-full text-xs font-semibold text-white"
              style={{ background: POS_COLORS[pos] ?? "var(--muted)" }}
            >
              {pos}
            </span>
          ))}
        </div>
      </div>

      {/* Definitions */}
      <section className="mb-6">
        <h2 className="text-lg font-bold mb-3">Definitions</h2>
        <ol className="space-y-2">
          {entry.definitions.map((def, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span
                className="shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center text-white"
                style={{ background: "var(--accent)" }}
              >
                {i + 1}
              </span>
              <span className="text-base">{def}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Example sentences */}
      {entry.examples.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-3">Example Sentences</h2>
          <div className="space-y-4">
            {entry.examples.map((ex, i) => (
              <div
                key={i}
                className="rounded-xl p-4"
                style={{ background: "var(--panel)", border: "1px solid var(--line)" }}
              >
                <p className="hanzi text-xl mb-1" lang="zh" style={{ color: "var(--ink)" }}>
                  {ex.zh}
                </p>
                <p className="text-sm mb-1" style={{ color: "var(--accent)" }}>
                  <ToneText pinyin={ex.pinyin} />
                </p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  {ex.en}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tags */}
      {entry.tags.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-3">Topics</h2>
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-sm capitalize"
                style={{
                  background: "var(--panel)",
                  border: "1px solid var(--line)",
                  color: "var(--muted)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Tone guide */}
      <section
        className="rounded-xl p-4 mb-6"
        style={{ background: "var(--panel)", border: "1px solid var(--line)" }}
      >
        <h2 className="text-base font-bold mb-3">Tone Guide</h2>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[
            { n: 1, mark: "ā", name: "1st tone", desc: "High and level", cls: "tone-1" },
            { n: 2, mark: "á", name: "2nd tone", desc: "Rising", cls: "tone-2" },
            { n: 3, mark: "ǎ", name: "3rd tone", desc: "Dipping", cls: "tone-3" },
            { n: 4, mark: "à", name: "4th tone", desc: "Falling", cls: "tone-4" },
          ].map((t) => (
            <div key={t.n} className="flex items-center gap-2">
              <span className={`text-xl font-bold ${t.cls}`}>{t.mark}</span>
              <span style={{ color: "var(--muted)" }}>{t.name} – {t.desc}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
