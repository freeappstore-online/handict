import { useState } from "react";
import { PageHeader } from "@freeappstore/sdk/ui";
import { DICTIONARY, byHsk, type DictEntry } from "../data/dictionary";
import { EntryCard } from "../components/EntryCard";

interface Props {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelect: (entry: DictEntry) => void;
}

const TAGS = ["all", "greeting", "food", "time", "emotion", "grammar", "technology", "nature", "movement"];

export function BrowseScreen({ savedIds, onToggleSave, onSelect }: Props) {
  const [mode, setMode] = useState<"hsk" | "tag">("hsk");
  const [hskLevel, setHskLevel] = useState(1);
  const [tag, setTag] = useState("all");

  const entries =
    mode === "hsk"
      ? byHsk(hskLevel)
      : tag === "all"
      ? DICTIONARY
      : DICTIONARY.filter((e) => e.tags.includes(tag));

  return (
    <div className="max-w-2xl mx-auto">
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

      {/* HSK selector */}
      {mode === "hsk" && (
        <div className="flex gap-2 mb-6 flex-wrap">
          {[1, 2, 3, 4, 5, 6].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setHskLevel(lvl)}
              className="w-12 h-12 rounded-xl text-sm font-bold transition-all"
              style={{
                background: hskLevel === lvl ? "var(--accent)" : "var(--panel)",
                color: hskLevel === lvl ? "#fff" : "var(--ink)",
                border: "1.5px solid " + (hskLevel === lvl ? "var(--accent)" : "var(--line)"),
              }}
            >
              {lvl}
            </button>
          ))}
          <span className="self-center text-sm ml-1" style={{ color: "var(--muted)" }}>
            HSK Level
          </span>
        </div>
      )}

      {/* Tag selector */}
      {mode === "tag" && (
        <div className="flex gap-2 mb-6 flex-wrap">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className="px-3 py-1.5 rounded-full text-sm font-medium capitalize transition-all"
              style={{
                background: tag === t ? "var(--accent)" : "var(--panel)",
                color: tag === t ? "#fff" : "var(--ink)",
                border: "1.5px solid " + (tag === t ? "var(--accent)" : "var(--line)"),
              }}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {/* Count */}
      <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
        {entries.length} word{entries.length !== 1 ? "s" : ""}
        {mode === "hsk" ? ` in HSK ${hskLevel}` : tag !== "all" ? ` tagged "${tag}"` : ""}
      </p>

      {entries.length === 0 ? (
        <div className="text-center py-12" style={{ color: "var(--muted)" }}>
          <p>No entries found</p>
        </div>
      ) : (
        <div className="space-y-3">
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
