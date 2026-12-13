"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

export type StackItem = { us: string; them: string; visual: React.ReactNode };

function Card({
  item,
  index,
  total,
  progress,
}: {
  item: StackItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Earlier cards shrink slightly as later ones slide over them.
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - index - 1) * 0.04]);
  const n = String(index + 1).padStart(2, "0");

  return (
    <div
      className={`sticky flex items-start ${index === total - 1 ? "" : "h-[78vh] md:h-[70vh]"}`}
      style={{ top: `calc(5.5rem + ${index * 1.25}rem)` }}
    >
      <motion.article
        style={{ scale }}
        className="w-full origin-top overflow-hidden rounded-[28px] bg-white text-navy border border-navy/10 shadow-[0_-10px_40px_-10px_rgba(30,32,45,0.18)]"
      >
        <div className="grid md:grid-cols-2">
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-navy/20 text-sm font-semibold">
                {n}
              </span>
              <span className="text-sm font-bold tracking-[0.2em]">WEALTHZY</span>
            </div>
            <h3 className="mt-6 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-balance">
              {item.us}
            </h3>
          </div>
          <div className="hidden md:grid place-items-center bg-sand/30 p-10">{item.visual}</div>
        </div>
        <div className="relative bg-cream border-t border-navy/10 text-navy px-7 sm:px-10 lg:px-12 py-7">
          <span className="absolute -top-5 left-7 sm:left-10 lg:left-12 grid h-10 w-10 place-items-center rounded-full bg-navy text-cream text-xs font-bold ring-4 ring-white">
            VS
          </span>
          <p className="mt-2 text-sm font-semibold text-terra-deep">The usual way</p>
          <p className="mt-1 text-lg sm:text-xl text-navy/60">{item.them}</p>
        </div>
      </motion.article>
    </div>
  );
}

export default function StackCards({ items }: { items: StackItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {items.map((item, i) => (
        <Card key={i} item={item} index={i} total={items.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
