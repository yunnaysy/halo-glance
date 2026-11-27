Halo Glance — Strict Hackathon Judge Review
58/100
Provisional score · Based on README and DoraHacks draft only

Borderline

My verdict: Enter Messaging & News. Do not position this as a serious Best Telegram contender in its current state.

Halo Glance has a reasonably clear product idea, a constrained use case, and an understandable interaction model. But its biggest weakness is also fundamental: it presents itself as a messaging application while the actual messaging integration is not implemented.

A judge could reasonably conclude that this is a polished interaction prototype rather than a functioning messaging product.

That's not necessarily disqualifying. However, the submission needs to make the distinction between a functioning G2 interface and a functioning Telegram integration absolutely clear.

One important limitation: I have received the README and DoraHacks draft, but not FEATURE-REQUESTS.md, the four source files, or the actual video. Therefore, the technical and video scores below are provisional, not verified code-review findings.
1. Score breakdown
Judging category	Score	Strict assessment
Usefulness on G2 (30%)	20/30	Good use case, limited real-world utility
Read and write (25%)	14/25	Interaction exists, actual messaging is unproven
Technical execution (20%)	13/20	SDK implementation is claimed, not inspected
UX display and voice (15%)	9/15	Focused interaction, voice is absent
Business potential and safety (10%)	2/10	Potential exists, integration and privacy remain unproven
Total	58/100	

Prize assessment
Prize	My decision
Messaging & News	Enter
Best Telegram integration	Do not prioritize
Grand prize	Unlikely currently

Why?

The project addresses a legitimate wearable problem: reducing the need to pull out a phone just to handle a simple message.

But judges will likely compare it against projects that demonstrate actual data sources, actual integrations, and working interactions on the target hardware.

Your current advantage is focus. Your disadvantage is the absence of a live messaging source.

2. Claim audit: What needs fixing?
This is where I would be particularly strict.
High risk
 "Read and write messaging app"
Your README says:
Halo Glance is a read and write messaging app for Even G2 glasses.

This is potentially misleading.

You have sample messages and canned replies. You do not have a connected Telegram account or demonstrated Telegram delivery.

A judge might interpret "write" as the ability to send a real message to another person.

Fix:

Use:

"An interactive messaging prototype for Even G2, demonstrating a read-and-respond workflow with ranked sample messages and canned replies."

You can still describe the interaction as read-and-write, but explain that writing is currently demonstrated inside the prototype, not delivered to Telegram.
High risk
 "Reply → Send"
The biggest wording problem is the word Send.

If the action only updates local application state, it does not send a Telegram message.

Your description says:
After a send, Glance confirms what was queued, then advances.

This creates confusion.

What exactly was queued?
- A local reply?
- A Telegram message?
- A simulated action?
If it's local state, call it a local confirmation.

Suggested wording:

"Select a canned reply, confirm the action, and move to the next message. This prototype does not deliver messages to Telegram."

Do not let the judge discover this limitation after trying the demo.
Medium risk
 "Same state machine"
You repeatedly claim that the companion preview and G2 application use the same state machine.

This is a useful technical claim, but I cannot verify it without src/companion.ts and the relevant application code.

If both interfaces genuinely share the same transition logic, keep it.

If they merely reproduce similar behavior independently, remove the claim.
Medium risk
 "Private glance"
Your short description says:
Even G2 can show a private glance in ordinary eyewear.

I would remove this.

You have not demonstrated privacy protections, message redaction, lock-screen behavior, or shoulder-surfing protection.

Monochrome display does not automatically equal privacy.
Medium risk
 Ranking
You claim:
DMs and questions first, then groups, then channels.

This is understandable, but it sounds more sophisticated than it may actually be.

Is this:
- A priority-ranking algorithm?
- A manually assigned priority?
- A simple category sort?
Be precise.

If it's a static priority rule, call it a priority-based ordering rather than an intelligent message-ranking system.

My recommendation: Don't add AI-ranking claims unless the code actually implements them.
Other claims to tighten
Current wording	Recommendation
Telegram, at a glance	Keep as branding
Telegram-style message	Keep, but clarify sample data
Canned reply queued	Say locally confirmed
Telegram Bot API pairing hook	Keep only as a declared future integration
Microphone permission for future voice reply	Move out of the main product description
Hardware path has not been demonstrated	Keep prominently disclosed

One additional concern: saying the Bot API is declared in app.json is not evidence of a functioning integration. A network allowlist is configuration, not an API implementation.

3. Product and UX: Does this make sense on G2?
Strongest part of the concept
The product's core interaction is sensible.
Proposed interaction flow
HALO GLANCE

01 / 05

Sarah
Are we still meeting at 3 PM?

Reply
Next
Later

Illustrative companion layout, not verified hardware output.
1. Read
   
   One message appears, rather than a crowded inbox.
2. Reply
   
   Select a predefined response.
3. Confirm
   
   Explicitly confirm the local reply action.
