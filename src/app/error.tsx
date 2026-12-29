"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#2B0609] via-[#1A0406] to-[#1A1A1A] text-[#FAF6ED] flex items-center justify-center px-4 py-28">
      <div className="max-w-lg text-center space-y-5">
        <p className="font-eyebrow text-[11px] font-semibold text-[#D4AF37]">
          कुछ त्रुटि हुई • ERROR
        </p>
        <h1 className="font-heading text-[32px] sm:text-[40px] font-semibold leading-tight">
          क्षमा करें, पेज लोड नहीं हो सका
        </h1>
        <p className="text-[15.5px] leading-[1.65] text-[#FAF6ED]/75">
          कृपया पुनः प्रयास करें या सीधे होम पेज पर वापस जाएँ।
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14px] font-semibold px-6 py-3 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>पुनः प्रयास करें</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#D4AF37]/45 hover:border-[#E9C878] text-[#FAF6ED] text-[14px] font-medium px-6 py-3 transition-colors"
          >
            होम पेज
          </Link>
        </div>
      </div>
    </div>
  );
}
