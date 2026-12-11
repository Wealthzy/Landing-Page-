import Image from "next/image";
import Link from "next/link";

// Drop the logo files into /public:
//   fulllogo.png — icon + wordmark, shown from the `sm` breakpoint up
//   onlylogo.png — icon only, shown on small phones
export default function Logo() {
  return (
    <Link href="/" aria-label="WEALTHZY Home" className="flex items-center shrink-0">
      <Image src="/onlylogo.png" alt="Wealthzy" width={32} height={32} className="h-8 w-auto sm:hidden" />
      <Image src="/fulllogo.png" alt="Wealthzy" width={160} height={32} className="hidden sm:block h-8 w-auto" />
    </Link>
  );
}
