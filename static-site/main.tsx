import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "../app/page";
import "./fonts.css";
import "../app/globals.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Luviom root element not found");
}

if (window.top !== window.self) {
  document.body.className = "frame-blocked";
  root.innerHTML = "<main><strong>Luviom does not run inside embedded frames.</strong><p>Open the site directly to protect the Lantern maker from interface overlays.</p></main>";
} else {
  createRoot(root).render(
    <StrictMode>
      <Home />
    </StrictMode>,
  );
}
