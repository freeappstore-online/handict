import { useState, useCallback } from "react";
import { search, type DictEntry } from "../data/dictionary";
import { EntryCard } from "../components/EntryCard";
import { PageHeader } from "../components/PageHeader";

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
    <div className="max-w-2xl mx-auto px-4 py-6">
      <PageHeader title="Search" />

      {/* Search bar */}
      <div className="mb-6">
        <div className="relative">
          <span
            className="absolute left-4 top-1/2 -translate-y-1/2 text-xl select-none"
            aria-hidden
          >
            🔍
          </span>
          <input
            type="search"
            value={query}
            onChange={handleChange}
            placeholder="Search in Chinese, pinyin, or English…"
            aria-label="Search dictionary"
            className="w-full pl-12 pr-4 py-3 rounded-xl text-base outline-none transition-all"
            style={{
              background: "var(--panel)",
              border: "2px solid var(--line)",
              color: "var(--ink)",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
          />
        </div>
      </div>

      {/* Results */}
      {query.trim() === "" ? (
        <div className="text-center py-16" style={{ color: "var(--muted)" }}>
          <div className="text-5xl mb-4">📖</div>
          <p className="text-lg font-medium">Start typing to search</p>
          <p className="text-sm mt-1">Search by Chinese characters, pinyin, or English meaning</p>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-16" style={{ color: "var(--muted)" }}>
          <div className="text-5xl mb-4">🤔</div>
          <p className="text-lg font-medium">No results for "{query}"</p>
          <p className="text-sm mt-1">Try a different spelling or search term</p>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm mb-2" style={{ color: "var(--muted)" }}>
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
