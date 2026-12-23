import Image from "next/image";

/** Horizontal lockup: arrow-and-target emblem beside the WEALTHZY wordmark. */
export default function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Image src="/logo-mark.png" alt="" width={972} height={815} priority={priority} className="h-9 w-auto sm:h-10" />
      <Image src="/logo-wordmark.png" alt="Wealthzy" width={994} height={198} priority={priority} className="h-[18px] w-auto sm:h-5" />
    </span>
  );
}