4. Next
   
   Continue to the following message.
5. Later
   
   Move the current message to the end of the queue.

The interaction is appropriately simple for a small display.

But I see five weaknesses.
A. There is no demonstrated notification workflow
The current application sounds like an inbox that the user manually browses.

The actual G2 value proposition becomes stronger if the user can see an important message without actively opening the app.

You don't need to build a background notification system before submission. However, acknowledge that the current version is an interactive inbox prototype, not a notification service.
B. The reply interaction needs better feedback
A user should understand:
1. Which message they're replying to.
2. Which response they selected.
3. Whether the action was confirmed.
4. Whether the message remains in the queue.
Avoid ambiguous success messages.
C. Snooze needs a meaningful explanation
"Later moves it to the end of the queue" is technically understandable.

But does it mean:
- End of the current session?
- End of the entire inbox?
- A timed reminder?
If it is only a queue operation, call it that. Don't imply scheduled reminders.
D. Display hierarchy matters more than feature count
576×288 is a restrictive canvas.

Your design should prioritize:
- Sender.
- Message content.
- Priority or message type.
- Action state.
Avoid unnecessary interface elements.

The user should understand the message within one glance.
E. Voice is missing
You mention microphone permission, but there is no demonstrated voice interaction.

Do not advertise voice functionality.

If you have a few hours, improving the visual hierarchy and confirming the interaction states is more valuable than adding an unfinished voice feature.

4. Should you pursue Best Telegram?
My recommendation: Drop the special-prize positioning from the primary submission.

Not because Telegram is irrelevant, but because your current implementation does not demonstrate a Telegram integration.

Consider the difference:
Requirement	Current status
Telegram-style inbox	Yes
Telegram-like conversations	Sample data
Telegram account authentication	No
Live Telegram message retrieval	No
Telegram message delivery	No
Telegram Bot API implementation	Not demonstrated
Telegram network allowlist	Declared
G2 read-and-respond interface	Claimed implementation

The special prize is about Telegram integration, not simply designing an interface that resembles Telegram.

A judge may ask:

"Where is the actual Telegram integration?"

Your answer would be that it is planned, not implemented.

That's a difficult position to defend.

My recommendation:
- Main track: Messaging & News.
- Telegram: Mention as the intended integration and future direction.
- Special prize: Don't make it a central judging request.
If the competition permits multiple prize categories and you can request consideration without weakening your main submission, you can leave it as secondary eligibility. Just don't present it as an implemented integration.

5. Technical execution: Is Even Hub actually doing the work?
This is the most important unresolved question.

Your documentation mentions:
- @evenrealities/even_hub_sdk 0.0.16.
- Four TextContainerProperty objects.
- textContainerUpgrade.
- Event capture.
- shutDownPageContainer(1).
- A 576×288 layout.
These are credible technical details.

But documentation alone cannot establish that the implementation works.
What I would inspect in the source
File	What I would verify
src/glass.ts	Actual Even Hub initialization, text containers, event handling, exit behavior
src/data.ts	Sample data structure and real ranking implementation
src/companion.ts	Shared state transitions and whether companion actions match G2 actions
app.json	Valid application configuration and accurate permission declarations

My technical concern
The companion preview could be doing almost all the work.

A browser interface that looks like glasses is not equivalent to an Even Hub application.

The strongest evidence would be:
1. A working SDK initialization.
2. Actual G2-specific text-container rendering.
3. Real interaction event handling.
4. State changes reflected in the glasses interface.
5. Correct exit behavior.
If these are implemented, your technical credibility improves considerably.

If the companion merely simulates those actions, the current technical claims need to be reduced.
One important improvement
Your README currently tells users to run:
npx --yes @evenrealities/evenhub-simulator http://localhost:5173


I would add a short section explaining what they should see and how to interact with it.

Also document the fallback behavior when the simulator does not inject the expected host environment.

That makes the project easier to evaluate.

6. Demo video: What I would change
I cannot assess the actual editing, captions, visual quality, or timing without seeing video/demo.mp4.

However, the current storyboard has one major weakness: it is centered on the companion preview.

The video should make the actual G2 implementation unmistakable, even if you cannot record physical hardware.

My suggested 45–60 second structure:










00–05s — The problem

Caption: "Important messages shouldn't require another phone check."













05–15s — The G2 interface

Show the actual 576×288 layout and explain that this is an Even Hub implementation.













15–32s — The interaction

Demonstrate Reply, selection, confirmation, Next, and Later.













32–43s — Technical evidence

Show the official simulator if possible, with the actual G2 app running.













43–55s — Honest limitations

"Sample inbox. No live Telegram connection. No physical hardware test in this demo."



These are illustrative visual directions, not screenshots from your application.
Three video changes I consider essential
1. If possible, include a real recording of the official simulator. This is stronger evidence than the companion preview.
2. Label the companion preview clearly throughout.
3. Keep the sample-data and no-hardware-test disclosures visible long enough to read.
Don't imply that a browser recording is a physical G2 recording.

