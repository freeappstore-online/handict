import { DICTIONARY, type DictEntry } from "../data/dictionary";
import { EntryCard } from "../components/EntryCard";
import { PageHeader } from "../components/PageHeader";

interface Props {
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelect: (entry: DictEntry) => void;
}

export function SavedScreen({ savedIds, onToggleSave, onSelect }: Props) {
  const saved = DICTIONARY.filter((e) => savedIds.includes(e.id));

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <PageHeader title="Saved Words" />

      {saved.length === 0 ? (
        <div className="text-center py-16" style={{ color: "var(--muted)" }}>
          <div className="text-5xl mb-4">🔖</div>
          <p className="text-lg font-medium">No saved words yet</p>
          <p className="text-sm mt-1">
            Tap the bookmark icon on any entry to save it here
          </p>
        </div>
      ) : (
        <>
          <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>
            {saved.length} saved word{saved.length !== 1 ? "s" : ""}
          </p>
          <div className="space-y-3">
            {saved.map((entry) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                saved={true}
                onToggleSave={onToggleSave}
                onClick={() => onSelect(entry)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
