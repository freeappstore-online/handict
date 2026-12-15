/** A translation made in Search. */
export interface Translated {
  zh: string;
  en: string;
  pinyin: string;
  at: number;
}

/** A phrase that was copied, and how often. */
export interface Copied {
  zh: string;
  en: string;
  pinyin: string;
  count: number;
  at: number;
}

/** Newest first; a phrase translated again moves to the top instead of appearing twice. */
export function addTranslation(list: Translated[], entry: Translated): Translated[] {
  return [entry, ...list.filter((t) => t.zh !== entry.zh)];
}

/** Counts one more copy of the phrase. */
export function addCopy(list: Copied[], phrase: Omit<Copied, "count" | "at">, at: number): Copied[] {
  const known = list.find((c) => c.zh === phrase.zh);
  return [{ ...phrase, count: (known?.count ?? 0) + 1, at }, ...list.filter((c) => c.zh !== phrase.zh)];
}

/** Most copied first, and of those the most recently copied. */
export const mostUsed = (list: Copied[]) => [...list].sort((a, b) => b.count - a.count || b.at - a.at);
