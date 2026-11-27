# Feature requests for Even / Telegram APIs

Draft for the Heads Up submission form (up to five requests). These are proposed future improvements, not implemented features, and they are not part of the product pitch.

1. **Official Telegram Mini App session on G2.** A supported way to attach a user Telegram account (not only a bot token) so Glance can read chosen personal chats and send replies as the wearer, with a pairing code on a companion page because Google-style OAuth does not work inside the Even WebView.

2. **Notification-safe background peek.** G2 currently cannot show content once the user switches away. A single-line wake event for a high-priority message from a starred chat would make the read-and-respond loop useful in the street, not only while the app is focused. The current app is an interactive inbox prototype, not a notification service.

3. **Voice-to-text with a confirm card.** A first-class, one-shot ASR result as a text container — with an explicit Confirm / Edit / Cancel — would let people dictate a reply without canned lines. Voice input is not implemented in this version.

4. **R1 ring directional mapping for lists.** Documented, reliable left / right / click on the R1 ring for cycling replies would keep thumbs off the glasses temples during a short confirm.

5. **Safer bot-token handling outside the WebView.** Fetching `https://api.telegram.org` from the WebView already needs a network whitelist. A first-party Even proxy or signed companion-channel would avoid putting a bot token in the glasses WebView at all. A bot token must never live in client-side glasses code.
