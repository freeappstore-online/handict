import { createState } from "../models/state";
import { addCopy, addTranslation, type Copied, type Translated } from "./history";

/** Why something could not be kept on this device, until it has been shown (StorageNotice). */
export const storageProblem = createState<string | null>(null);

/** A list kept in this device's storage, shared by every screen and tab. */
function stored<T extends { zh: string }>(key: string) {
  const read = (): T[] => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      return Array.isArray(value) ? (value as T[]) : [];
    } catch {
      return [];
    }
  };
  const state = createState<T[]>(read());
  window.addEventListener("storage", (e) => { if (e.key === key) state.set(read()); });
  const write = (next: T[]) => {
    state.set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      storageProblem.set("This device’s storage is full or blocked, so history is not being kept.");
    }
  };
  const remove = (zh: string) => write(state.get().filter((item) => item.zh !== zh));
  return { use: state.use, get: state.get, write, remove, clear: () => write([]) };
}

export const translations = stored<Translated>("fas:handict:translations");
export const copies = stored<Copied>("fas:handict:copied-phrases");

export const recordTranslation = (entry: Omit<Translated, "at">) =>
  translations.write(addTranslation(translations.get(), { ...entry, at: Date.now() }));

export const recordCopy = (phrase: Omit<Copied, "count" | "at">) =>
  copies.write(addCopy(copies.get(), phrase, Date.now()));
