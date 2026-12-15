import type { SettingDefinition } from "@freeappstore/sdk/ui";
import { FONT_SETTINGS } from "./fonts";
import { phone } from "./models/on-device";
import { browserSupported, type Translator } from "./models/translate";

/** What reads Chinese aloud: the browser's own voice, or the model downloaded to this device. */
export type Voice = "browser" | "model";

export const SETTINGS: SettingDefinition[] = [
  {
    key: "voice",
    type: "select",
    label: "Voice",
    default: "browser" satisfies Voice,
    description: "Reads Chinese aloud. The browser’s voice needs no space. The model sounds more natural and downloads 127 MB once, on phones too.",
    options: [
      { value: "browser" satisfies Voice, label: "Browser voice (no download)" },
      { value: "model" satisfies Voice, label: "Voice model (127 MB)" },
    ],
  },
  {
    key: "translator",
    type: "select",
    label: "Translator",
    // Phones have no browser translator, so the small model is theirs.
    default: (browserSupported ? "browser" : "small") satisfies Translator,
    description: `Translates what you search for when the dictionary has no entry. Everything stays on this device. ${browserSupported ? "The browser’s translator needs only a small language pack. " : ""}The small model downloads 225 MB once and works on phones too.${phone ? "" : " The large model translates best, downloads 1.1 GB once and needs a computer."}`,
    // The large model is more than a phone can hold, so a phone is not offered it.
    options: [
      ...(browserSupported ? [{ value: "browser" satisfies Translator, label: "Browser translator (no download)" }] : []),
      { value: "small" satisfies Translator, label: "Small model (225 MB)" },
      ...(phone ? [] : [{ value: "model" satisfies Translator, label: "Large model (1.1 GB)" }]),
    ],
  },
  ...FONT_SETTINGS,
];
