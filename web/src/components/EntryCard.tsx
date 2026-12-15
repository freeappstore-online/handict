import type { DictEntry } from "../data/dictionary";
import { SpeakButton } from "./SpeakButton";
import { ToneText } from "./ToneText";

interface Props {
  entry: DictEntry;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onClick: () => void;
}

const HSK_COLOR: Record<number, string> = {
  1: "#16a34a",
  2: "#2563eb",
  3: "#7c3aed",
  4: "#d97706",
  5: "#dc2626",
  6: "#0f172a",
};

export function EntryCard({ entry, saved, onToggleSave, onClick }: Props) {
  return (
    <div
      className="rounded-xl border-[1.5px] border-line bg-panel p-4 cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`${entry.simplified} – ${entry.definitions[0]}`}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      {/* The word and its buttons on one line; pinyin and meaning below, so a phone has room for each. */}
      <div className="flex items-start gap-2">
        <div className="chinese headword min-w-0 flex-1 text-accent" lang="zh">
          {entry.simplified}
        </div>
        <div className="flex shrink-0 -m-2">
          <SpeakButton text={entry.simplified} />
          <button
            type="button"
            className="inline-flex items-center justify-center min-w-11 min-h-11 rounded-full transition-opacity hover:opacity-70"
            style={{ color: saved ? "var(--accent)" : "var(--muted)" }}
            onClick={(e) => { e.stopPropagation(); onToggleSave(entry.id); }}
            onKeyDown={(e) => e.stopPropagation()} // not the card it sits in
            aria-label={saved ? "Remove from saved" : "Save word"}
            aria-pressed={saved}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill={saved ? "currentColor" : "none"} aria-hidden>
              <path d="M5 3h10a1 1 0 011 1v12.5l-6-3-6 3V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap mt-2">
        <span className="pinyin font-semibold">
          <ToneText pinyin={entry.pinyin} />
        </span>
        {entry.hsk !== null && (
          <span
            className="text-xs font-bold px-2 py-0.5 rounded-full text-white whitespace-nowrap"
            style={{ background: HSK_COLOR[entry.hsk] ?? "#666" }}
          >
            HSK {entry.hsk}
          </span>
        )}
      </div>
      <p className="english small line-clamp-2 mt-0.5 text-muted">
        {entry.definitions.slice(0, 3).join(" · ")}
      </p>
    </div>
  );
}
