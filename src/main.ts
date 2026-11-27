import "./styles.css";
import { startCompanion } from "./companion";
import { startGlassApp } from "./glass";

const root = document.querySelector<HTMLDivElement>("#app")!;

function looksLikeEvenRuntime(): boolean {
  const params = new URLSearchParams(location.search);
  const win = window as Window & { flutter_inappwebview?: unknown };
  // The Even Hub SDK creates window.EvenAppBridge in any browser, so that
  // property is not a reliable host signal. Use the Flutter InAppWebView
  // hook, a G2-like user agent, or an explicit ?glass=1 query.
  return Boolean(
    params.has("glass") ||
      win.flutter_inappwebview ||
      /EvenHub|EvenG2|even_hub|EvenRealities/i.test(navigator.userAgent),
  );
}

async function boot(): Promise<void> {
  if (looksLikeEvenRuntime()) {
    await startGlassApp();
    return;
  }
  startCompanion(root);
}

void boot();
