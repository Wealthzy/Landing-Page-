"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Spinner from "./Spinner";
import { alertClass, inputClass, labelClass, primaryButtonClass } from "./fields";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);

    const data = new FormData(e.currentTarget);
    const username = String(data.get("username") ?? "").trim();
    const password = String(data.get("password") ?? "").trim();

    if (!username || !password) {
      setMessage("Please provide both your client identifier and secure password.");
      return;
    }

    // Simulated authentication — replace with a real auth call.
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMessage("Verification successful. Establishing private encrypted session to portfolio vault...");
      setTimeout(() => router.push("/dashboard"), 900);
    }, 1200);
  }

  return (
    <>
      <header className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-tight text-charcoal">
          Welcome Back
        </h1>
        <p className="text-sm text-muted mt-2 font-light">
          Sign in to continue to your wealth dashboard and global assets.
        </p>
      </header>

      {message && (
        <div className={alertClass} role="alert">
          {message}
        </div>
      )}

      <form className="space-y-5" noValidate onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label className={labelClass} htmlFor="username">
            Email or Client Identifier
          </label>
          <input
            autoComplete="username"
            className={inputClass}
            id="username"
            name="username"
            placeholder="e.g. client@wealthzy.com or WZ-8849"
            required
            type="text"
          />
        </div>

        <div className="space-y-1.5">
          <label className={labelClass} htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              autoComplete="current-password"
              className={`${inputClass} pr-11`}
              id="password"
              name="password"
              placeholder="Enter your security phrase or password"
              required
              type={showPassword ? "text" : "password"}
            />
            <button
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-muted hover:text-charcoal transition-colors"
              onClick={() => setShowPassword((v) => !v)}
              type="button"
            >
              {showPassword ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                  <path
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>
          <div className="flex justify-end pt-1">
            <Link
              className="text-xs font-medium text-accent hover:text-accent-hover transition duration-150"
              href="/forgot-password"
            >
              Forgot Security Credentials?
            </Link>
          </div>
        </div>

        <div className="pt-2">
          <button className={primaryButtonClass} disabled={loading} type="submit">
            <span>{loading ? "Verifying Authenticity..." : "Access Portfolio"}</span>
            {loading && <Spinner />}
          </button>
        </div>

        <div className="text-center pt-3 text-xs text-muted">
          Don&apos;t have an established portfolio?
          <Link className="font-medium text-accent hover:text-accent-hover ml-1 transition" href="/apply">
            Apply for Custody
          </Link>
        </div>
      </form>
    </>
  );
}
