import { useEffect, useState } from "react";
import { DICTIONARY, type DictEntry } from "../data/dictionary";
import { EntryCard } from "../components/EntryCard";
import { PageHeader } from "../components/PageHeader";

interface Props {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelect: (entry: DictEntry) => void;
}

/** How many words there are for each key, most first (ties in their first order). */
function counted(keys: string[]): [string, number][] {
  const counts = new Map<string, number>();
  for (const key of keys) counts.set(key, (counts.get(key) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
}

/** An entry's level as a key: "1" to "6", or "other" for words outside HSK. */
const levelOf = (e: DictEntry) => (e.hsk === null ? "other" : String(e.hsk));

// Built from the dictionary, so there is never an empty level or a missing topic. Words outside HSK come last.
const LEVELS = counted(DICTIONARY.map(levelOf)).sort((a, b) => (a[0] === "other" ? 1 : b[0] === "other" ? -1 : Number(a[0]) - Number(b[0])));
const TOPICS: [string, number][] = [["all", DICTIONARY.length], ...counted(DICTIONARY.flatMap((e) => e.tags))];

/** The filter last chosen, kept while the app is open, so that coming back from a word keeps it. */
let chosen: { mode: "hsk" | "tag"; level: string; tag: string } = { mode: "hsk", level: "1", tag: "all" };

export function BrowseScreen({ savedIds, onToggleSave, onSelect }: Props) {
  const [mode, setMode] = useState(chosen.mode);
  const [level, setLevel] = useState(chosen.level);
  const [tag, setTag] = useState(chosen.tag);
  useEffect(() => { chosen = { mode, level, tag }; }, [mode, level, tag]);

  const entries =
    mode === "hsk"
      ? DICTIONARY.filter((e) => levelOf(e) === level)
      : tag === "all"
      ? DICTIONARY
      : DICTIONARY.filter((e) => e.tags.includes(tag));

  const chips = mode === "hsk"
    ? LEVELS.map(([key, count]) => ({ key, label: key === "other" ? "Not in HSK" : `HSK ${key}`, count, on: level === key, pick: () => setLevel(key) }))
    : TOPICS.map(([topic, count]) => ({ key: topic, label: topic === "all" ? "All" : topic, count, on: tag === topic, pick: () => setTag(topic) }));

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <PageHeader title="Browse" />

      {/* By level or by topic, then one scrolling row of choices with their word counts. */}
      <div role="group" aria-label="Browse by" className="mb-3 grid grid-cols-2 rounded-xl border-[1.5px] border-line bg-panel p-1">
        {(["hsk", "tag"] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`min-h-10 rounded-lg text-sm font-semibold ${mode === m ? "bg-accent text-paper" : "text-muted hover:text-ink"}`}
          >
            {m === "hsk" ? "HSK level" : "Topic"}
          </button>
        ))}
      </div>
      <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {chips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            aria-pressed={chip.on}
            onClick={chip.pick}
            className={`flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] px-4 text-sm font-semibold capitalize ${
              chip.on ? "border-accent bg-accent text-paper" : "border-line bg-panel text-ink"
            }`}
          >
            {chip.label}
            <span className={chip.on ? "opacity-80" : "text-muted"}>{chip.count}</span>
          </button>
        ))}
      </div>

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
    </div>
  );
}
