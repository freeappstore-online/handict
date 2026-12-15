import { useRef } from "react";
import { search, type DictEntry } from "../data/dictionary";
import { EntryCard } from "../components/EntryCard";
import { PageHeader } from "../components/PageHeader";
import { Translation } from "../components/Translation";
import { TranslatorDownload } from "../components/TranslatorDownload";

interface Props {
  query: string;
  onQueryChange: (query: string) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelect: (entry: DictEntry) => void;
}

export function SearchScreen({ query, onQueryChange, savedIds, onToggleSave, onSelect }: Props) {
  const results = query.trim() ? search(query) : [];
  const box = useRef<HTMLInputElement>(null);

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <PageHeader title="Search" />

      {/* Search bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            ref={box}
            type="search"
            enterKeyHint="search"
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            // Enter puts the keyboard away, uncovering the results.
            onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) e.currentTarget.blur(); }}
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Chinese, pinyin or English"
            aria-label="Search dictionary"
            className="w-full ps-4 pe-12 py-3 rounded-xl text-base outline-none transition-all [&::-webkit-search-cancel-button]:appearance-none"
            style={{
              background: "var(--panel)",
              border: "2px solid var(--line)",
              color: "var(--ink)",
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
          />
          {query && (
            <button
              type="button"
              onClick={() => { onQueryChange(""); box.current?.focus(); }}
              aria-label="Clear search"
              className="absolute inset-y-0 end-0 inline-flex w-12 items-center justify-center text-muted hover:text-ink"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {query.trim() === "" ? (
        <div className="space-y-4">
          <p className="text-sm text-muted">
            Type Chinese, pinyin (tones optional) or English. Anything not in the dictionary is translated.
          </p>
          <TranslatorDownload compact />
        </div>
      ) : results.length === 0 ? (
        <div className="space-y-3">
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            No dictionary entry for "{query.trim()}"
          </p>
          <Translation text={query.trim()} />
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
