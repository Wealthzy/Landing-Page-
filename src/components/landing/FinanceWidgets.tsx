"use client";

import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Small illustrative finance UI pieces used in the hero and the toolkit section.
// All numbers are illustrative, not client data.

const ease = [0.22, 1, 0.36, 1] as const;
export const floatCard =
  "rounded-2xl bg-white/90 backdrop-blur-md border border-navy/10 shadow-[0_24px_60px_-24px_rgba(30,32,45,0.4)]";

export const allocation = [
  { k: "Equity", v: 55, c: "#1e202d" },
  { k: "Debt", v: 25, c: "#b68972" },
  { k: "Gold", v: 10, c: "#eabf9f" },
  { k: "Global", v: 10, c: "#8a5d47" },
];

// Where each slice starts around the donut (0–1).
const allocationStarts = allocation.map((_, i) => allocation.slice(0, i).reduce((t, a) => t + a.v / 100, 0));

/* ------------------------------ hero floaters ------------------------------ */

export function AllocationCard({ delay = 0.9 }: { delay?: number }) {
  return (
    <div className={`${floatCard} w-64 p-4`}>
      <p className="text-xs font-semibold text-navy/55">Asset allocation</p>
      <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-navy/5">
        {allocation.map((a, i) => (
          <motion.div
            key={a.k}
            initial={{ width: 0 }}
            animate={{ width: `${a.v}%` }}
            transition={{ delay: delay + i * 0.12, duration: 0.9, ease }}
            style={{ background: a.c }}
          />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
        {allocation.map((a) => (
          <li key={a.k} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: a.c }} />
            <span className="text-navy/65">{a.k}</span>
            <span className="ml-auto font-semibold">{a.v}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const marketPath = "M0 54 C18 50 28 34 46 38 S76 58 96 46 S132 18 152 26 S190 12 220 6";

export function MarketCard({ delay = 1 }: { delay?: number }) {
  return (
    <div className={`${floatCard} w-72 p-4`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-navy/55">Your portfolio</p>
          <p className="mt-0.5 text-xl font-semibold tracking-tight">₹2.40 Cr</p>
        </div>
        <span className="rounded-full bg-navy px-2.5 py-1 text-xs font-semibold text-sand">▲ 1.2% today</span>
      </div>
      <svg viewBox="0 0 220 64" className="mt-3 h-16 w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="mkt-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#b68972" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#b68972" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`${marketPath} L220 64 L0 64 Z`}
          fill="url(#mkt-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 1, duration: 0.8 }}
        />
        <motion.path
          d={marketPath}
          fill="none"
          stroke="#1e202d"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay, duration: 1.6, ease: "easeInOut" }}
        />
        <motion.circle
          cx="220"
          cy="6"
          r="4"
          fill="#b68972"
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.6, 1] }}
          transition={{ delay: delay + 1.6, duration: 1.8, repeat: Infinity }}
        />
      </svg>
      <div className="mt-1 flex justify-between text-[10px] font-medium text-navy/40">
        <span>Jan</span>
        <span>Apr</span>
        <span>Jul</span>
        <span>Oct</span>
      </div>
    </div>
  );
}

export function DonutCard({ delay = 1.1, size = 112 }: { delay?: number; size?: number }) {
  return (
    <div className={`${floatCard} flex w-60 items-center gap-4 p-4`}>
      <svg width={size} height={size} viewBox="0 0 100 100" className="shrink-0" aria-hidden="true">
        <circle cx="50" cy="50" r="38" fill="none" stroke="#1e202d" strokeOpacity="0.06" strokeWidth="14" />
        {allocation.map((a, i) => {
          const from = allocationStarts[i];
          return (
            <motion.circle
              key={a.k}
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke={a.c}
              strokeWidth="14"
              transform={`rotate(${from * 360 - 90} 50 50)`}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: a.v / 100 - 0.008 }}
              transition={{ delay: delay + i * 0.18, duration: 0.7, ease }}
            />
          );
        })}
        <text x="50" y="48" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1e202d">4</text>
        <text x="50" y="62" textAnchor="middle" fontSize="8" fill="#1e202d" opacity="0.55">asset classes</text>
      </svg>
      <div>
        <p className="text-xs font-semibold text-navy/55">Your mix</p>
        <p className="mt-1 text-sm font-semibold leading-snug">Spread across what fits your goal</p>
      </div>
    </div>
  );
}

export function GoalCard({ delay = 1.2 }: { delay?: number }) {
  return (
    <div className={`${floatCard} w-64 p-4`}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-navy/55">Goal · Home in 2030</p>
        <span className="rounded-full bg-sand/50 px-2 py-0.5 text-[10px] font-bold text-terra-deep">ON TRACK</span>
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight">64%</p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-navy/10">
        <motion.div
          className="h-full rounded-full bg-terra"
          initial={{ width: 0 }}
          animate={{ width: "64%" }}
          transition={{ delay, duration: 1.2, ease }}
        />
      </div>
    </div>
  );
}

export function CheckToast() {
  return (
    <div className={`${floatCard} flex items-center gap-3 py-3 pl-3 pr-5`}>
      <span className="grid h-9 w-9 place-items-center rounded-full bg-navy text-sand">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <div>
        <p className="text-sm font-semibold">Portfolio checked</p>
        <p className="text-xs text-navy/55">Today, 9:30 AM</p>
      </div>
    </div>
  );
}

