import "@g-ai/3d-ui/theme.css";
import "@g-ai/3d-ui/theme-page.js";
import "./selector.css";
import { isBrowserRecoveryPage, markBrowserAppReady } from "@g-ai/3d-ui/browser";

if (!isBrowserRecoveryPage(document)) markBrowserAppReady(document);
// Safari on iOS shows :active, a card's pressed look, only on a page that listens for touches.
document.addEventListener("touchstart", () => {}, { passive: true });