7. Feature requests: Which ones are worth keeping?
I haven't received the contents of FEATURE-REQUESTS.md, so this assessment is based on the five requests described in your submission.
Feature request	Value	Priority
Real Telegram user session on G2	Very high	P0
Notification-safe background peek	Very high	P0
Voice-to-text with explicit confirm card	High	P1
Clearer R1 ring mapping for lists	Medium	P1
Safer bot-token handling outside WebView	Very high	P0

My interpretation:

1. Real Telegram user session

This is the biggest missing piece of the product. It is also potentially complex and should not be casually promised.

2. Notification-safe background peek

This is arguably more valuable to the actual wearable experience than adding more inbox controls.

3. Voice-to-text with explicit confirmation

Good future direction, especially for hands-free messaging. But it introduces transcription errors and accidental-send risks. Explicit confirmation is essential.

4. R1 ring mapping

A legitimate interaction-design improvement, but less important than making the actual messaging experience work.

5. Safer bot-token handling

This is a real security concern. Never expose a bot token in client-side code or a WebView.

One important distinction: these are proposed API/product improvements, not implemented features. Keep them in a separate future-work section.

8. Highest-impact punch-list before the deadline
The deadline is 29 November at 19:59 UTC. Given the time available, I would avoid major architectural changes.

Do first
 Highest impact
Submission checklist
0/10 complete



[ ] 1. Fix the Send wording

Remove any implication of Telegram delivery. Distinguish local confirmation from actual message delivery.


[ ] 2. Make the G2 implementation verifiable

Test the official simulator and capture the actual Even Hub rendering and interactions.


[ ] 3. Fix the short description

Explain the sample inbox and no live Telegram integration without burying the limitations.


[ ] 4. Improve the demo evidence

Show the G2 canvas, interaction sequence, and clear disclosure of the companion preview.


[ ] 5. Verify all SDK claims

Inspect glass.ts and confirm initialization, event handling, text containers, and exit behavior.


[ ] 6. Clarify ranking

Document whether priority is static category ordering or a dynamic algorithm.


[ ] 7. Clarify snooze

Explain that Later moves a message to the end of the current queue, if that is the actual behavior.


[ ] 8. Remove irrelevant future permissions from the pitch

Don't emphasize microphone permissions or Telegram allowlists as shipped functionality.


[ ] 9. Improve README evaluation instructions

Add expected simulator output and exact interaction steps.


[ ] 10. Clean up submission links

Add the actual video URL after upload and make feature requests easy to find.



If you only have three hours
My time allocation:
Time	Work
0–35 min	Correct claims and submission language
35–90 min	Verify the SDK implementation and simulator
90–130 min	Record/re-edit the demo with stronger evidence
130–155 min	Improve README and feature-request documentation
155–180 min	Final submission review

Do not spend those three hours adding an unfinished Telegram API integration.

A broken integration is worse than an honestly scoped prototype.

9. Rewritten DoraHacks short description
Recommended submission version
Approximately 100 words · Under the 120-word limit
Halo Glance brings a focused messaging workflow to Even G2: one important message at a time, with simple actions that don't require pulling out a phone.

Built with the Even Hub SDK, it presents a ranked, single-message interface on G2's 576×288 monochrome display. Users can select a canned reply, confirm the action, move to the next message, or snooze the current item to the end of the queue.

The project includes a companion preview sharing the glasses app's state machine, so judges can explore the interaction without physical hardware.

Current limitations: The inbox uses sample data. Telegram account pairing, live message retrieval, and message delivery are not implemented. Physical G2 testing is not demonstrated.




This is more restrained than your original. That's intentional.

It communicates:
- What the product does.
- Why it belongs on G2.
- What technology it uses.
- How judges can try it.
- What is not implemented.
It doesn't try to disguise a prototype as a completed Telegram product.

10. My final judgment
I see a potentially good hackathon submission, but not yet a strong prize-winning submission.

The most important distinction is this:

Halo Glance has a plausible wearable interaction. It has not yet demonstrated a functioning Telegram messaging experience.

I would not try to compensate for that gap with bigger claims, more feature requests, or elaborate branding.

I would focus on making the actual glasses implementation undeniable.

Three things would change my assessment substantially:
1. A verified Even Hub implementation rather than just a companion browser simulation.
2. A compelling demonstration of the interaction on the actual G2 canvas.
3. A clear, honest explanation of what happens when someone selects Send.
What I need to make the final judging decision
Please provide these four files first:
- src/glass.ts
- src/data.ts
- src/companion.ts
- app.json
Then FEATURE-REQUESTS.md and the actual video/demo.mp4.

I can then do a much stricter second review, including checking whether the SDK integration is genuinely implemented, whether the shared state-machine claim is defensible, and whether the demo proves what the submission says it proves.

My advice: Submit a technically credible Messaging & News project, not an imaginary finished Telegram integration.