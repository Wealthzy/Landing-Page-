"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkCredentials, createSession, destroySession } from "@/lib/admin-session";

export type LoginState = { error?: string } | undefined;

// Simple in-memory brute-force guard: 5 failed tries per IP per 15 minutes.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 5;
const fails = new Map<string, { count: number; first: number }>();

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const rec = fails.get(ip);
  if (rec && now - rec.first < WINDOW_MS && rec.count >= MAX_FAILS) {
    return { error: "Too many attempts. Try again in 15 minutes." };
  }

  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!username || !password) return { error: "Enter your username and password." };

  if (!checkCredentials(username, password)) {
    const next = rec && now - rec.first < WINDOW_MS ? { count: rec.count + 1, first: rec.first } : { count: 1, first: now };
    fails.set(ip, next);
    return { error: "Wrong username or password." };
  }

  fails.delete(ip);
  await createSession(username);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin");
}
