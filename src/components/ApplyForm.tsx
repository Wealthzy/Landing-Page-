"use client";

import { useState } from "react";
import Spinner from "./Spinner";
import { alertClass, inputClass, labelClass, primaryButtonClass } from "./fields";

const required = ["name", "email", "assets"] as const;

export default function ApplyForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    const form = e.currentTarget;
    const data = new FormData(form);

    if (required.some((key) => !String(data.get(key) ?? "").trim())) {
      setMessage("Please complete your name, email and investable assets range.");
      return;
    }

    // Simulated submission — replace with a real endpoint.
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      form.reset();
      setMessage("Thank you. Your application has been received and a partner will be in touch shortly.");
    }, 1200);
  }

  return (
    <>
      {message && (
        <div className={alertClass} role="alert">
          {message}
        </div>
      )}
      <form className="space-y-5" noValidate onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className={labelClass} htmlFor="name">Full Name</label>
            <input className={inputClass} id="name" name="name" autoComplete="name" placeholder="Jane Hamilton" />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass} htmlFor="email">Email</label>
            <input className={inputClass} id="email" name="email" type="email" autoComplete="email" placeholder="jane@family.com" />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className={labelClass} htmlFor="country">Country of Residence</label>
            <input className={inputClass} id="country" name="country" autoComplete="country-name" placeholder="Switzerland" />
          </div>
          <div className="space-y-1.5">
            <label className={labelClass} htmlFor="assets">Investable Assets</label>
            <select className={inputClass} id="assets" name="assets" defaultValue="">
              <option value="" disabled>Select a range</option>
              <option>$10M – $25M</option>
              <option>$25M – $100M</option>
              <option>$100M – $500M</option>
              <option>$500M+</option>
            </select>
          </div>
        </div>
        <div className="space-y-1.5">
          <label className={labelClass} htmlFor="goals">Objectives</label>
          <textarea
            className={`${inputClass} min-h-28 resize-y`}
            id="goals"
            name="goals"
            placeholder="Succession planning, consolidating custody, philanthropy..."
          />
        </div>
        <div className="pt-2">
          <button className={primaryButtonClass} disabled={loading} type="submit">
            <span>{loading ? "Submitting Securely..." : "Submit Application"}</span>
            {loading && <Spinner />}
          </button>
        </div>
      </form>
    </>
  );
}
