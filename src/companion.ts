import {
  actionBar,
  createState,
  current,
  reduce,
  screenText,
  type GlanceState,
} from "./data";

export function startCompanion(root: HTMLElement): void {
  let state = createState();

  const apply = (action: "left" | "mid" | "right") => {
    state = reduce(state, action);
    paint();
  };

  const onKey = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement | null;
    if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
    if (event.key === "ArrowLeft" || event.key === "r" || event.key === "R") {
      event.preventDefault();
      apply(state.screen === "reply" ? "left" : "left");
    } else if (event.key === "ArrowRight" || event.key === "n" || event.key === "N" || event.key === " ") {
      event.preventDefault();
      apply("mid");
    } else if (event.key === "l" || event.key === "L") {
      event.preventDefault();
      apply("right");
    } else if (event.key === "Enter") {
      event.preventDefault();
      apply(state.screen === "reply" ? "right" : "left");
    }
  };

  const paint = () => {
    const message = current(state);
    const [left, mid, right] = actionBar(state);
    const remaining = state.inbox.length;
    root.innerHTML = `
      <div class="page">
        <div class="pill-nav top">
          <a href="#product">Product</a>
          <a href="#preview">Preview</a>
          <a href="#build">Build</a>
        </div>
        <header class="hero" id="product">
          <p class="eyebrow">Even G2 · Messaging track · Heads Up hackathon</p>
          <h1>Telegram,<br>at a glance.</h1>
          <p class="lede">Halo Glance puts one important message on the Even G2 display and lets you reply, skip, or snooze it without taking out your phone. Read, then write — in a second or two.</p>
        </header>
        <section class="preview-wrap" id="preview">
          <div class="device">
            <p class="device-label">Companion preview · 576 × 288 · same state machine as the glasses app</p>
            <div class="g2" role="img" aria-label="Even G2 preview">
              <pre id="g2-body">${escapeHtml(screenText(state))}</pre>
              <div class="g2-bar">
                <button data-act="left" ${left ? "" : "disabled"}>${escapeHtml(left || " ")}</button>
                <button data-act="mid" ${mid ? "" : "disabled"}>${escapeHtml(mid || " ")}</button>
                <button data-act="right" ${right ? "" : "disabled"}>${escapeHtml(right || " ")}</button>
              </div>
            </div>
            <p class="hint">This page is a desktop preview of the same logic the Even Hub app uses on the 576×288 canvas. It is not a recording from physical G2 glasses. On G2, tap a temple or the R1 ring. Double-tap the body to exit. Keys: R reply · N or Space next · L later · Enter send or open reply.</p>
          </div>
          <aside class="card">
            <p class="badge">Demo inbox · six sample chats</p>
            <h2>Now on screen</h2>
            ${message ? `<p class="meta">${escapeHtml(message.from)} · ${escapeHtml(message.chat)} · ${escapeHtml(message.priority)} priority · ${remaining} left</p><p class="quote">${escapeHtml(message.text)}</p>` : `<p class="meta">Inbox clear.</p>`}
            <p class="meta">No Telegram bot token is required for this demo. Messages are ranked locally: direct messages and questions first, then groups, then channels. A Bot API pairing hook is documented for a later, opt-in live path and is not demonstrated in this preview.</p>
          </aside>
        </section>
        <section class="grid" id="build">
          <article class="card">
            <h2>Read and write</h2>
            <p>The glasses show one ranked message at a time. Reply with a canned line, skip to the next, or snooze it to the end of the queue. After you send, Glance confirms what was queued, then advances.</p>
          </article>
          <article class="card">
            <h2>No glasses required to try it</h2>
            <p>Open this site, or run the official Even Hub simulator against <code>npm run dev</code>. A real G2 pair is optional and has not been used in this first version’s demo.</p>
          </article>
          <article class="card">
            <h2>Built for the G2 canvas</h2>
            <p>The glasses UI is four Even Hub text containers, not a squeezed website. The companion site exists so judges can complete the loop in a browser.</p>
          </article>
        </section>
        <section class="card wide">
          <h2>Run it on the official simulator</h2>
          <pre class="code">git clone https://github.com/yunnaysy/halo-glance
cd halo-glance
npm install
npm run dev
npx --yes @evenrealities/evenhub-simulator http://localhost:5173</pre>
        </section>
      </div>
    `;
    root.querySelectorAll("[data-act]").forEach((button) => {
      button.addEventListener("click", () => {
        const act = button.getAttribute("data-act") as "left" | "mid" | "right";
        apply(act);
      });
    });
  };

  window.addEventListener("keydown", onKey);
  paint();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
