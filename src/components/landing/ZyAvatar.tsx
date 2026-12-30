"use client";

import { motion, type TargetAndTransition, type Transition } from "motion/react";
import Image from "next/image";

export type ZyMood = "idle" | "hover" | "thinking" | "happy";

// Zy, the Wealthzy peacock with the magnifying glass (cut-out, transparent background).
const SRC = "/mascot/zy.webp";

const moves: Record<ZyMood, { animate: TargetAndTransition; transition: Transition }> = {
  idle: { animate: { rotate: 0, scale: 1, y: 0 }, transition: { duration: 0.3 } },
  hover: { animate: { rotate: -4, scale: 1.06, y: 0 }, transition: { type: "spring", stiffness: 260, damping: 14 } },
  thinking: {
    animate: { rotate: [0, -6, 6, 0], scale: 1, y: 0 },
    transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
  },
  happy: { animate: { rotate: 0, scale: 1, y: [0, -6, 0] }, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ZyAvatar({
  mood = "idle",
  size = 56,
  priority = false,
  className,
}: {
  mood?: ZyMood;
  size?: number;
  priority?: boolean;
  /** Overrides the pixel size, e.g. for responsive sizes. */
  className?: string;
}) {
  const m = moves[mood];
  return (
    <motion.span
      className={`relative block shrink-0 ${className ?? ""}`}
      style={className ? undefined : { width: size, height: size }}
      animate={m.animate}
      transition={m.transition}
    >
      <Image src={SRC} alt="" fill sizes={`${size}px`} priority={priority} className="object-contain" />
    </motion.span>
  );
}
