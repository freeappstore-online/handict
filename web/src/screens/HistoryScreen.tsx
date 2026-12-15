import { useState } from "react";
import { ConfirmDialog } from "@freeappstore/sdk/ui";
import { mostUsed } from "../data/history";
import { copies, translations } from "../data/lists";
import { CopyButton } from "../components/CopyButton";
import { PageHeader } from "../components/PageHeader";
import { Phrase } from "../components/Phrase";
import { SpeakButton } from "../components/SpeakButton";
import { ToneText } from "../components/ToneText";

type Entry = { zh: string; en: string; pinyin: string };
type ListName = "copied" | "translations";

/** The phrases copied most, and every translation made, each kept on this device. */
export function HistoryScreen() {
  const copied = mostUsed(copies.use());
  const translated = translations.use();
  const [clearing, setClearing] = useState<ListName | null>(null);

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <PageHeader title="History" />

      <Section
        id="copied"
        title="Most used phrases"
        empty="Phrases you copy collect here, the most copied first."
        onClear={() => setClearing("copied")}
        count={copied.length}
      >
        {copied.map((p) => (
          <Row key={p.zh} id={`copied-${p.zh}`} phrase={p} note={`Copied ${p.count}×`} onDelete={() => copies.remove(p.zh)} />
        ))}
      </Section>

      <Section
        id="translations"
        title="All translations"
        empty="Everything you translate in Search is kept here, newest first."
        onClear={() => setClearing("translations")}
        count={translated.length}
      >
        {translated.map((p) => (
          <Row key={p.zh} id={`translated-${p.zh}`} phrase={p} note={new Date(p.at).toLocaleString()} onDelete={() => translations.remove(p.zh)} />
        ))}
      </Section>

      <ConfirmDialog
        open={clearing !== null}
        title={clearing === "copied" ? "Clear the most used phrases?" : "Clear all translations?"}
        message="They are only kept on this device, so they cannot be brought back."
        confirmLabel="Clear"
        variant="danger"
        onCancel={() => setClearing(null)}
        onConfirm={() => {
          (clearing === "copied" ? copies : translations).clear();
          setClearing(null);
        }}
      />
    </div>
  );
}

function Section({ id, title, empty, count, onClear, children }: {
  id: string;
  title: string;
  empty: string;
  count: number;
  onClear: () => void;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mb-8">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 id={`${id}-heading`} className="text-lg font-bold text-ink">
          {title} {count > 0 && <span className="text-sm font-normal text-muted">({count})</span>}
        </h2>
        {count > 0 && (
          <button type="button" onClick={onClear} className="min-h-11 px-3 rounded-lg text-sm font-semibold text-danger hover:opacity-70">
            Clear all
          </button>
        )}
      </div>
      {count === 0 ? <p className="text-sm text-muted">{empty}</p> : <ul className="space-y-3">{children}</ul>}
    </section>
  );
}

function Row({ id, phrase, note, onDelete }: { id: string; phrase: Entry; note: string; onDelete: () => void }) {
  return (
    <li className="rounded-xl border-[1.5px] border-line bg-panel p-4">
      <Phrase id={id} zh={phrase.zh} className="text-ink" />
      <p className="pinyin text-accent"><ToneText pinyin={phrase.pinyin} /></p>
      <p className="english text-ink">{phrase.en}</p>
      {/* Buttons share the last line with the note, so the phrase gets the full width on a phone. */}
      <div className="flex items-center justify-between gap-2 -mb-2 -me-2">
        <p className="text-xs text-muted">{note}</p>
        <div className="flex shrink-0">
          <SpeakButton text={phrase.zh} />
          <CopyButton {...phrase} />
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete ${phrase.zh}`}
            className="inline-flex items-center justify-center min-w-11 min-h-11 rounded-full text-muted hover:text-danger"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </li>
  );
}
