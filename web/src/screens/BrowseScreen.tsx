import { useEffect, useState } from "react";
import { DICTIONARY, byHsk, type DictEntry } from "../data/dictionary";
import { EntryCard } from "../components/EntryCard";
import { PageHeader } from "../components/PageHeader";

interface Props {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelect: (entry: DictEntry) => void;
}

const TAGS = [
  "all",
  "greeting",
  "food",
  "time",
  "emotion",
  "grammar",
  "technology",
  "nature",
  "movement",
];

/** The filter last chosen, kept while the app is open, so that coming back from a word keeps it. */
let chosen: { mode: "hsk" | "tag"; hskLevel: number; tag: string } = { mode: "hsk", hskLevel: 1, tag: "all" };

export function BrowseScreen({ savedIds, onToggleSave, onSelect }: Props) {
  const [mode, setMode] = useState(chosen.mode);
  const [hskLevel, setHskLevel] = useState(chosen.hskLevel);
  const [tag, setTag] = useState(chosen.tag);
  useEffect(() => { chosen = { mode, hskLevel, tag }; }, [mode, hskLevel, tag]);

  const entries =
    mode === "hsk"
      ? byHsk(hskLevel)
      : tag === "all"
      ? DICTIONARY
      : DICTIONARY.filter((e) => e.tags.includes(tag));

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <PageHeader title="Browse" />

      {/* Mode toggle */}
      <div className="flex gap-2 mb-5">
        {(["hsk", "tag"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: mode === m ? "var(--accent)" : "var(--panel)",
              color: mode === m ? "#fff" : "var(--ink)",
              border: "1.5px solid " + (mode === m ? "var(--accent)" : "var(--line)"),
            }}
          >
            {m === "hsk" ? "By HSK Level" : "By Topic"}
          </button>
        ))}
      </div>

      {/* HSK level selector */}
      {mode === "hsk" && (
        <div className="flex gap-2 flex-wrap mb-5">
          {[1, 2, 3, 4, 5, 6].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setHskLevel(lvl)}
              className="px-3 py-1.5 rounded-lg text-sm font-bold transition-all"
              style={{
                background: hskLevel === lvl ? "var(--accent)" : "var(--panel)",
                color: hskLevel === lvl ? "#fff" : "var(--ink)",
                border: "1.5px solid " + (hskLevel === lvl ? "var(--accent)" : "var(--line)"),
              }}
            >
              HSK {lvl}
            </button>
          ))}
        </div>
      )}

      {/* Tag selector */}
      {mode === "tag" && (
        <div className="flex gap-2 flex-wrap mb-5">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all"
              style={{
                background: tag === t ? "var(--accent)" : "var(--panel)",
                color: tag === t ? "#fff" : "var(--ink)",
                border: "1.5px solid " + (tag === t ? "var(--accent)" : "var(--line)"),
              }}
            >
              {t === "all" ? "All Topics" : t}
            </button>
          ))}
        </div>
      )}

      {/* Entry list */}
      {entries.length === 0 ? (
        <div className="text-center py-16" style={{ color: "var(--muted)" }}>
          <div className="text-5xl mb-4">📭</div>
          <p className="text-lg font-medium">No entries found</p>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm mb-2" style={{ color: "var(--muted)" }}>
            {entries.length} word{entries.length !== 1 ? "s" : ""}
          </p>
          {entries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              saved={savedIds.includes(entry.id)}
              onToggleSave={onToggleSave}
              onClick={() => onSelect(entry)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
