"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return <p className="text-navy font-medium">Thank you. Your first Letter is on its way.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl">
      <label htmlFor="nl-email" className="sr-only">
        Your email address
      </label>
      <input
        id="nl-email"
        name="email"
        type="email"
        required
        placeholder="Your email address"
        className="flex-1 rounded-full border border-navy/25 bg-white px-5 py-3.5 text-sm text-navy placeholder:text-navy/45"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-navy text-cream px-6 py-3.5 text-sm font-semibold hover:bg-navy/90 transition disabled:opacity-60"
      >
        {status === "loading" ? "Sending…" : "Send me the Letter"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm text-terra-deep sm:basis-full">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
