/**
 * Partner desk chat. Answers come only from the published partner guide
 * (partnerData). It never invents numbers or promises; anything it cannot
 * answer is handed to a person by email with the conversation attached.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, X, Mail } from "lucide-react";
import { track } from "@vercel/analytics";
import { faqs, mailtoLink, PARTNER_SUBJECT, RESPONSE_TIME, verticals } from "@/lib/partnerData";

type Msg = { from: "bot" | "you"; text: string; link?: { href: string; label: string } };

type Intent = { keys: string[]; answer: string; link?: { href: string; label: string } };

const faq = (start: string) => faqs.find((f) => f.q.startsWith(start))!.a;

const intents: Intent[] = [
  { keys: ["commission", "cpa", "rev share", "revenue share", "payout", "rate", "hybrid"], answer: faq("What commission"), link: { href: "/partners/apply", label: "Start an application" } },
  { keys: ["pay for", "placement", "ranking", "rank", "#1", "number one", "sponsor", "paid"], answer: faq("Do you accept payment") },
  { keys: ["negative", "bad review", "criticize", "complain", "honest", "trade-off", "tradeoff"], answer: faq("Will you publish something negative") },
  { keys: ["traffic", "audience", "visitors", "readers", "subscribers", "numbers", "stats", "metrics", "media kit"], answer: faq("Where are your audience"), link: { href: "/partners/media-kit", label: "Open the media kit" } },
  { keys: ["category", "categories", "cover", "products", "grab bar", "bath", "alert", "monitor", "stair", "lighting", "tech", "sensor"], answer: faq("Which product categories"), link: { href: "/partners#verticals", label: "See categories" } },
  { keys: ["sample", "free product", "review unit", "test unit", "send a product"], answer: faq("Do you need a free product") },
  { keys: ["how long", "how fast", "response", "reply", "timeline", "hear back"], answer: faq("How fast do you respond") },
  { keys: ["network", "impact", "cj", "awin", "shareasale", "rakuten", "partnerstack", "compliance", "approve"], answer: "We work through major networks and in-house programs. Our publisher profile — promotional methods, traffic sources, and restrictions we follow — is on one page for your compliance review.", link: { href: "/partners/networks", label: "Publisher profile for networks" } },
  { keys: ["coupon", "ppc", "brand bid", "trademark", "incentiv", "cashback", "toolbar", "pop-up", "popup"], answer: "No. We do not run coupon or deal pages, bid on your brand terms in PPC, send incentivized or cashback traffic, or use pop-ups, countdown timers, or fake urgency." },
  { keys: ["disclos", "ftc"], answer: "Every affiliate link is disclosed near the link and on our dedicated disclosure page. Disclosure is FTC-compliant and written in plain English.", link: { href: "/affiliate-disclosure", label: "Read our disclosure" } },
  { keys: ["standard", "editorial", "how you review", "methodology", "source"], answer: "Five published standards: label the work honestly, use primary sources, show the trade-offs, no invented ratings, and correct the record with a date.", link: { href: "/how-we-review", label: "Read the standards" } },
  { keys: ["who", "about", "founder", "jeff", "location", "where", "florida", "company", "llc"], answer: "My Huckleberry Life LLC is a small family-run team in Fort Myers, Florida. We came out of restaurants and 20+ years of outside sales — sitting at kitchen tables with families. Jeff reads the partner inbox.", link: { href: "/about", label: "About us" } },
  { keys: ["apply", "join", "sign up", "get started", "partner with", "work with"], answer: `Great. The application takes about four minutes. We reply within ${RESPONSE_TIME}.`, link: { href: "/partners/apply", label: "Apply now" } },
  { keys: ["correct", "update", "outdated", "wrong", "error", "price change"], answer: "Send us the source and we will check it, fix it, and date the change. We prefer a useful correction to a tidy page with a stale fact." },
];

const starters = ["What commission models?", "Do you sell rankings?", "Audience numbers", "Categories you cover", "How do I apply?"];

function answer(input: string): Msg {
  const text = input.toLowerCase();
  for (const v of verticals) {
    if (text.includes(v.slug.replace(/-/g, " ")) || text.includes(v.name.toLowerCase())) {
      return { from: "bot", text: v.deck, link: { href: `/partners/${v.slug}`, label: v.name } };
    }
  }
  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.keys.reduce((n, k) => (text.includes(k) ? n + k.length : n), 0);
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  if (best) return { from: "bot", text: best.answer, link: best.link };
  return {
    from: "bot",
    text: "I don't want to guess on that one. Send it to Jeff and you'll get a real answer from a person.",
  };
}

export function PartnerChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [log, setLog] = useState<Msg[]>([
    { from: "bot", text: "Hi — this is the Huckleberry partner desk. Ask about commissions, standards, audience, or categories. Answers come from our published partner guide; a person handles anything else." },
  ]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [log, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    track("partner_chat_question");
    setLog((l) => [...l, { from: "you", text: q }, answer(q)]);
    setInput("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  const transcript = log.map((m) => `${m.from === "you" ? "Me" : "Partner desk"}: ${m.text}`).join("\n\n");

  return (
    <>
      <button
        type="button"
        className="p-chat-launcher"
        aria-expanded={open}
        aria-controls="partner-chat"
        onClick={() => {
          setOpen((o) => !o);
          if (!open) track("partner_chat_open");
        }}
      >
        {open ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
        <span>{open ? "Close" : "Partner desk"}</span>
      </button>

      {open && (
        <section id="partner-chat" className="p-chat" role="dialog" aria-label="Partner desk chat">
          <header>
            <div>
              <strong>Partner desk</strong>
              <span>Automated answers from our partner guide · A person replies by email</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <X aria-hidden="true" />
            </button>
          </header>
          <div className="p-chat-log" ref={listRef} aria-live="polite">
            {log.map((m, i) => (
              <div key={i} className={`p-msg p-msg-${m.from}`}>
                <p>{m.text}</p>
                {m.link && (
                  <a href={m.link.href} className="p-msg-link">
                    {m.link.label} →
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="p-chat-chips">
            {starters.map((s) => (
              <button key={s} type="button" onClick={() => ask(s)}>
                {s}
              </button>
            ))}
          </div>
          <form onSubmit={onSubmit} className="p-chat-form">
            <label htmlFor="partner-chat-input" className="sr-only">
              Your question
            </label>
            <input
              id="partner-chat-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question…"
              autoComplete="off"
              maxLength={300}
            />
            <button type="submit" aria-label="Send question">
              <Send aria-hidden="true" />
            </button>
          </form>
          <a
            className="p-chat-human"
            href={mailtoLink(PARTNER_SUBJECT, `Hi Jeff,\n\n[Your question]\n\n— Chat so far —\n${transcript}`)}
            onClick={() => track("partner_chat_email")}
          >
            <Mail aria-hidden="true" /> Talk to a person — email Jeff
          </a>
        </section>
      )}
    </>
  );
}
