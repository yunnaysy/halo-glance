# Halo Glance

Telegram, at a glance — an Even G2 app for the [Heads Up: Even Realities Hackathon](https://dorahacks.io/hackathon/even-realities).

Halo Glance is a **read and write** messaging app for Even G2 glasses. It shows one ranked Telegram-style message at a time on the 576×288 monochrome display, then lets you reply with a canned line, skip to the next message, or snooze it to the end of the queue.

You do not need a pair of glasses to try it. The public companion site at [halo-glance.vercel.app](https://halo-glance.vercel.app) uses the **same state machine** as the Even Hub glasses app. The official Even Hub simulator can also be pointed at a local dev server. **This first version has not been run on physical G2 glasses.** The demo inbox is sample data, not a live Telegram account.

## Track

**Messaging & News**, with a documented path toward the **Best Telegram integration** special prize. The shipped demo completes the read-and-write loop with a realistic sample inbox so judges can try it immediately. A Telegram Bot API pairing hook is declared in `app.json` (network allowlist for `https://api.telegram.org`) but is **not demonstrated live** in this version.

## How it feels on G2

- One message fills the canvas. Direct messages and questions are ranked first, then groups, then channels.
- **Reply** opens five canned replies. Cycle, then **Send**.
- **Next** keeps the message and moves forward.
- **Later** snoozes the message to the end of the queue.
- After a send, Glance confirms what was queued, then advances.
- Double-tap the body to leave. Exit uses `shutDownPageContainer(1)` so the system confirmation dialog appears (required by Even QA).

On the companion preview, the same actions are buttons, or keys: `R` reply, `N` or Space next, `L` later, Enter send or open reply.

## Quick start

```bash
git clone https://github.com/yunnaysy/halo-glance
cd halo-glance
npm install
npm run dev
```

Open http://localhost:5173 for the companion site and the in-browser G2 preview.

To run the official simulator:

```bash
npx --yes @evenrealities/evenhub-simulator http://localhost:5173
```

If the official simulator does not inject a Flutter host or G2 user agent, open the dev URL with `?glass=1` to force the glasses path. On hardware, start the dev server, then `evenhub qr --url "http://<LAN-IP>:5173"` and scan from the Even app in developer mode. That hardware path has not been demonstrated in the submitted demo.

## What already existed

Nothing in this repository predates 28 Nov 2026. The app is built on the public Even Hub SDK (`@evenrealities/even_hub_sdk` 0.0.16) and the documented text-container APIs from [Your First App](https://hub.evenrealities.com/docs/get-started/quickstart/first-app).

## Honest limits

- The demo inbox is fictional sample chats. No Telegram user session is attached.
- Live Bot API send/receive is designed for a later pairing step and is not shown in the video or the hosted preview.
- The hosted demo is a browser companion preview, not a capture from G2 hardware and not a capture from the official simulator window.
- Google sign-in inside the Even WebView is not used; the hackathon notes that it does not work there.

## Submission materials

- DoraHacks paste draft: [`submission/DORAHACKS-DRAFT.md`](submission/DORAHACKS-DRAFT.md)
- Feature requests: [`FEATURE-REQUESTS.md`](FEATURE-REQUESTS.md)
- ChatGPT critique prompt: [`submission/CHATGPT-CRITIQUE-PROMPT.md`](submission/CHATGPT-CRITIQUE-PROMPT.md)
- Demo video file: `video/demo.mp4` (English captions, 1280×720)

## License

MIT.
