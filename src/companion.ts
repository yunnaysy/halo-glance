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
      apply("left");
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
          <p class="eyebrow">Even G2 · Messaging &amp; News · Heads Up hackathon</p>
          <h1>Telegram,<br>at a glance.</h1>
          <p class="lede">An interactive messaging prototype for Even G2. It shows one ranked sample message on the 576×288 display and lets you try a canned reply, skip, or move the item to the end of the queue — without taking out a phone.</p>
        </header>
        <section class="preview-wrap" id="preview">
          <div class="device">
            <p class="device-label">Companion preview · 576 × 288 · same state machine as the glasses app (<code>src/data.ts</code>)</p>
            <div class="g2" role="img" aria-label="Even G2 companion preview, not a recording from physical glasses">
              <pre id="g2-body">${escapeHtml(screenText(state))}</pre>
              <div class="g2-bar">
                <button data-act="left" ${left ? "" : "disabled"}>${escapeHtml(left || " ")}</button>
                <button data-act="mid" ${mid ? "" : "disabled"}>${escapeHtml(mid || " ")}</button>
                <button data-act="right" ${right ? "" : "disabled"}>${escapeHtml(right || " ")}</button>
              </div>
            </div>
            <p class="hint">This page is a desktop preview of the same <code>reduce()</code> state machine the Even Hub app uses on the 576×288 canvas. It is not a recording from physical G2 glasses, and it is not a live Telegram inbox. On G2, tap a temple or the R1 ring. Double-tap the body to exit. Keys: R reply · N or Space next · L later · Enter opens reply or confirms locally.</p>
          </div>
          <aside class="card">
            <p class="badge">Demo inbox · six sample chats</p>
            <h2>Now on screen</h2>
            ${message ? `<p class="meta">${escapeHtml(message.from)} · ${escapeHtml(message.chat)} · ${escapeHtml(message.priority)} priority · ${remaining} left</p><p class="quote">${escapeHtml(message.text)}</p>` : `<p class="meta">Inbox clear.</p>`}
            <p class="meta">Messages are ordered with a simple priority rule: high before normal, then by chat type (direct messages, then groups, then channels). Confirming a canned reply updates local state only. Nothing is delivered to Telegram. A Bot API pairing path is future work and is not implemented in this preview.</p>
          </aside>
        </section>
        <section class="grid" id="build">
          <article class="card">
            <h2>Read, then respond</h2>
            <p>The preview shows one message at a time. Reply opens canned lines. Confirm is a local action — it does not send a Telegram message — then Glance advances. Next keeps the item and moves forward. Later moves it to the end of the current queue; it is not a timed reminder. This is an interactive inbox prototype, not a notification service.</p>
          </article>
          <article class="card">
            <h2>No glasses required to try it</h2>
            <p>Open this site, or run the official Even Hub simulator against <code>npm run dev</code>. A real G2 pair is optional and has not been used in this first version’s demo.</p>
          </article>
          <article class="card">
            <h2>Built for the G2 canvas</h2>
            <p>The glasses UI is four Even Hub text containers, not a squeezed website. The companion and the glasses path both call the same <code>createState</code>, <code>reduce</code>, <code>screenText</code>, and <code>actionBar</code> functions in <code>src/data.ts</code>.</p>
          </article>
        </section>
        <section class="card wide">
          <h2>Safety and business</h2>
          <p>Halo Glance is a wearable interaction prototype, not a live messaging product. The inbox is sample data. Confirming a reply does not contact Telegram or any other network. If a live Telegram path is added later, a bot token must not live in the glasses WebView — pairing should happen on a companion page. See <code>FEATURE-REQUESTS.md</code>.</p>
          <p>The intended user is someone who needs a two-second triage of an important chat without unlocking a phone. The business case depends on a later official Telegram session on G2. This submission demonstrates the interaction model on the G2 canvas, not a finished Telegram integration.</p>
        </section>
        <section class="card wide">
          <h2>Run it on the official simulator</h2>
          <pre class="code">git clone https://github.com/yunnaysy/halo-glance
cd halo-glance
npm install
npm run dev
npx --yes @evenrealities/evenhub-simulator http://localhost:5173</pre>
          <p class="meta">What you should see: the first sample message is Mira, a high-priority direct message. Reply, Next, and Later should match this companion. If the simulator injects a Flutter InAppWebView hook or a G2-like user agent, the page boots the Even Hub glasses path (<code>src/glass.ts</code>) instead of this companion chrome. If it does not inject a host, this companion still loads. Append <code>?glass=1</code> only to force the glasses path; in a normal browser that path may fail because the Flutter handler is missing, which is expected.</p>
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
