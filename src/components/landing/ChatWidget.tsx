"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useBooking } from "./BookingProvider";
import { answer, intro, type Reply } from "./chatbot";
import SlothFace, { type SlothMood } from "./SlothFace";

type Msg = { id: number; from: "bot" | "user"; reply: Reply };

let nextId = 1;

export default function ChatWidget() {
  const { openBooking } = useBooking();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [typing, setTyping] = useState(false);
  const [happy, setHappy] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>(() => intro.map((reply, i) => ({ id: -1 - i, from: "bot", reply })));
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  // A one-time "got a question?" nudge a few seconds after the page loads.
  useEffect(() => {
    const show = window.setTimeout(() => setTeaser(true), 5000);
    const hide = window.setTimeout(() => setTeaser(false), 11000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function ask(q: string) {
    const text = q.trim();
    if (!text || typing) return;
    if (/^book a call$/i.test(text)) {
      openBooking();
      return;
    }
    setMsgs((m) => [...m, { id: nextId++, from: "user", reply: { text } }]);
    setInput("");
    setTyping(true);
    const reply = answer(text);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        setMsgs((m) => [...m, { id: nextId++, from: "bot", reply }]);
        setHappy(true);
        timers.current.push(window.setTimeout(() => setHappy(false), 1400));
      }, 700 + Math.min(text.length * 15, 600)),
    );
  }

  const mood: SlothMood = typing ? "thinking" : happy ? "happy" : hover || open ? "hover" : "idle";
  const lastBot = [...msgs].reverse().find((m) => m.from === "bot");

  return (
    <div className="fixed bottom-4 right-3 sm:bottom-5 sm:right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            role="dialog"
            aria-label="Chat with Zy, the Wealthzy FAQ sloth"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            style={{ originX: 1, originY: 1 }}
            className="fixed inset-x-3 top-[4.75rem] bottom-3 sm:static sm:mb-4 flex sm:h-[min(560px,calc(100svh-7.5rem))] sm:w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-navy/10 bg-cream text-navy shadow-[0_30px_80px_-20px_rgba(30,32,45,0.45)]"
          >
            {/* header */}
            <div className="flex items-center gap-3 bg-navy px-4 py-3 text-cream">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-cream/10">
                <SlothFace mood={mood} size={40} />
              </span>
              <div className="flex-1">
                <p className="font-semibold leading-tight">Zy</p>
                <p className="text-xs text-cream/60">{typing ? "thinking, slowly…" : "Wealthzy FAQ sloth"}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="grid h-8 w-8 place-items-center rounded-full text-xl leading-none hover:bg-cream/10"
              >
                ×
              </button>
            </div>

            {/* messages */}
            <div ref={listRef} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={m.from === "user" ? "flex justify-end" : "flex items-end gap-2"}
                >
                  {m.from === "bot" && (
                    <span className="shrink-0">
                      <SlothFace size={30} mood="hover" leaf={false} />
                    </span>
                  )}
                  <div className="max-w-[82%]">
                    <p
                      className={
                        m.from === "user"
                          ? "rounded-2xl rounded-br-sm bg-navy px-4 py-2.5 text-sm text-cream"
                          : "rounded-2xl rounded-bl-sm border border-navy/10 bg-white px-4 py-2.5 text-sm leading-relaxed"
                      }
                    >
                      {m.reply.text}
                    </p>
                    {m.from === "bot" && m.reply.cta && (
                      <button
                        type="button"
                        onClick={openBooking}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-cream hover:bg-navy/90"
                      >
                        Book a free 30-min call →
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex items-end gap-2">
                  <span className="shrink-0">
                    <SlothFace size={30} mood="thinking" leaf={false} />
                  </span>
                  <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-navy/10 bg-white px-4 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-navy/50"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* suggestions */}
            {!typing && lastBot?.reply.chips && (
              <div className="flex gap-2 overflow-x-auto px-4 pb-2" data-lenis-prevent>
                {lastBot.reply.chips.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => ask(c)}
                    className="shrink-0 rounded-full border border-navy/20 bg-white px-3 py-1.5 text-xs font-medium hover:border-terra hover:bg-sand/30"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            {/* input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-center gap-2 border-t border-navy/10 bg-white px-3 py-3"
            >
              <label htmlFor="zy-input" className="sr-only">
                Ask Zy a question
              </label>
              <input
                id="zy-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about fees, safety, the call…"
                maxLength={200}
                autoComplete="off"
                className="flex-1 rounded-full bg-cream px-4 py-2.5 text-sm placeholder:text-navy/40"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={!input.trim() || typing}
                className="grid h-10 w-10 place-items-center rounded-full bg-navy text-cream transition disabled:opacity-40"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
            <p className="bg-white px-4 pb-2 text-center text-[10px] text-navy/45">
              Zy answers questions about Wealthzy. Not investment advice.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        <AnimatePresence>
          {(teaser || hover) && !open && (
            <motion.button
              type="button"
              onClick={() => setOpen(true)}
              initial={{ opacity: 0, x: 12, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.9 }}
              className="hidden sm:block rounded-2xl rounded-br-sm border border-navy/10 bg-white px-4 py-2.5 text-sm font-medium shadow-lg"
            >
              got a question? ask zy 🦥
            </motion.button>
          )}
        </AnimatePresence>

        {/* the floating face */}
        <motion.button
          type="button"
          aria-label={open ? "Close chat with Zy" : "Chat with Zy, the Wealthzy FAQ sloth"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0, y: open ? 0 : [0, -5, 0] }}
          transition={{
            scale: { type: "spring", stiffness: 200, damping: 14, delay: 1.2 },
            rotate: { type: "spring", stiffness: 200, damping: 14, delay: 1.2 },
            y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className={`${open ? "hidden sm:block" : ""} rounded-full drop-shadow-[0_12px_18px_rgba(30,32,45,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terra-deep`}
        >
          <span className="block h-[60px] w-[60px] sm:h-[76px] sm:w-[76px] [&>svg]:h-full [&>svg]:w-full">
            <SlothFace mood={mood} size={76} leaf={false} />
          </span>
        </motion.button>
      </div>
    </div>
  );
}
