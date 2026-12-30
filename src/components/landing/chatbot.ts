// Scripted FAQ brain for Zy. No AI service: every reply is written here, so the
// bot can't invent facts or drift into investment advice.
//
// TODO before launch: replace the answers marked "TODO" with your real fee
// model, minimum and exit terms (they are placeholders in the copy doc too).

export type Reply = {
  text: string;
  cta?: boolean; // show the "Book a free call" button under the reply
  chips?: string[]; // follow-up suggestions
};

type Intent = { id: string; keywords: string[]; reply: Reply };

export const starterChips = [
  "Is the first review free?",
  "How do you get paid?",
  "Do I have to move my investments?",
  "Is my data safe?",
];

// Opening messages: who Zy is, then why a peacock.
export const intro: Reply[] = [
  { text: "hey, i'm zy 🦚 wealthzy's peacock. ask me how wealthzy works." },
  {
    text: "why a peacock? it's india's national bird, and it carries a hundred eyes on its feathers. that's our job: eyes on your portfolio every market day, so nothing slips past. and a peacock never rushes. it shows its colours when the moment is right. that's how we plan: patiently, and out in the open.",
  },
  { text: "ask me anything about wealthzy.", chips: starterChips },
];

// Checked first: anything that sounds like a request for a recommendation.
const adviceGuard: Intent = {
  id: "advice",
  keywords: [
    "should i buy", "should i sell", "should i invest", "which stock", "which fund", "which mutual fund",
    "best fund", "best stock", "best sip", "recommend", "suggest a", "tips", "tip", "buy or sell",
    "multibagger", "guaranteed", "guarantee", "returns will", "how much return", "target price",
  ],
  reply: {
    text: "i can't tell you what to buy or sell, i'm just the faq peacock. but our team can look at your actual portfolio with you on a free 30-min call.",
    cta: true,
  },
};

