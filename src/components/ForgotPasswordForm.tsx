"use client";

import Link from "next/link";
import { useState } from "react";
import Spinner from "./Spinner";
import { alertClass, inputClass, labelClass, primaryButtonClass } from "./fields";

export default function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    const identifier = String(new FormData(e.currentTarget).get("identifier") ?? "").trim();

    if (!identifier) {
      setMessage("Please provide the email or client identifier registered with your account.");
      return;
    }

    // Simulated request — replace with a real reset flow.
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMessage("If an account matches, your relationship manager will contact you through a verified channel.");
    }, 1200);
  }

  return (
    <>
      <header className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-tight text-charcoal">
          Recover Credentials
        </h1>
        <p className="text-sm text-muted mt-2 font-light">
          For your security, credential resets are verified by your dedicated relationship team.
        </p>
      </header>

      {message && (
        <div className={alertClass} role="alert">
          {message}
        </div>
      )}

      <form className="space-y-5" noValidate onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label className={labelClass} htmlFor="identifier">
            Email or Client Identifier
          </label>
          <input
            autoComplete="username"
            className={inputClass}
            id="identifier"
            name="identifier"
            placeholder="e.g. client@wealthzy.com or WZ-8849"
            type="text"
          />
        </div>
        <div className="pt-2">
          <button className={primaryButtonClass} disabled={loading} type="submit">
            <span>{loading ? "Submitting Request..." : "Request Reset"}</span>
            {loading && <Spinner />}
          </button>
        </div>
        <div className="text-center pt-3 text-xs text-muted">
          Remembered your credentials?
          <Link className="font-medium text-accent hover:text-accent-hover ml-1 transition" href="/login">
            Return to Sign In
          </Link>
        </div>
      </form>
    </>
  );
}
