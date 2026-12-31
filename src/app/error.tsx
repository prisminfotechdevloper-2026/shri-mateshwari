"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, Phone, RefreshCw } from "lucide-react";
import { CONTACT_NUMBERS } from "@/lib/constants";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Branded route-level error boundary so unexpected failures offer
 * instant retry, home navigation, and direct phone contact.
 */
export default function ErrorPage({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Route error boundary:", error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center bg-canvas px-4 py-16 sm:px-8"
    >
      <div className="w-full max-w-[560px] rounded-2xl border border-gold-bronze/40 bg-surface p-7 text-center shadow-soft sm:p-9">
        <p className="text-[12.5px] font-bold tracking-wider text-gold-ink uppercase">
          अस्थायी त्रुटि • Temporary Issue
        </p>
        <h1 className="mt-2 font-heading text-[26px] font-bold leading-snug text-brand sm:text-[32px]">
          पेज लोड करने में समस्या आई
        </h1>
        <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted sm:text-[15.5px]">
          कृपया पुनः प्रयास करें या सीधे होम पेज पर वापस जाएँ। तत्काल सहायता हेतु कॉल भी कर सकते हैं।
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-[14.5px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover"
          >
            <RefreshCw aria-hidden="true" className="h-4 w-4" />
            <span>पुनः प्रयास करें</span>
          </button>

          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-brand/40 bg-canvas px-5 py-2.5 text-[14.5px] font-semibold text-brand transition-colors hover:bg-surface-alt"
          >
            <Home aria-hidden="true" className="h-4 w-4" />
            <span>होम पेज</span>
          </Link>
        </div>

        <a
          href={`tel:${CONTACT_NUMBERS.primaryTel}`}
          className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold tabular-nums text-gold-ink hover:text-brand"
        >
          <Phone aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{CONTACT_NUMBERS.primaryDisplay}</span>
        </a>
      </div>
    </main>
  );
}
