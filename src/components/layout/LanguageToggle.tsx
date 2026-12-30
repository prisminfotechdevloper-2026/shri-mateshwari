"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/i18n";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export default function LanguageToggle({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [optimisticLang, setOptimisticLang] = useState<Lang | null>(null);
  const current = isPending && optimisticLang ? optimisticLang : lang;

  const switchLang = (next: Lang) => {
    if (next === lang) return;
    setOptimisticLang(next);
    document.cookie = `site_lang=${next}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
    document.documentElement.lang = next;
    startTransition(() => {
      router.refresh();
    });
  };

  return (
    <div
      role="group"
      aria-label={current === "hi" ? "भाषा बदलें" : "Language Switch"}
      aria-busy={isPending}
      className="inline-flex items-center rounded-full border border-[#D4AF37]/30 bg-[#1A0305]/70 p-0.5"
    >
      <button
        type="button"
        onClick={() => switchLang("hi")}
        disabled={isPending}
        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold leading-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878] ${
          current === "hi"
            ? "bg-[#D4AF37] text-[#1A1A1A]"
            : "text-[#FAF6ED]/80 hover:text-[#E9C878]"
        }`}
      >
        हिंदी
      </button>
      <button
        type="button"
        onClick={() => switchLang("en")}
        disabled={isPending}
        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider leading-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9C878] ${
          current === "en"
            ? "bg-[#D4AF37] text-[#1A1A1A]"
            : "text-[#FAF6ED]/80 hover:text-[#E9C878]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
