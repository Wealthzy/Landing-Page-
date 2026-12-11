"use client";

import { useLenis } from "lenis/react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type BookingContextValue = { openBooking: () => void };

const BookingContext = createContext<BookingContextValue>({ openBooking: () => {} });

export const useBooking = () => useContext(BookingContext);

// Wraps the page and renders a single booking modal (Cal.com embed) that any
// <BookButton /> can open.
// `bookingUrl` is a full booking-page URL (e.g. a Google Calendar appointment
// schedule); `calLink` is a Cal.com "<username>/<event>" path. bookingUrl wins.
export function BookingProvider({
  bookingUrl,
  calLink,
  children,
}: {
  bookingUrl?: string;
  calLink?: string;
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const openBooking = useCallback(() => {
    setOpen(true);
    dialogRef.current?.showModal();
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const lenis = useLenis();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop();
    else lenis?.start();
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open, lenis]);

  const src = bookingUrl
    ? bookingUrl
    : calLink
      ? `https://cal.com/${calLink}?embed=true&theme=light&layout=month_view`
      : null;

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-label="Book a free 30-minute portfolio review"
        onClose={() => {
          setOpen(false);
          setLoaded(false);
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        className="m-auto w-[min(960px,calc(100vw-1.5rem))] h-[min(720px,calc(100dvh-1.5rem))] rounded-2xl p-0 bg-cream text-navy shadow-2xl backdrop:bg-navy/70 backdrop:backdrop-blur-sm overflow-hidden"
      >
        {open && (
          <div className="relative h-full flex flex-col">
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-navy/10">
              <p className="text-lg font-semibold tracking-tight">Book your free 30-minute call</p>
              <button
                type="button"
                onClick={close}
                aria-label="Close booking"
                className="rounded-full w-9 h-9 grid place-items-center hover:bg-navy/10 transition text-xl leading-none"
              >
                ×
              </button>
            </div>
            {src ? (
              <div className="relative flex-1 bg-white">
                {!loaded && (
                  <p className="absolute inset-0 grid place-items-center text-sm text-navy/60">Loading calendar…</p>
                )}
                <iframe
                  src={src}
                  title="Book a call with Wealthzy"
                  onLoad={() => setLoaded(true)}
                  className="absolute inset-0 w-full h-full border-0"
                />
              </div>
            ) : (
              <div className="flex-1 grid place-items-center p-8 text-center">
                <div className="max-w-sm">
                  <p className="text-2xl font-semibold tracking-tight">Our calendar is being set up.</p>
                  <p className="mt-3 text-sm text-navy/70">
                    Please check back shortly, or write to us and we&apos;ll arrange a time.
                  </p>
                  {process.env.NODE_ENV === "development" && (
                    <p className="mt-5 text-xs text-terra-deep">
                      Dev note: set <code>NEXT_PUBLIC_BOOKING_URL</code> or <code>NEXT_PUBLIC_CAL_LINK</code> in{" "}
                      <code>.env.local</code> (see{" "}
                      <code>.env.example</code>).
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </dialog>
    </BookingContext.Provider>
  );
}
