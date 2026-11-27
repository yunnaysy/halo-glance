# DoraHacks submission draft for Halo Glance (ready to paste; NOT yet submitted)

**Project name:** Halo Glance
**Tagline:** Telegram, at a glance — one important message on Even G2, then a reply, skip, or snooze without taking out your phone.
**Hackathon:** Heads Up: Even Realities Hackathon
**Track:** Messaging & News (also requesting consideration for Best Telegram integration, with the limits below)
**Team:** Solo, Yunay (yunnaysy)

## Links

- Public repo: https://github.com/yunnaysy/halo-glance
- Live companion preview: https://halo-glance.vercel.app
- Demo video file: `video/demo.mp4` (YouTube link to be added after upload)
- Feature requests: `FEATURE-REQUESTS.md`

## Short description

Everyday messaging still forces people to pull out a phone, unlock it, and scan a pile of chats for the one line that matters. Even G2 can show a private glance in ordinary eyewear, but a useful G2 app has to be a read-and-write loop, not a website squeezed onto a 576×288 green canvas.

Halo Glance does one job. It shows a single ranked message on the G2 display and lets the wearer act on it in a second or two: reply with a canned line, skip to the next message, or snooze it to the end of the queue. After a send, the app confirms what was queued, then advances. Exit uses the system confirmation dialog required by Even QA.

## What judges can try right now

The public site is a companion preview of the **same state machine** the Even Hub glasses app uses. Open https://halo-glance.vercel.app, read the first high-priority message, try Reply → Send, Next, and Later, and watch the queue change. Keyboard shortcuts: R, N or Space, L, Enter.

The glasses implementation lives in `src/glass.ts`: four `TextContainerProperty` objects on a 576×288 canvas, `textContainerUpgrade` for flicker-free updates, and `shutDownPageContainer(1)` on double-tap.

## What is demonstrated, and what is not

- **Demonstrated:** the read-and-write loop, message ranking (DMs and questions first, then groups, then channels), canned replies, next, snooze, confirm, and the companion preview of the G2 canvas.
- **Not demonstrated:** a physical Even G2 pair, a recording of the official `evenhub-simulator` window, or a live Telegram account. The inbox in the demo is sample data.
- **Designed but not shown live:** a later opt-in Telegram Bot API path. `app.json` already declares a network allowlist for `https://api.telegram.org` and a microphone permission for a future voice reply. The current demo does not call Telegram and does not use the microphone.

This is a first version built during the hackathon window, starting 28 Nov 2026. Open-source libraries are the Even Hub SDK and Vite. No preexisting product code was reused.

## How to run the official simulator

```bash
git clone https://github.com/yunnaysy/halo-glance
cd halo-glance
npm install
npm run dev
npx --yes @evenrealities/evenhub-simulator http://localhost:5173
```

## API feature requests

See `FEATURE-REQUESTS.md`. The five requests cover a real Telegram user session on G2 (not only a bot token), a notification-safe background peek, voice-to-text with an explicit confirm card, clearer R1 ring mapping for lists, and a safer way to keep bot tokens out of the WebView.

## Demo video script (English captions, 1280×720, no audio; matches `video/demo.mp4`)

| Time | On screen | Caption |
| --- | --- | --- |
| Opening card | Title | Halo Glance: Telegram, at a glance, for Even G2 |
| Problem card | Why it exists | One important message, then a reply, without taking out your phone |
| Live preview | halo-glance.vercel.app | Companion preview of the same state machine as the glasses app. Demo inbox, not a live Telegram account. Not a recording from physical G2 glasses. |
| Live preview | Reply / Send | Canned reply queued, confirmation, then the next message |
| Live preview | Next and Later | Next keeps the message; Later snoozes it to the end of the queue |
| Limits card | Honest limits | No hardware test in this demo; official simulator can be run locally; Bot API pairing is not shown live |
| End card | Links | Repo, live preview, MIT license |
