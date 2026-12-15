import { useEffect, useState } from "react";
import { useSetting } from "@freeappstore/sdk/ui";
import { phone } from "../models/on-device";
import { browserSupported, browserTranslator, modelTranslator, smallTranslator, type Translator } from "../models/translate";

export const MODEL_SIZE = { small: "225 MB", model: "1.1 GB" } as const;

/** The translator chosen in Settings, as this device can run it, and whether its model still has to be downloaded. */
export function useTranslator() {
  const [chosen] = useSetting<Translator>("translator");
  // A choice this device can't use falls back to one it can: phones have neither the browser's
  // translator nor room for the large model.
  const using: Translator =
    chosen === "browser" && !browserSupported ? "small"
      : chosen === "model" && phone ? (browserSupported ? "browser" : "small")
        : chosen;
  const browser = browserTranslator.use();
  const smallState = smallTranslator.use();
  const largeState = modelTranslator.use();
  const model = using === "small" ? smallTranslator : using === "model" ? modelTranslator : null;
  const state = using === "small" ? smallState : largeState;

  // Whether the model's files are on this device. Downloading waits for a tap; starting one already here does not.
  const [stored, setStored] = useState<boolean | null>(null);
  useEffect(() => {
    if (!model) return;
    let live = true;
    model.stored().then((found) => { if (live) setStored(found); }, () => { if (live) setStored(false); });
    return () => { live = false; };
  }, [model, state.status]);
  useEffect(() => { if (model && stored) model.load({ auto: true }).catch(() => {}); }, [model, stored]);

  const needsDownload = model !== null && stored === false && state.status !== "loading" && state.status !== "ready";
  const download = () => model?.load().catch(() => {});
  return { using, browser, model, state, needsDownload, download, size: using === "browser" ? "" : MODEL_SIZE[using] };
}
