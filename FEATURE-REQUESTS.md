# Feature requests for Even / Telegram APIs

Draft for the Heads Up submission form (up to five requests). Not submitted yet.

1. **Official Telegram Mini App session on G2.** A supported way to attach a user Telegram account (not only a bot token) so Glance can read chosen personal chats and send replies as the wearer, with a pairing code on a companion page because Google-style OAuth does not work inside the Even WebView.

2. **Notification-safe background peek.** G2 currently cannot show content once the user switches away. A single-line wake event for “high-priority message from a starred chat” would make the read-and-write loop useful in the street, not only while the app is focused.

3. **Voice-to-text with a confirm card.** The microphone permission exists, but a first-class, one-shot ASR result as a text container — with an explicit Send / Edit / Cancel — would let people dictate a reply without canned lines.

4. **R1 ring directional mapping for lists.** Documented, reliable left / right / click on the R1 ring for cycling replies would keep thumbs off the glasses temples during a short confirm.

5. **Bot API CORS and a tighter allowlist story.** Fetching `https://api.telegram.org` from the WebView already needs a network whitelist. A first-party Even proxy or signed companion-channel would avoid putting a bot token in the glasses WebView at all.
