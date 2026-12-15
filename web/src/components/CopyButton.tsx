import { useState } from "react";
import { recordCopy } from "../data/lists";

/** Copies the Chinese of a phrase and counts it among the most used phrases. */
export function CopyButton({ zh, en, pinyin, className = "" }: { zh: string; en: string; pinyin: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(zh);
    recordCopy({ zh, en, pinyin });
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={(e) => void copy(e)}
      onKeyDown={(e) => e.stopPropagation()} // not the card it sits in
      aria-label={copied ? "Copied" : `Copy ${zh}`}
      className={`inline-flex items-center justify-center min-w-11 min-h-11 rounded-full text-accent transition-opacity hover:opacity-70 ${className}`}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        {copied ? (
          <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <>
            <rect x="7" y="7" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <path d="M13 4H5a2 2 0 00-2 2v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </>
        )}
      </svg>
    </button>
  );
}
