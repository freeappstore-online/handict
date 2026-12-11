const STORAGE_KEY = "fas:handict:saved-word-ids";

function getStorage(): Storage {
  try {
    return window.localStorage;
  } catch {
    throw new Error("Storage unavailable: localStorage cannot be accessed");
  }
}

function validate(parsed: unknown): string[] {
  if (
    !Array.isArray(parsed) ||
    !parsed.every((x) => typeof x === "string")
  ) {
    throw new Error("Could not read saved words: invalid data shape");
  }
  return parsed as string[];
}

export function getSavedIds(): string[] {
  const storage = getStorage();
  let raw: string | null;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch {
    throw new Error("Storage unavailable: could not read saved words");
  }
  if (raw === null) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("Could not read saved words: corrupt data");
  }
  return validate(parsed);
}

export function toggleSaved(id: string): string[] {
  const current = getSavedIds();
  const next = current.includes(id)
    ? current.filter((x) => x !== id)
    : [...current, id];
  const storage = getStorage();
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (err) {
    const name = err instanceof DOMException ? err.name : "";
    if (name === "QuotaExceededError" || name === "NS_ERROR_DOM_QUOTA_REACHED") {
      throw new Error("Could not save word: quota exceeded");
    }
    throw new Error("Could not save word: storage write failed");
  }
  return next;
}
