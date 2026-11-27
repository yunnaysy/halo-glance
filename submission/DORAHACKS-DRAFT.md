# DoraHacks submission draft for Halo Glance (ready to paste; NOT yet submitted)

**Project name:** Halo Glance
**Tagline:** Telegram, at a glance — an interactive messaging prototype for Even G2: one sample message, then a canned reply, skip, or queue move, without taking out your phone.
**Hackathon:** Heads Up: Even Realities Hackathon
**Track:** Messaging & News
**Team:** Solo, Yunay (yunnaysy)

Do not request the Best Telegram integration special prize for this version. Telegram is the intended future integration, not a shipped feature.

## Links

- Public repo: https://github.com/yunnaysy/halo-glance
- Live companion preview: https://halo-glance.vercel.app
- Demo video file: `video/demo.mp4` (YouTube link to be added after upload)
- Feature requests (future work): `FEATURE-REQUESTS.md`

## Short description

Halo Glance brings a focused messaging workflow to Even G2: one important message at a time, with simple actions that don't require pulling out a phone.

Built with the Even Hub SDK, it presents a single-message interface on G2's 576×288 monochrome display. Messages are ordered with a simple priority rule (high before normal, then direct messages, groups, and channels). Users can select a canned reply, confirm the action locally, move to the next message, or move the current item to the end of the queue.

The project includes a companion preview sharing the glasses app's state machine, so judges can explore the interaction without physical hardware.

Current limitations: The inbox uses sample data. Telegram account pairing, live message retrieval, and message delivery are not implemented. Confirming a reply does not reach Telegram. Physical G2 testing is not demonstrated.

## What judges can try right now

The public site is a companion preview of the **same state machine** the Even Hub glasses app uses (`createState`, `reduce`, `screenText`, and `actionBar` in `src/data.ts`). Open https://halo-glance.vercel.app, read the first high-priority sample message, try Reply → Confirm, Next, and Later, and watch the queue change. Keyboard shortcuts: R, N or Space, L, Enter.

The glasses implementation lives in `src/glass.ts`: four `TextContainerProperty` objects on a 576×288 canvas, `textContainerUpgrade` for flicker-free updates, and `shutDownPageContainer(1)` on double-tap.

## What is demonstrated, and what is not

- **Demonstrated:** the read-and-respond loop on a companion preview of the G2 canvas; simple priority-based ordering; canned replies with a local confirmation; next; moving an item to the end of the current queue.
- **Not demonstrated:** a physical Even G2 pair, a recording of the official `evenhub-simulator` window, a live Telegram account, Telegram delivery, or voice input.
- **Future work, not shipped:** an opt-in Telegram Bot API pairing path. `app.json` may declare a network allowlist for `https://api.telegram.org`. A network allowlist is configuration, not an API implementation. The current demo does not call Telegram and does not use the microphone.

This is a first version built during the hackathon window, starting 28 Nov 2026. Open-source libraries are the Even Hub SDK and Vite. No preexisting product code was reused.

## Safety and business

Halo Glance is a wearable interaction prototype, not a live messaging product and not a notification service. Confirming a canned reply updates local state only; nothing is delivered to Telegram or any other network. If a live Telegram path is added later, a bot token must not live in the glasses WebView — pairing should happen on a companion page (see `FEATURE-REQUESTS.md`).

The intended user is someone who needs a two-second triage of an important chat without unlocking a phone. The business case depends on a later official Telegram session on G2. This submission demonstrates the interaction model, not a finished Telegram integration.

## How to run the official simulator

```bash
git clone https://github.com/yunnaysy/halo-glance
cd halo-glance
npm install
npm run dev
npx --yes @evenrealities/evenhub-simulator http://localhost:5173
```

Expected result: the first sample message is Mira, a high-priority direct message. If the simulator injects a Flutter host or G2-like user agent, the glasses path in `src/glass.ts` boots. If it does not, the companion still loads. Append `?glass=1` only to force the glasses path; in a normal browser that path may fail because the Flutter handler is missing.

## API feature requests

See `FEATURE-REQUESTS.md`. Those five items are proposed API and product improvements, not implemented features. They cover a real Telegram user session on G2 (not only a bot token), a notification-safe background peek, voice-to-text with an explicit confirm card, clearer R1 ring mapping for lists, and a safer way to keep bot tokens out of the WebView.

## Demo video script (English captions, 1280×720, no audio; matches `video/demo.mp4`)

| Time | On screen | Caption |
| --- | --- | --- |
| Opening card | Title | Halo Glance: an interactive messaging prototype for Even G2 |
| Problem card | Why it exists | One important sample message, then a local canned reply, without taking out your phone |
| Live preview | halo-glance.vercel.app | Companion preview of the same state machine as the glasses app. Demo inbox, not a live Telegram account. Not a recording from physical G2 glasses. |
| Live preview | Reply / Confirm | Canned reply confirmed locally. This prototype does not deliver messages to Telegram. |
| Live preview | Next and Later | Next keeps the message. Later moves it to the end of the current queue. |
| Limits card | Honest limits | No hardware test in this demo; official simulator can be run locally; Telegram pairing is future work, not shown live |
| End card | Links | Repo, live preview, MIT license · Messaging & News |
