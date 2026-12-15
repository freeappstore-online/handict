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

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <PageHeader title="Search" />

      {/* Search bar */}
      <div className="mb-6">
        <div>
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Chinese, pinyin or English"
            aria-label="Search dictionary"
            className="w-full px-4 py-3 rounded-xl text-base outline-none transition-all"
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
