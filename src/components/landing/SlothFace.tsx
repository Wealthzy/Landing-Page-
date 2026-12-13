"use client";

import { motion } from "motion/react";

export type SlothMood = "idle" | "hover" | "thinking" | "happy";

const C = {
  furOuter: "#b68972",
  fur: "#eabf9f",
  mask: "#faf3e0",
  patch: "#8a5d47",
  ink: "#1e202d",
};

// Zy, the Wealthzy sloth. Face only, drawn in SVG so every part can move.
export default function SlothFace({
  mood = "idle",
  size = 56,
  leaf = true,
}: {
  mood?: SlothMood;
  size?: number;
  leaf?: boolean;
}) {
  const happy = mood === "happy";
  const thinking = mood === "thinking";
  const awake = mood === "hover" || happy;

  return (
    <svg width={size} height={size} viewBox={leaf ? "0 0 100 100" : "6 12 88 88"} aria-hidden="true">
      {/* leaf sprout on the head: slow growth */}
      {leaf && (
      <motion.g
        style={{ originX: "50px", originY: "24px" }}
        animate={{ rotate: mood === "hover" ? [0, -14, 10, 0] : [0, -6, 0] }}
        transition={{ duration: mood === "hover" ? 0.9 : 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M50 24 Q50 16 52 11" stroke={C.patch} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M52 12 Q62 4 68 10 Q60 17 52 12 Z" fill={C.fur} stroke={C.patch} strokeWidth="1.5" />
      </motion.g>
      )}

      {/* head */}
      <ellipse cx="50" cy="56" rx="39" ry="35" fill={C.furOuter} />
      {/* fur tufts */}
      <path d="M36 23 Q40 17 44 23 M46 21 Q50 14 54 21 M56 23 Q60 17 64 23" stroke={C.furOuter} strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse cx="50" cy="58" rx="32" ry="27" fill={C.fur} />
      {/* face mask */}
      <ellipse cx="50" cy="62" rx="24" ry="19" fill={C.mask} />

      {/* signature sloth eye patches, slanting down and out */}
      <ellipse cx="34" cy="56" rx="11" ry="7" transform="rotate(24 34 56)" fill={C.patch} />
      <ellipse cx="66" cy="56" rx="11" ry="7" transform="rotate(-24 66 56)" fill={C.patch} />

      {/* eyes */}
      {happy ? (
        <g stroke={C.mask} strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M31 55 Q35 50 39 55" />
          <path d="M61 55 Q65 50 69 55" />
        </g>
      ) : (
        <motion.g
          animate={{ x: thinking ? 1.5 : 0, y: thinking ? -2.5 : 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
        >
          <motion.g
            style={{ originY: "54px" }}
            animate={{ scaleY: [1, 1, 0.1, 1] }}
            transition={{ duration: 4.2, times: [0, 0.9, 0.95, 1], repeat: Infinity }}
          >
            <circle cx="35" cy="54" r={awake ? 4 : 3.4} fill={C.ink} />
            <circle cx="65" cy="54" r={awake ? 4 : 3.4} fill={C.ink} />
            <circle cx="36.3" cy="52.6" r="1.2" fill="#fff" />
            <circle cx="66.3" cy="52.6" r="1.2" fill="#fff" />
          </motion.g>
          {/* sleepy lids when idle */}
          {mood === "idle" && (
            <g fill={C.patch}>
              <path d="M29.5 51.5 Q35 47 40.5 51.5 L40.5 50 L29.5 50 Z" />
              <path d="M59.5 51.5 Q65 47 70.5 51.5 L70.5 50 L59.5 50 Z" />
            </g>
          )}
        </motion.g>
      )}

      {/* blush */}
      <motion.g animate={{ opacity: awake ? 0.55 : 0 }} transition={{ duration: 0.3 }}>
        <ellipse cx="30" cy="68" rx="5" ry="3" fill={C.furOuter} />
        <ellipse cx="70" cy="68" rx="5" ry="3" fill={C.furOuter} />
      </motion.g>

      {/* nose */}
      <ellipse cx="50" cy="64" rx="5.5" ry="3.8" fill={C.ink} />
      <ellipse cx="48.5" cy="63" rx="1.6" ry="0.9" fill="#fff" opacity="0.5" />

      {/* mouth */}
      {thinking ? (
        <circle cx="50" cy="73" r="2" fill={C.ink} />
      ) : (
        <path
          d={happy ? "M42 70 Q50 79 58 70" : "M44 71 Q50 75 56 71"}
          stroke={C.ink}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill={happy ? C.ink : "none"}
        />
      )}
    </svg>
  );
}
