# ChatGPT critique prompt — Halo Glance (Heads Up: Even Realities)

You are a strict hackathon judge and editor. Critique this Even Realities G2 hackathon entry before it is submitted to DoraHacks. Be blunt. Do not flatter. Score it 0–100 and list concrete fixes, in priority order, that can still be done in the next few hours.

## Context

- Hackathon: Heads Up: Even Realities (deadline 29 Nov 2026 19:59 UTC / 30 Nov 2026 02:59 WIB)
- Track: Messaging & News; also asking for Best Telegram integration, with honest limits
- Prize relevant to us: $1,250 track first, $375 second, $1,000 Best Telegram, $2,000 grand
- Judging: Usefulness on G2 30%, Read and write 25%, Technical execution 20%, UX for display and voice 15%, Business potential and safety 10%
- Constraints: G2 display is monochrome green, 576×288 per eye. Apps are web apps in a WebView talking to G2 through the Even Hub SDK. No glasses required; official simulator exists. Demos must not hold user funds. Google sign-in does not work in the WebView.

## What we claim, and what we do not

We claim:

- A working read-and-write loop: one ranked message, canned reply, next, snooze, confirm.
- A glasses implementation in `src/glass.ts` using official Even Hub text containers, event capture, and QA-required exit (`shutDownPageContainer(1)`).
- A public companion preview at https://halo-glance.vercel.app that uses the same state machine.
- Ranking: DMs and questions first, then groups, then channels.

We do not claim:

- That the demo was recorded on physical G2 glasses.
- That the official evenhub-simulator window is what appears in the video (the video is the companion preview).
- That the inbox is a live Telegram account. It is sample data.
- That Telegram Bot API send/receive is live. It is only declared (network allowlist) for a later pairing step.

## Materials to review

I will paste or attach:

1. The README
2. The DoraHacks draft (`submission/DORAHACKS-DRAFT.md`)
3. `FEATURE-REQUESTS.md`
4. `src/glass.ts`, `src/data.ts`, `src/companion.ts`, `app.json`
5. The demo video, or a shot-by-shot description of `video/demo.mp4`

## Please answer

1. Overall score (0–100) and whether you would advance this to a track prize, the Telegram special, both, or neither, and why.
2. Claim audit: any overclaim, missing disclosure, or wording that a judge could call misleading.
3. Product and UX: is the read-and-write loop convincing on a 576×288 green canvas? What is missing for “usefulness on G2”?
4. Telegram special: is it honest to request that prize, or should we drop it and only enter Messaging?
5. Technical execution: is the Even Hub usage real and non-trivial, or is the companion site doing all the work?
6. Demo video: is it clear, captioned, and honest? What should be recut?
7. The five feature requests: which help, which sound like filler?
8. A punch-list of edits, ordered by impact, that we can finish before the deadline.
9. A rewritten short description (≤ 120 words) you would actually submit, if ours is weak.
