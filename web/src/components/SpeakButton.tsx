import { useEffect, useState } from "react";
import { useSetting } from "@freeappstore/sdk/ui";
import { betterVoice, hush, say } from "../models/say";
import type { Voice } from "../settings";

/** Reads Chinese aloud with the voice chosen in Settings. Pressed again, it stops. */
export function SpeakButton({ text, className = "" }: { text: string; className?: string }) {
  const [voice] = useSetting<Voice>("voice");
  const [speaking, setSpeaking] = useState(false);
  // Until the model is ready, the browser's voice speaks.
  useEffect(() => { if (voice === "model") betterVoice.load({ auto: true }).catch(() => {}); }, [voice]);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (speaking) return hush();
    setSpeaking(true);
    void say(text, voice === "model", () => setSpeaking(false));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      onKeyDown={(e) => e.stopPropagation()} // not the card it sits in
      aria-label={speaking ? "Stop" : `Say ${text}`}
      aria-pressed={speaking}
      className={`inline-flex items-center justify-center min-w-11 min-h-11 rounded-full transition-opacity text-accent hover:opacity-70 ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M3 8v4h3l4 3.5v-11L6 8H3z" fill="currentColor" />
        {speaking ? (
          <path d="M13 7.5l4 5M17 7.5l-4 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        ) : (
          <path d="M13 7a4 4 0 010 6M15 4.5a7.5 7.5 0 010 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}
