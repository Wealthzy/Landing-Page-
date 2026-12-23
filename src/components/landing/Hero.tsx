"use client";

import { MotionConfig, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import BookButton from "./BookButton";
import { AllocationCard, AssetChip, CheckToast, DonutCard, GoalCard, MarketCard } from "./FinanceWidgets";
import HeroTitle from "./HeroTitle";

type FloatSpec = {
  node: React.ReactNode;
  pos: string; // absolute position classes
  depth: number; // px it falls while the hero scrolls away
  rotate: number; // resting tilt in degrees
  delay: number; // entrance delay
  bob: number; // idle float period in seconds
};

const floaters: FloatSpec[] = [
  { node: <AllocationCard />, pos: "left-[3%] top-[16%]", depth: 260, rotate: -5, delay: 0.35, bob: 6 },
  { node: <MarketCard />, pos: "right-[3%] top-[13%]", depth: 340, rotate: 4, delay: 0.45, bob: 7 },
  { node: <DonutCard />, pos: "left-[5%] bottom-[9%]", depth: 420, rotate: 3, delay: 0.6, bob: 6.5 },
  { node: <GoalCard />, pos: "right-[5%] bottom-[12%]", depth: 300, rotate: -4, delay: 0.7, bob: 5.5 },
  { node: <CheckToast />, pos: "right-[1.5%] top-[47%]", depth: 520, rotate: 2, delay: 0.85, bob: 5 },
  { node: <AssetChip label="Equity" color="#1e202d" />, pos: "left-[24%] top-[11%]", depth: 200, rotate: -8, delay: 0.5, bob: 4.5 },
  { node: <AssetChip label="Gold" color="#eabf9f" />, pos: "right-[26%] top-[9%]", depth: 240, rotate: 7, delay: 0.55, bob: 5 },
  { node: <AssetChip label="Debt" color="#b68972" />, pos: "left-[1.5%] top-[50%]", depth: 480, rotate: 6, delay: 0.8, bob: 4.8 },
  { node: <AssetChip label="Global" color="#8a5d47" />, pos: "left-[27%] bottom-[5%]", depth: 380, rotate: -6, delay: 0.9, bob: 5.2 },
  { node: <AssetChip label="REITs" color="#1e202d" />, pos: "right-[27%] bottom-[4%]", depth: 440, rotate: 8, delay: 0.95, bob: 4.6 },
];

function Floater({ spec, progress }: { spec: FloatSpec; progress: MotionValue<number> }) {
  // Scroll: each piece falls at its own speed and tilts a little more.
  const y = useTransform(progress, [0, 1], [0, spec.depth]);
  const rotate = useTransform(progress, [0, 1], [spec.rotate, spec.rotate * 2.5]);
  return (
    // Decorative motion runs even when the OS asks for reduced motion (requested by the client).
    <MotionConfig reducedMotion="never">
    <motion.div style={{ y, rotate }} className={`absolute z-0 ${spec.pos}`}>
      {/* Entrance: drops in from above and settles. */}
      <motion.div
        initial={{ opacity: 0, y: -160, rotate: spec.rotate * 4 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 55, damping: 12, delay: spec.delay }}
      >
        {/* Idle: bob plus a small wiggle so nothing ever sits perfectly still. */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: spec.bob, repeat: Infinity, ease: "easeInOut", delay: spec.delay + 1 }}
        >
          <motion.div
            animate={{ rotate: [0, 4, -3.5, 2.5, -1.5, 0], x: [0, 6, -5, 4, -2, 0] }}
            transition={{ duration: spec.bob * 0.55, repeat: Infinity, ease: "easeInOut", delay: spec.delay + 1.2 }}
          >
            {spec.node}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
    </MotionConfig>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-cream text-navy pt-32 pb-16 lg:pt-24 lg:pb-0 lg:min-h-[max(100svh,880px)] lg:flex lg:items-center"
    >
      {/* soft glow behind the headline */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(234,191,159,0.6),transparent)]" />

      {/* floating finance pieces (large screens) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
        {floaters.map((f, i) => (
          <Floater key={i} spec={f} progress={scrollYProgress} />
        ))}
      </div>

      <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white/60 px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] whitespace-nowrap text-terra-deep"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-terra" />
          Wealth management for ambitious Indians
        </motion.p>
        <HeroTitle
          lines={["Wealth that's planned,", "not sold."]}
          className="mt-7 text-5xl sm:text-6xl lg:text-[4.75rem] font-semibold leading-[1] tracking-[-0.03em]"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mx-auto mt-7 max-w-xl text-lg sm:text-xl text-navy/65">
            One clear plan. Checked every market day. Explained in plain words.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <BookButton arrow className="!px-8 !py-4 !text-base">
              Book a free 30-min call
            </BookButton>
            <span className="text-sm text-navy/50">One-to-one. No obligation. No pitch.</span>
          </div>
        </motion.div>

        {/* smaller screens: a compact cluster under the CTA */}
        <div aria-hidden="true" className="mt-14 flex flex-wrap justify-center gap-4 xl:hidden">
          <motion.div initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 60, damping: 12, delay: 0.7 }} className="-rotate-2">
            <MarketCard delay={1.1} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 60, damping: 12, delay: 0.85 }} className="rotate-2 hidden sm:block">
            <AllocationCard delay={1.2} />
          </motion.div>
        </div>
      </motion.div>

      <p className="absolute bottom-3 inset-x-0 z-10 text-center text-[11px] text-navy/40">Figures shown are illustrative.</p>
    </section>
  );
}
