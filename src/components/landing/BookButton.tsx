"use client";

import { useBooking } from "./BookingProvider";

const variants = {
  primary: "bg-navy text-cream hover:bg-navy/90",
  sand: "bg-sand text-navy hover:bg-cream",
  cream: "bg-cream text-navy hover:bg-sand",
  outline: "border border-navy/30 text-navy hover:bg-navy hover:text-cream",
} as const;

export default function BookButton({
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  arrow?: boolean;
  className?: string;
}) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={openBooking}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra-deep ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </button>
  );
}
