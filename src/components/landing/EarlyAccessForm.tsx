"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Field = "name" | "email" | "phone";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field | "contact" | "form", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^(?:\+?91|0)?[6-9]\d{9}$/;
const NAME = /^[\p{L}][\p{L}\p{M}' .-]*$/u;

function validate(v: Values): Errors {
  const e: Errors = {};
  const name = v.name.trim();
  const email = v.email.trim();
  const phone = v.phone.replace(/[\s()-]/g, "");

  if (!name) e.name = "Please enter your name.";
  else if (name.length < 2) e.name = "Name should be at least 2 letters.";
  else if (!NAME.test(name)) e.name = "Use letters only (spaces, . ' - are fine).";

  if (email && !EMAIL.test(email)) e.email = "Enter a valid email, like you@email.com.";
  if (phone && !PHONE.test(phone)) e.phone = "Enter a 10-digit Indian mobile number.";
  if (!email && !phone) e.contact = "Add your email or phone number. One is required.";
  return e;
}

const base =
  "w-full rounded-2xl border bg-white px-5 py-3.5 text-base sm:text-sm text-navy placeholder:text-navy/40 transition-colors";
const ok = "border-navy/20";
const bad = "border-terra-deep bg-terra/5 focus:!shadow-[0_0_0_3px_rgba(138,93,71,0.25)]";

function Req() {
  return (
    <span className="text-terra-deep" aria-hidden="true">
      *
    </span>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden text-xs font-medium text-terra-deep"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export default function EarlyAccessForm() {
  const [values, setValues] = useState<Values>({ name: "", email: "", phone: "" });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [serverError, setServerError] = useState("");
  const [firstName, setFirstName] = useState("");

  const errors = validate(values);
  const show = (f: Field) => (submitted || touched[f] ? errors[f] : undefined);
  // The "email or phone" rule shows once the person has tried to submit, or has left both fields.
  const contactErr = submitted || (touched.email && touched.phone) ? errors.contact : undefined;
  const contactBad = Boolean(contactErr);

  function set(f: Field) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((v) => ({ ...v, [f]: e.target.value }));
      setServerError("");
    };
  }
  const blur = (f: Field) => () => setTouched((t) => ({ ...t, [f]: true }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      const first = errors.name ? "ea-name" : errors.email || errors.contact ? "ea-email" : "ea-phone";
      document.getElementById(first)?.focus();
      return;
    }
    const company = String(new FormData(e.currentTarget).get("company") ?? "");
    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("idle");
        setServerError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setFirstName(values.name.trim().split(/\s+/)[0] ?? "");
      setStatus("done");
    } catch {
      setStatus("idle");
      setServerError("Couldn't reach us. Check your connection and try again.");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "done" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-white border border-navy/10 p-8 text-center"
          role="status"
        >
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-terra-deep text-cream">
            <svg viewBox="0 0 16 16" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="mt-4 text-2xl font-semibold tracking-tight">You&apos;re on the list{firstName ? `, ${firstName}` : ""}.</p>
          <p className="mt-2 text-navy/60">We&apos;ll reach out the moment Wealthzy opens. No spam, ever.</p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          exit={{ opacity: 0, y: -8 }}
          noValidate
          aria-describedby="ea-required-note"
          className="rounded-3xl bg-white border border-navy/10 p-5 sm:p-8 grid gap-3"
        >
          <div className="grid gap-1.5">
            <label htmlFor="ea-name" className="text-sm font-semibold">
              Your name <Req />
            </label>
            <input
              id="ea-name"
              name="name"
              value={values.name}
              onChange={set("name")}
              onBlur={blur("name")}
              required
              aria-required="true"
              aria-invalid={Boolean(show("name"))}
              aria-describedby={show("name") ? "ea-name-err" : undefined}
              maxLength={100}
              autoComplete="name"
              placeholder="e.g. Ananya Sharma"
              className={`${base} ${show("name") ? bad : ok}`}
            />
            <FieldError id="ea-name-err" msg={show("name")} />
          </div>

          <fieldset className="grid gap-3">
            <legend className="sr-only">Email or phone, at least one is required</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="grid gap-1.5 content-start">
                <label htmlFor="ea-email" className="text-sm font-semibold">
                  Email <Req />
                </label>
                <input
                  id="ea-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={set("email")}
                  onBlur={blur("email")}
                  aria-invalid={Boolean(show("email")) || contactBad}
                  aria-describedby={show("email") ? "ea-email-err" : contactBad ? "ea-contact-err" : undefined}
                  maxLength={254}
                  autoComplete="email"
                  placeholder="you@email.com"
                  className={`${base} ${show("email") || contactBad ? bad : ok}`}
                />
                <FieldError id="ea-email-err" msg={show("email")} />
              </div>
              <div className="grid gap-1.5 content-start">
                <label htmlFor="ea-phone" className="text-sm font-semibold">
                  Phone <Req />
                </label>
                <input
                  id="ea-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  value={values.phone}
                  onChange={set("phone")}
                  onBlur={blur("phone")}
                  aria-invalid={Boolean(show("phone")) || contactBad}
                  aria-describedby={show("phone") ? "ea-phone-err" : contactBad ? "ea-contact-err" : undefined}
                  maxLength={16}
                  autoComplete="tel"
                  placeholder="98765 43210"
                  className={`${base} ${show("phone") || contactBad ? bad : ok}`}
                />
                <FieldError id="ea-phone-err" msg={show("phone")} />
              </div>
            </div>
            <FieldError id="ea-contact-err" msg={contactErr} />
          </fieldset>

          <p id="ea-required-note" className="text-xs text-navy/55">
            <span className="text-terra-deep">*</span> Name is required, plus your email <strong className="font-semibold">or</strong> phone. One is enough.
          </p>

          {/* Honeypot for bots: hidden from people and screen readers. */}
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-navy text-cream px-6 py-4 text-sm font-semibold hover:bg-navy/90 transition disabled:opacity-60"
          >
            {status === "loading" ? "Adding you…" : "Join the early access list"}
            {status !== "loading" && <span aria-hidden="true">→</span>}
          </button>

          {serverError && (
            <p role="alert" className="text-sm font-medium text-terra-deep">
              {serverError}
            </p>
          )}
          <p className="text-xs text-navy/50">
            We&apos;ll only contact you about the Wealthzy launch. You can ask us to remove your details anytime.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