export function AssetChip({ label, color }: { label: string; color: string }) {
  return (
    <span className={`${floatCard} inline-flex items-center gap-2.5 !rounded-full px-6 py-3 text-base lg:text-lg font-semibold`}>
      <span className="h-3.5 w-3.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

/* ------------------------------ toolkit widgets ------------------------------ */

function useCount(to: number, active: boolean, duration = 1.4) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    const c = animate(0, to, { duration, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [to, active, duration]);
  return v;
}

const widget = "h-full rounded-3xl bg-white border border-navy/10 p-6 flex flex-col";

export function RiskWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <div ref={ref} className={widget}>
      <p className="text-sm font-semibold">Risk profile</p>
      <p className="text-xs text-navy/55">How much ups and downs you can live with</p>
      <svg viewBox="0 0 200 112" className="mt-5 w-full" aria-hidden="true">
        <path d="M20 100 A80 80 0 0 1 73 25" fill="none" stroke="#eabf9f" strokeWidth="16" />
        <path d="M78 23 A80 80 0 0 1 122 23" fill="none" stroke="#b68972" strokeWidth="16" />
        <path d="M127 25 A80 80 0 0 1 180 100" fill="none" stroke="#1e202d" strokeWidth="16" />
        <motion.g
          style={{ originX: "100px", originY: "100px" }}
          initial={{ rotate: -80 }}
          animate={inView ? { rotate: 8 } : {}}
          transition={{ type: "spring", stiffness: 40, damping: 9, delay: 0.2 }}
        >
          <line x1="100" y1="100" x2="100" y2="34" stroke="#1e202d" strokeWidth="4" strokeLinecap="round" />
        </motion.g>
        <circle cx="100" cy="100" r="8" fill="#1e202d" />
      </svg>
      <div className="mt-auto flex justify-between pt-3 text-xs font-medium text-navy/45">
        <span>Steady</span>
        <span className="font-semibold text-navy">Balanced</span>
        <span>Growth</span>
      </div>
    </div>
  );
}

export function GoalWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const pct = useCount(72, inView);
  return (
    <div ref={ref} className={widget}>
      <p className="text-sm font-semibold">Goal planning</p>
      <p className="text-xs text-navy/55">Every goal gets its own track</p>
      <div className="mt-6 space-y-4">
        {[
          ["Children's education", 72, "#1e202d"],
          ["Retirement", 41, "#b68972"],
          ["Home", 88, "#eabf9f"],
        ].map(([name, v, c], i) => (
          <div key={name as string}>
            <div className="flex justify-between text-xs">
              <span className="text-navy/70">{name}</span>
              <span className="font-semibold">{i === 0 ? pct : v}%</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy/10">
              <motion.div
                className="h-full rounded-full"
                style={{ background: c as string }}
                initial={{ width: 0 }}
                animate={inView ? { width: `${v}%` } : {}}
                transition={{ duration: 1.3, delay: 0.15 + i * 0.15, ease }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RebalanceWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <div ref={ref} className={widget}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold">Rebalancing</p>
          <p className="text-xs text-navy/55">Drift spotted the same day</p>
        </div>
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.2, type: "spring" }}
          className="shrink-0 rounded-full bg-terra px-2.5 py-1 text-[10px] font-bold text-white"
        >
          FLAGGED
        </motion.span>
      </div>
      <div className="mt-6 flex h-28 items-end justify-center gap-6">
        {[
          ["Target", 55, "#1e202d33"],
          ["Today", 61, "#1e202d"],
        ].map(([l, v, c], i) => (
          <div key={l as string} className="flex h-full flex-col items-center justify-end gap-2">
            <motion.div
              className="w-12 rounded-t-xl"
              style={{ background: c as string }}
              initial={{ height: 0 }}
              animate={inView ? { height: `${(v as number) * 1.4}%` } : {}}
              transition={{ duration: 1, delay: 0.2 + i * 0.25, ease }}
            />
            <span className="text-xs text-navy/55">{l}</span>
          </div>
        ))}
      </div>
      <p className="mt-auto pt-4 text-xs text-navy/60">
        Equity <span className="font-semibold text-navy">55% → 61%</span>. Back in range, explained in plain words.
      </p>
    </div>
  );
}

export function OverlapWidget() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const pct = useCount(38, inView);
  return (
    <div ref={ref} className={widget}>
      <p className="text-sm font-semibold">Fund overlap check</p>
      <p className="text-xs text-navy/55">Twelve funds, or the same stocks twelve times?</p>
      <div className="relative mx-auto mt-5 h-28 w-48">
        <motion.span
          className="absolute left-0 top-0 h-28 w-28 rounded-full bg-sand/70 mix-blend-multiply"
          initial={{ x: -24 }}
          animate={inView ? { x: 0 } : {}}
          transition={{ duration: 1, ease }}
        />
        <motion.span
          className="absolute right-0 top-0 h-28 w-28 rounded-full bg-terra/60 mix-blend-multiply"
          initial={{ x: 24 }}
          animate={inView ? { x: 0 } : {}}
          transition={{ duration: 1, ease }}
        />
        <span className="absolute inset-0 grid place-items-center text-lg font-bold">{pct}%</span>
      </div>
      <p className="mt-auto pt-4 text-xs text-navy/60">
        Overlap between two of your largest funds, found on the first call.
      </p>
    </div>
  );
}
