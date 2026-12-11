import { useState, useCallback } from "react";
import { PageHeader } from "@freeappstore/sdk/ui";
import { search, type DictEntry } from "../data/dictionary";
import { EntryCard } from "../components/EntryCard";

interface Props {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelect: (entry: DictEntry) => void;
}

export function SearchScreen({ savedIds, onToggleSave, onSelect }: Props) {
  const [query, setQuery] = useState("");
  const results = query.trim() ? search(query) : [];

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Search" />

      {/* Hero search bar */}
      <div className="mb-6">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl select-none" aria-hidden>🔍</span>
          <input
            type="search"
            value={query}
            onChange={handleChange}
            placeholder="Search in Chinese, pinyin, or English…"
            aria-label="Search dictionary"
            className="w-full pl-12 pr-4 py-3 rounded-xl text-base border outline-none transition-all"
            style={{
              background: "var(--panel)",
              border: "2px solid var(--line)",
              color: "var(--ink)",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
          />
        </div>
        <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
          Try: <button className="underline" onClick={() => setQuery("你好")}>你好</button>,{" "}
          <button className="underline" onClick={() => setQuery("ni hao")}>ni hao</button>,{" "}
          <button className="underline" onClick={() => setQuery("hello")}>hello</button>
        </p>
      </div>

      {/* Results */}
      {query.trim() === "" && (
        <div className="text-center py-16" style={{ color: "var(--muted)" }}>
          <div className="text-6xl mb-4 hanzi">汉</div>
          <p className="text-lg font-medium">Chinese–English Dictionary</p>
          <p className="text-sm mt-1">Search characters, pinyin, or English definitions</p>
        </div>
      )}

      {query.trim() !== "" && results.length === 0 && (
        <div className="text-center py-12" style={{ color: "var(--muted)" }}>
          <div className="text-4xl mb-3">🔎</div>
          <p className="font-medium">No results for "{query}"</p>
          <p className="text-sm mt-1">Try a different spelling or character</p>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm font-medium" style={{ color: "var(--muted)" }}>
            {results.length} result{results.length !== 1 ? "s" : ""}
          </p>
          {results.map((entry) => (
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
