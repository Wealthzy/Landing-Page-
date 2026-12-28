"use client";

import { useActionState } from "react";
import { login } from "./actions";

const field =
  "w-full rounded-2xl border border-navy/20 bg-white px-5 py-3.5 text-base sm:text-sm text-navy placeholder:text-navy/40";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="mt-8 grid gap-4">
      <label className="grid gap-1.5">
        <span className="text-sm font-semibold">Username</span>
        <input name="username" required autoComplete="username" autoCapitalize="none" spellCheck={false} className={field} />
      </label>
      <label className="grid gap-1.5">
        <span className="text-sm font-semibold">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className={field} />
      </label>
      {state?.error && (
        <p role="alert" className="text-sm font-medium text-terra-deep">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-cream hover:bg-navy/90 transition disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
