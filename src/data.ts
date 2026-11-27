export type Priority = "high" | "normal";

export interface GlanceMessage {
  id: string;
  chat: string;
  from: string;
  handle: string;
  text: string;
  when: string;
  priority: Priority;
  kind: "dm" | "group" | "channel";
}

export const REPLIES = [
  { id: "ok", text: "OK, noted." },
  { id: "yes", text: "Yes, that works." },
  { id: "later", text: "I'll check and reply in a bit." },
  { id: "call", text: "Can I call you in 10 minutes?" },
  { id: "thanks", text: "Thanks — on it." },
] as const;

export const DEMO_INBOX: GlanceMessage[] = [
  {
    id: "m1",
    chat: "Mira · Studio brief",
    from: "Mira",
    handle: "@mira",
    text: "Can we move tomorrow's call to 16.00 WIB? I just got the client deck.",
    when: "2m",
    priority: "high",
    kind: "dm",
  },
  {
    id: "m2",
    chat: "Andi",
    from: "Andi",
    handle: "@andi",
    text: "Invoice 214 is approved. Please send the payment details today.",
    when: "18m",
    priority: "high",
    kind: "dm",
  },
  {
    id: "m3",
    chat: "Family",
    from: "Ayah",
    handle: "Family",
    text: "Are you coming home for dinner, or should we start without you?",
    when: "41m",
    priority: "high",
    kind: "group",
  },
  {
    id: "m4",
    chat: "Design Desk",
    from: "Sari",
    handle: "Design Desk",
    text: "I dropped the revised homepage in the folder. Look at the nav spacing?",
    when: "1h",
    priority: "normal",
    kind: "group",
  },
  {
    id: "m5",
    chat: "Telegram Tips",
    from: "Telegram Tips",
    handle: "Channel",
    text: "New: saved message reminders. You can try them in Settings.",
    when: "3h",
    priority: "normal",
    kind: "channel",
  },
  {
    id: "m6",
    chat: "Raka",
    from: "Raka",
    handle: "@raka",
    text: "Coffee tomorrow morning? I'm free after 9.",
    when: "5h",
    priority: "normal",
    kind: "dm",
  },
];

export function sortInbox(messages: GlanceMessage[]): GlanceMessage[] {
  const rank = { high: 0, normal: 1 };
  const kind = { dm: 0, group: 1, channel: 2 };
  return [...messages].sort((a, b) => {
    if (rank[a.priority] !== rank[b.priority]) return rank[a.priority] - rank[b.priority];
    if (kind[a.kind] !== kind[b.kind]) return kind[a.kind] - kind[b.kind];
    return 0;
  });
}

export function wrapText(text: string, width = 42): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > width) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function formatGlance(message: GlanceMessage, index: number, total: number): string {
  const body = wrapText(message.text, 44).slice(0, 4).join("\n");
  const flag = message.priority === "high" ? "!" : " ";
  return [
    `HALO GLANCE                    ${index + 1}/${total}`,
    `${flag} ${message.from} · ${message.chat} · ${message.when}`,
    "",
    body,
  ].join("\n");
}

export function formatReplyPage(message: GlanceMessage, cursor: number): string {
  const lines = REPLIES.map((item, index) => `${index === cursor ? ">" : " "} ${item.text}`);
  return [
    `REPLY TO ${message.from.toUpperCase()}`,
    wrapText(message.text, 44)[0],
    "",
    ...lines,
    "",
    "Tap cycle  ·  Confirm is local  ·  Not sent to Telegram",
  ].join("\n");
}

export function formatConfirm(message: GlanceMessage, reply: string): string {
  return [
    "CONFIRMED LOCALLY",
    `To ${message.from}`,
    "",
    `"${reply}"`,
    "",
    "Not sent to Telegram.",
    "Tap to continue.",
  ].join("\n");
}

export function formatEmpty(): string {
  return "HALO GLANCE\n\nInbox is clear.\nDouble-tap to leave.";
}

export type Screen = "glance" | "reply" | "confirm" | "empty";

export interface GlanceState {
  inbox: GlanceMessage[];
  index: number;
  screen: Screen;
  replyCursor: number;
  lastReply: string;
}

export function createState(inbox = sortInbox(DEMO_INBOX)): GlanceState {
  return {
    inbox,
    index: 0,
    screen: inbox.length ? "glance" : "empty",
    replyCursor: 0,
    lastReply: "",
  };
}

export function current(state: GlanceState): GlanceMessage | undefined {
  return state.inbox[state.index];
}

export function screenText(state: GlanceState): string {
  if (state.screen === "empty" || !state.inbox.length) return formatEmpty();
  const message = current(state)!;
  if (state.screen === "reply") return formatReplyPage(message, state.replyCursor);
  if (state.screen === "confirm") return formatConfirm(message, state.lastReply);
  return formatGlance(message, state.index, state.inbox.length);
}

export function actionBar(state: GlanceState): [string, string, string] {
  if (state.screen === "reply") return ["Prev", "Next option", "Confirm"];
  if (state.screen === "confirm" || state.screen === "empty") return ["", "Back", ""];
  return ["Reply", "Next", "Later"];
}

export function reduce(state: GlanceState, action: "left" | "mid" | "right" | "next"): GlanceState {
  const next = { ...state, inbox: [...state.inbox] };
  if (next.screen === "empty") return next;

  if (next.screen === "confirm") {
    return advance({ ...next, screen: "glance" });
  }

  if (next.screen === "reply") {
    if (action === "left") {
      next.replyCursor = (next.replyCursor + REPLIES.length - 1) % REPLIES.length;
    } else if (action === "mid" || action === "next") {
      next.replyCursor = (next.replyCursor + 1) % REPLIES.length;
    } else {
      next.lastReply = REPLIES[next.replyCursor].text;
      next.screen = "confirm";
    }
    return next;
  }

  if (action === "left") {
    next.screen = "reply";
    next.replyCursor = 0;
    return next;
  }
  if (action === "right") {
    // Later: move the message to the end of the queue.
    if (next.inbox.length <= 1) return next;
    const item = next.inbox.splice(next.index, 1)[0];
    next.inbox.push(item);
    next.index = next.index % next.inbox.length;
    return next;
  }
  if (next.inbox.length) {
    next.index = (next.index + 1) % next.inbox.length;
  }
  return next;
}

function advance(state: GlanceState): GlanceState {
  if (state.inbox.length <= 1) {
    return { ...state, inbox: [], index: 0, screen: "empty" };
  }
  const inbox = state.inbox.filter((_, i) => i !== state.index);
  const index = Math.min(state.index, inbox.length - 1);
  return { ...state, inbox, index, screen: inbox.length ? "glance" : "empty" };
}
