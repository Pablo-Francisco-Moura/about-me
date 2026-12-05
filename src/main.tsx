import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import AppRoot from "./AppRoot.tsx";
import "./settings/i18n.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppRoot />
  </StrictMode>,
);