const intents: Intent[] = [
  {
    id: "greet",
    keywords: ["hi", "hello", "hey", "yo", "sup", "hola", "namaste", "good morning", "good evening"],
    reply: { text: "hey hey. what's on your mind?", chips: starterChips },
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank you", "thx", "ty", "cool", "great", "awesome", "nice"],
    reply: { text: "anytime. we'll keep an eye on things 🦚", chips: ["Book a call"] },
  },
  {
    id: "zy",
    keywords: ["who are you", "your name", "are you a bot", "are you human", "why peacock", "peacock", "mascot", "zy"],
    reply: {
      text: "i'm zy, wealthzy's peacock. a peacock keeps a hundred eyes open, and we keep an eye on your portfolio every market day. i answer questions about wealthzy. i'm not a human or an adviser.",
      chips: starterChips,
    },
  },
  {
    id: "free",
    keywords: ["free", "first review", "first call", "charge for the call", "cost of the call", "no cost", "trial"],
    reply: {
      text: "yep, the first portfolio review is free. it's a one-to-one call on what you hold today. no fee, no obligation to sign up.",
      cta: true,
    },
  },
  {
    id: "fees",
    // TODO: replace with your real fee model in one or two plain sentences.
    keywords: ["fee", "fees", "how do you get paid", "get paid", "commission", "pricing", "price", "charges", "how much do you charge", "cost"],
    reply: {
      text: "we'll walk you through our fees on your free call, plainly and upfront, before you decide anything.",
      cta: true,
    },
  },
  {
    id: "move",
    keywords: ["move", "transfer", "shift", "switch", "my investments", "existing portfolio", "where it sits"],
    reply: {
      text: "not to get started. we can review your portfolio wherever it sits today.",
      chips: ["What happens on the call?", "Book a call"],
    },
  },
  {
    id: "minimum",
    // TODO: add your minimum investment, or say there isn't one.
    keywords: ["minimum", "min ", "how much to start", "start with", "small amount", "how much money", "lakh", "crore"],
    reply: { text: "it depends on the plan. ask us on the free call and we'll tell you straight.", cta: true },
  },
  {
    id: "data",
    keywords: ["data", "safe", "secure", "security", "privacy", "private", "encrypt", "hack", "share my"],
    reply: {
      text: "your information is encrypted and used only to build and look after your plan. we never sell your data.",
      chips: ["Are you SEBI registered?", "Book a call"],
    },
  },
  {
    id: "stop",
    // TODO: add notice period / exit terms in plain words.
    keywords: ["stop", "exit", "cancel", "leave", "quit", "end the plan", "lock in", "lock-in"],
    reply: { text: "you can talk to us about exit terms anytime. we'll explain them in plain words on the call, before you sign up.", cta: true },
  },
  {
    id: "sebi",
    keywords: ["sebi", "registered", "registration", "regulated", "licence", "license", "legit", "legal", "scam", "trust"],
    reply: {
      text: "our registration details are listed in the footer of this page. happy to walk you through them on a call too.",
      chips: ["Is my data safe?", "Book a call"],
    },
  },
  {
    id: "what",
    keywords: ["what is wealthzy", "what do you do", "about wealthzy", "what is this", "explain wealthzy", "wealth management"],
    reply: {
      text: "wealthzy builds one clear plan around your goals, checks your portfolio every market day, and tells you what changed in plain words. no jargon, no sales calls.",
      chips: ["How does it work?", "Who is it for?"],
    },
  },
  {
    id: "how",
    keywords: ["how does it work", "how it works", "process", "steps", "get started", "start", "onboard"],
    reply: {
      text: "three steps: 1) talk to us on a free call. 2) get your plan, with hidden risks and overlaps spotted. 3) we watch your portfolio every market day, you live your life.",
      cta: true,
    },
  },
  {
    id: "who",
    keywords: ["who is it for", "for me", "founder", "doctor", "cxo", "esop", "business family", "salaried", "student", "young"],
    reply: {
      text: "people who are too busy building to watch markets all day: founders, cxos with esops, doctors, and business families. if that's you, a free review is a good first step.",
      cta: true,
    },
  },
  {
    id: "call",
    keywords: ["what happens on the call", "on the call", "prepare", "bring", "how long", "30 min", "duration", "google meet"],
    reply: {
      text: "it's 30 minutes on google meet. share what you hold and what you're working towards. we listen first, then show you how your portfolio is really doing.",
      cta: true,
    },
  },
  {
    id: "daily",
    keywords: ["daily", "every day", "monitor", "track", "how often", "check"],
    reply: { text: "we check your portfolio every market day, not once a quarter. if your plan drifts, we flag it the same day.", chips: ["How will you update me?"] },
  },
  {
    id: "updates",
    keywords: ["update", "updates", "report", "notify", "notification", "message", "whatsapp", "email me"],
    reply: {
      text: "short, plain-words updates whenever something changes. no forty-page pdfs. think: “markets fell today. you're still on target. nothing changes in your plan.”",
      chips: ["Book a call"],
    },
  },
  {
    id: "book",
    keywords: ["book", "call", "talk", "meet", "schedule", "appointment", "contact", "speak", "human", "person"],
    reply: { text: "love that. pick a time that suits you, it takes 30 minutes.", cta: true },
  },
];

const fallback: Reply = {
  text: "hmm, not sure about that one. our team can answer it properly on a free call, or try one of these:",
  cta: true,
  chips: starterChips,
};

function normalise(s: string) {
  return ` ${s.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim()} `;
}

function score(text: string, intent: Intent) {
  let best = 0;
  for (const k of intent.keywords) {
    const key = normalise(k);
    // whole-word match; longer phrases count for more
    if (text.includes(key)) best = Math.max(best, key.trim().split(" ").length + key.length / 100);
  }
  return best;
}

export function answer(input: string): Reply {
  const text = normalise(input);
  if (score(text, adviceGuard) > 0) return adviceGuard.reply;
  let top: { s: number; reply: Reply } = { s: 0, reply: fallback };
  for (const intent of intents) {
    const s = score(text, intent);
    if (s > top.s) top = { s, reply: intent.reply };
  }
  return top.reply;
}
