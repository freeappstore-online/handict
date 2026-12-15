import { useEffect } from "react";
import { useToast } from "@freeappstore/sdk/ui";
import { storageProblem } from "../data/lists";

/** Shows, once, why something could not be kept on this device. */
export function StorageNotice() {
  const problem = storageProblem.use();
  const toast = useToast();
  useEffect(() => {
    const current = storageProblem.get(); // not `problem`: an effect that runs again must not show it twice
    if (!current) return;
    storageProblem.set(null);
    toast.show(current, { variant: "error", duration: 8000 });
  }, [problem, toast]);
  return null;
}
