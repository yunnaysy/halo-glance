# Halo Glance

Telegram, at a glance — an interactive messaging prototype for Even G2, built for the [Heads Up: Even Realities Hackathon](https://dorahacks.io/hackathon/even-realities).

Halo Glance demonstrates a read-and-respond workflow on the 576×288 monochrome display: one ranked sample message at a time, a canned reply you confirm locally, skip to the next message, or move the current item to the end of the queue.

You do not need a pair of glasses to try it. The public companion site at [halo-glance.vercel.app](https://halo-glance.vercel.app) uses the **same state machine** as the Even Hub glasses app — both call `createState`, `reduce`, `screenText`, and `actionBar` from `src/data.ts`. The official Even Hub simulator can also be pointed at a local dev server. **This first version has not been run on physical G2 glasses.** The demo inbox is sample data, not a live Telegram account. Confirming a reply does not deliver a message to Telegram.

## Track

**Messaging & News.** Telegram is the intended future integration, not a shipped feature of this submission. This prototype is not positioned for the Best Telegram integration special prize.

## How it feels on G2

- One message fills the canvas. Ordering is a simple priority rule: high before normal, then by chat type (direct messages, then groups, then channels). It is not an AI ranker.
- **Reply** opens five canned replies. Cycle, then **Confirm**. Confirm updates local state only and does not send a Telegram message.
- **Next** keeps the message and moves forward.
- **Later** moves the message to the end of the current queue. It is not a timed reminder.
- After a local confirmation, Glance shows a short confirm card, then advances and removes that item from the queue.
- Double-tap the body to leave. Exit uses `shutDownPageContainer(1)` so the system confirmation dialog appears (required by Even QA).

This is an interactive inbox prototype, not a notification service. On the companion preview, the same actions are buttons, or keys: `R` reply, `N` or Space next, `L` later, Enter opens reply or confirms locally.

## Quick start

```bash
git clone https://github.com/yunnaysy/halo-glance
cd halo-glance
npm install
npm run dev
```

Open http://localhost:5173 for the companion site and the in-browser G2 preview. You should see a landing page and a 576×288 green preview. The first sample message is Mira, a high-priority direct message.

To run the official simulator:

```bash
npx --yes @evenrealities/evenhub-simulator http://localhost:5173
```

If the simulator injects a Flutter InAppWebView hook or a G2-like user agent, the page boots the Even Hub glasses path in `src/glass.ts` (four text containers, no companion chrome). If it does not inject a host, the companion still loads, which is expected. Append `?glass=1` only to force the glasses path; in a normal browser that path may fail because the Flutter handler is missing.

On hardware, start the dev server, then `evenhub qr --url "http://<LAN-IP>:5173"` and scan from the Even app in developer mode. That hardware path has not been demonstrated in the submitted demo.

## What already existed

Nothing in this repository predates 28 Nov 2026. The app is built on the public Even Hub SDK (`@evenrealities/even_hub_sdk` 0.0.16) and the documented text-container APIs from [Your First App](https://hub.evenrealities.com/docs/get-started/quickstart/first-app).

## Honest limits

- The demo inbox is fictional sample chats. No Telegram user session is attached.
- Telegram account pairing, live message retrieval, and message delivery are not implemented. A Bot API network allowlist in `app.json` is configuration for future work, not a working integration.
- Voice or microphone input is not implemented and is not part of the product pitch. A microphone permission, if declared, is reserved for a later feature request.
- The hosted demo is a browser companion preview, not a capture from G2 hardware and not a capture from the official simulator window.

## Safety and business

Halo Glance is a wearable interaction prototype, not a live messaging product. Confirming a canned reply does not contact Telegram or any other network. If a live Telegram path is added later, a bot token must not live in the glasses WebView; pairing should happen on a companion page (see `FEATURE-REQUESTS.md`).

The intended user is someone who needs a two-second triage of an important chat without unlocking a phone. The business case depends on a later official Telegram session on G2. This submission demonstrates the interaction model, not a finished Telegram integration.

## Submission materials

- DoraHacks paste draft: [`submission/DORAHACKS-DRAFT.md`](submission/DORAHACKS-DRAFT.md)
- Feature requests (future work, not shipped): [`FEATURE-REQUESTS.md`](FEATURE-REQUESTS.md)
- ChatGPT critique and prompt: [`submission/chatgpt-critique.md`](submission/chatgpt-critique.md), [`submission/CHATGPT-CRITIQUE-PROMPT.md`](submission/CHATGPT-CRITIQUE-PROMPT.md)
- Demo video file: `video/demo.mp4` (English captions, 1280×720)

## License

MIT.
