import { useTranslator } from "./useTranslator";

/** Offers the translation model this device needs, with its size, and shows its download. Nothing otherwise. */
export function TranslatorDownload({ compact = false }: { compact?: boolean }) {
  const { using, state, needsDownload, download, size } = useTranslator();
  if (state.status === "loading") {
    return (
      <div className="rounded-xl border-[1.5px] border-line bg-panel p-4">
        <p role="status" className="text-sm text-muted">
          {state.percent < 100 ? `Downloading the translator: ${state.percent}%` : "Starting the translator…"}
        </p>
        <progress max={100} value={state.percent} aria-label="Translator download" className="mt-2 w-full accent-accent" />
      </div>
    );
  }
  if (!needsDownload) return null;
  const failed = state.status === "failed" && !/removed/i.test(state.message) ? state.message : null;
  return (
    <div className="rounded-xl border-[1.5px] border-line bg-panel p-4">
      <p className="text-sm text-ink">
        {compact ? "Translate anything that isn’t in the dictionary." : "To translate this, download the translator once."}{" "}
        <span className="text-muted">
          {using === "small" ? `${size}, works offline on this device.` : `${size}, computers only, works offline.`}
        </span>
      </p>
      {failed && <p role="status" className="mt-1 text-sm text-muted">{failed}</p>}
      <button type="button" onClick={download} className="mt-3 min-h-11 rounded-full bg-accent px-5 text-sm font-bold text-paper">
        {failed ? "Try again" : `Download translator (${size})`}
      </button>
    </div>
  );
}
