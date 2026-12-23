"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

/** Words that fade in together. */
const CHUNK = 2;
/** How many neighbouring steps each fade overlaps, for a softer, continuous feel. */
const OVERLAP = 1.8;

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0, 1], { clamp: true });
  const y = useTransform(progress, range, [10, 0], { clamp: true });
  const filter = useTransform(opacity, (v) => `blur(${(1 - v) * 8}px)`);
  return (
    <motion.span style={{ opacity, y, filter }} className="inline-block will-change-[opacity,filter,transform]">
      {word}
    </motion.span>
  );
}

/**
 * Scroll-driven reveal: words fade in two at a time, tied directly to scroll
 * position so the motion is continuous rather than stepped.
 * Hidden words still take up space, so the text never reflows.
 */
export default function TypewriterText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const steps = Math.ceil(words.length / CHUNK);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  return (
    <p ref={ref} className={`relative ${className ?? ""}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const k = Math.floor(i / CHUNK);
          const start = (k / steps) * (1 - OVERLAP / steps) + (i % CHUNK) * (0.25 / steps);
          const end = Math.min(1, start + OVERLAP / steps);
          return (
            <span key={i}>
              <Word word={w} progress={scrollYProgress} range={[start, end]} />
              {i < words.length - 1 && " "}
            </span>
          );
        })}
      </span>
    </p>
  );
}
