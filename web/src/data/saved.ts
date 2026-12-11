import { getPreference, setPreference } from "@freeappstore/sdk/persist";

const KEY = "handict_saved_ids";

export async function getSavedIds(): Promise<string[]> {
  const res = await getPreference<string[]>(KEY);
  if (res.ok && Array.isArray(res.value)) return res.value;
  return [];
}

export async function toggleSaved(id: string): Promise<string[]> {
  const current = await getSavedIds();
  const next = current.includes(id)
    ? current.filter((x) => x !== id)
    : [...current, id];
  await setPreference(KEY, next);
  return next;
}
