import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { startPwa } from "@freeappstore/sdk/pwa";
import "./index.css";
import App from "./App";

startPwa({
  enabled: import.meta.env.PROD,
  offlineFeatures: ["Search and browse the built-in dictionary", "View and save words on this device"],
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
