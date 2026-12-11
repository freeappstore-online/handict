import { getPreference, setPreference } from "@freeappstore/sdk/persist";

const NAMESPACE = "handict";
const KEY = "saved-word-ids";

function isSavedIds(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((id) => typeof id === "string" && id.length > 0 && id.length <= 100);
}

export function getSavedIds(): string[] {
  const res = getPreference<string[]>(NAMESPACE, KEY, isSavedIds);
  if (!res.ok) throw new Error(`Could not read saved words (${res.reason}). Your existing data has not been changed.`);
  return res.value ?? [];
}

export function toggleSaved(id: string): string[] {
  const current = getSavedIds();
  const next = current.includes(id)
    ? current.filter((x) => x !== id)
    : [...current, id];
  const res = setPreference(NAMESPACE, KEY, next, isSavedIds);
  if (!res.ok) throw new Error(`Could not save this word (${res.reason}). No changes were saved. Check your browser storage and try again.`);
  return next;
}
