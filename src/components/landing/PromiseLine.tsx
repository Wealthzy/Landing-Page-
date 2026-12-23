"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Fraction of the scroll at which the line finishes drawing. */
const DRAW_END = 0.72;
/** Scroll range over which the ticked items gather together. */
const GATHER: [number, number] = [0.74, 0.9];

type Geo = { w: number; h: number; x0: number; x1: number; cy: number; r: number };

function geometry(w: number, h: number): Geo {
  const mobile = w < 768;
  return {
    w,
    h,
    x0: mobile ? 28 : Math.max(48, w * 0.14), // left vertical run, lines up with the checkboxes
    x1: mobile ? w - 28 : w * 0.84, // right vertical run, where the line enters
    cy: h * 0.3, // height of the horizontal crossover
    r: mobile ? 28 : 48, // corner radius
  };
}

function pathFor({ h, x0, x1, cy, r }: Geo) {
  return [
    `M ${x1} 0`,
    `V ${cy - r}`,
    `Q ${x1} ${cy} ${x1 - r} ${cy}`,
    `H ${x0 + r}`,
    `Q ${x0} ${cy} ${x0} ${cy + r}`,
    `V ${h}`,
  ].join(" ");
}

/** Spread-out y position of item i (centre of its checkbox). */
const spreadY = (h: number, i: number) => h * (0.46 + i * 0.15);
/** Gathered y position of item i. */
const gatherY = (h: number, w: number, i: number) => h * 0.46 + i * (w < 768 ? 48 : 64);

/** Scroll progress at which the drawn line reaches height y on the left run. */
function reachAt(g: Geo, y: number) {
  const arc = (Math.PI * g.r) / 2;
  const before = g.cy - g.r + arc + (g.x1 - g.x0 - 2 * g.r) + arc;
  const total = before + (g.h - g.cy - g.r);
  return ((before + (y - g.cy - g.r)) / total) * DRAW_END;
}

function Item({
  label,
  index,
  progress,
  w,
  h,
}: {
  label: React.ReactNode;
  index: number;
  progress: MotionValue<number>;
  w: MotionValue<number>;
  h: MotionValue<number>;
}) {
  const y = useTransform([progress, w, h], ([p, ww, hh]: number[]) => {
    const g = geometry(ww, hh);
    const t = Math.min(1, Math.max(0, (p - GATHER[0]) / (GATHER[1] - GATHER[0])));
    const eased = t * t * (3 - 2 * t);
    const a = spreadY(g.h, index);
    return a + (gatherY(g.h, g.w, index) - a) * eased;
  });
  const left = useTransform([w, h], ([ww, hh]: number[]) => geometry(ww, hh).x0);
  // 0 → 1 as the line arrives at this item.
  const on = useTransform([progress, w, h], ([p, ww, hh]: number[]) => {
    const g = geometry(ww, hh);
    const at = reachAt(g, spreadY(g.h, index));
    return Math.min(1, Math.max(0, (p - at + 0.015) / 0.015));
  });
  const textOpacity = useTransform(on, [0, 1], [0.35, 1]);
  const boxScale = useTransform(on, [0, 0.5, 1], [1, 1.25, 1]);

  return (
    <motion.div className="absolute flex items-center" style={{ top: y, left }}>
      <motion.span
        style={{ scale: boxScale }}
        className="relative -ml-3 -translate-y-1/2 grid h-6 w-6 place-items-center rounded-md border-2 border-terra bg-cream"
      >
        <motion.span style={{ opacity: on }} className="absolute inset-0 grid place-items-center rounded-[4px] bg-terra-deep">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-cream" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.span>
      </motion.span>
      <motion.span
        style={{ opacity: textOpacity }}
        className="ml-4 -translate-y-1/2 text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-navy whitespace-nowrap"
      >
        {label}
      </motion.span>
    </motion.div>
  );
}

const items: React.ReactNode[] = [
  "Fixed fee",
  "Zero commissions",
  <>
    <em className="font-serif italic font-medium text-terra-deep">Personal</em> plans
  </>,
];

/**
 * A thin line that draws itself on scroll, enters from the right, crosses over,
 * and ticks off each promise as it passes. The promises then gather together
 * and the line runs on into the stacked cards below.
 */
export default function PromiseLine() {
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [g, setG] = useState<Geo | null>(null);
  const w = useMotionValue(1280);
  const h = useMotionValue(800);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const pathLength = useTransform(scrollYProgress, [0, DRAW_END], [0, 1]);
  const headOpacity = useTransform(scrollYProgress, [0, 0.08], [0, 1]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const next = geometry(entry.contentRect.width, entry.contentRect.height);
      w.set(next.w);
      h.set(next.h);
      setG(next);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);

  return (
    <div ref={outer} className="relative h-[200vh] md:h-[260vh]">
      <div ref={stage} className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.p
          style={{ opacity: headOpacity }}
          className="absolute left-6 sm:left-[14%] top-[13%] max-w-md pr-16 text-sm font-semibold uppercase tracking-[0.2em] text-terra-deep"
        >
          Three promises, every client
        </motion.p>

        {g && (
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            <path d={pathFor(g)} fill="none" stroke="currentColor" strokeWidth="1.5" className="text-navy/10" />
            <motion.path
              d={pathFor(g)}
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              className="stroke-terra"
              style={{ pathLength }}
            />
          </svg>
        )}

        <ul aria-label="Our promises" className="contents">
          {items.map((label, i) => (
            <li key={i} className="contents">
              <Item label={label} index={i} progress={scrollYProgress} w={w} h={h} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
