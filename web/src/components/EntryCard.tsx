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
      className="rounded-xl p-4 flex items-start gap-4 cursor-pointer hover:shadow-md transition-shadow"
      style={{ background: "var(--panel)", border: "1.5px solid var(--line)" }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`${entry.simplified} – ${entry.definitions[0]}`}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      {/* Character */}
      <div
        className="chinese headword shrink-0 min-w-14 text-center"
        style={{ color: "var(--accent)" }}
        lang="zh"
      >
        {entry.simplified}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-0.5">
          <span className="pinyin font-semibold">
            <ToneText pinyin={entry.pinyin} />
          </span>
          {entry.hsk !== null && (
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
              style={{ background: HSK_COLOR[entry.hsk] ?? "#666" }}
            >
              HSK {entry.hsk}
            </span>
          )}
        </div>
        <p className="english small truncate" style={{ color: "var(--muted)" }}>
          {entry.definitions.slice(0, 3).join(" · ")}
        </p>
      </div>

      <SpeakButton text={entry.simplified} className="shrink-0 -my-2" />

      {/* Save button */}
      <button
        className="shrink-0 text-xl hover:scale-110 transition-transform"
        onClick={(e) => { e.stopPropagation(); onToggleSave(entry.id); }}
        aria-label={saved ? "Remove from saved" : "Save word"}
      >
        {saved ? "🔖" : "🏷️"}
      </button>
    </div>
  );
}
