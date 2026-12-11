import { useState, useEffect } from "react";
import { initApp } from "@freeappstore/sdk";
import { Shell, PageHeader } from "@freeappstore/sdk/ui";
import type { DictEntry } from "./data/dictionary";
import { getSavedIds, toggleSaved } from "./data/saved";
import { SearchScreen } from "./screens/SearchScreen";
import { BrowseScreen } from "./screens/BrowseScreen";
import { SavedScreen } from "./screens/SavedScreen";
import { DetailScreen } from "./screens/DetailScreen";

const fas = initApp({ appId: "handict" });

const ABOUT = `HanDict is a free offline Chinese–English dictionary with pinyin, tone colours, HSK level badges, example sentences, and word bookmarking. All data stays on your device.`;

type Screen = "search" | "browse" | "saved";

const NAV = [
  {
    label: "Search",
    href: "/search",
    title: "Search – HanDict",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.8"/>
        <path d="M13 13l3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Browse",
    href: "/browse",
    title: "Browse – HanDict",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <rect x="3" y="4" width="14" height="2" rx="1" fill="currentColor"/>
        <rect x="3" y="9" width="10" height="2" rx="1" fill="currentColor"/>
        <rect x="3" y="14" width="12" height="2" rx="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: "Saved",
    href: "/saved",
    title: "Saved – HanDict",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M5 3h10a1 1 0 011 1v12.5l-6-3-6 3V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

const HREF_TO_SCREEN: Record<string, Screen> = {
  "/search": "search",
  "/browse": "browse",
  "/saved": "saved",
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("search");
  const [detail, setDetail] = useState<DictEntry | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [savedError, setSavedError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setSavedIds(getSavedIds());
    } catch (error) {
      setSavedError(error instanceof Error ? error.message : "Could not read saved words.");
    }
  }, []);

  const handleToggleSave = (id: string) => {
    try {
      setSavedIds(toggleSaved(id));
      setSavedError(null);
    } catch (error) {
      setSavedError(error instanceof Error ? error.message : "Could not save this word.");
    }
  };

  const handleSelect = (entry: DictEntry) => setDetail(entry);
  const handleBack = () => setDetail(null);

  const navigate = (href: string) => {
    const s = HREF_TO_SCREEN[href];
    if (s) {
      setScreen(s);
      setDetail(null);
    }
  };

  return (
    <Shell
      app={fas}
      appName="HanDict"
      nav={NAV}
      onNavigate={navigate}
      about={ABOUT}
    >
      {savedError && <p role="alert" className="max-w-2xl mx-auto mb-4 rounded-lg border p-3" style={{ color: "var(--danger)", borderColor: "var(--danger)" }}>{savedError}</p>}
      {detail ? (
        <DetailScreen
          entry={detail}
          saved={savedIds.includes(detail.id)}
          onToggleSave={handleToggleSave}
          onBack={handleBack}
        />
      ) : screen === "search" ? (
        <SearchScreen
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelect={handleSelect}
        />
      ) : screen === "browse" ? (
        <BrowseScreen
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelect={handleSelect}
        />
      ) : (
        <SavedScreen
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelect={handleSelect}
        />
      )}
    </Shell>
  );
}
