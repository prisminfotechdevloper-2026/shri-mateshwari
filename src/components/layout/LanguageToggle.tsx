"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Lang } from "@/lib/i18n";

interface LanguageToggleProps {
  lang: Lang;
  className?: string;
}

/**
 * Minimal editorial "Hindi / EN" switcher matching the top bar design.
 * Persists preference in `site_lang` cookie and triggers a Server Component refresh.
 */
export function LanguageToggle({ lang, className = "" }: LanguageToggleProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function setLanguage(next: Lang) {
    if (next === lang) return;
    document.cookie = `site_lang=${next}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center gap-1 sm:gap-1.5 text-[12.5px] sm:text-[13px] tracking-wide ${
        isPending ? "opacity-60" : ""
      } ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage("hi")}
        aria-pressed={lang === "hi"}
        className={`min-h-9 rounded px-1.5 py-1 transition-colors ${
          lang === "hi"
            ? "font-bold text-brand"
            : "font-medium text-muted hover:text-brand"
        }`}
      >
        Hindi
      </button>
      <span aria-hidden="true" className="text-line select-none">
        /
      </span>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={lang === "en"}
        className={`min-h-9 rounded px-1.5 py-1 transition-colors ${
          lang === "en"
            ? "font-bold text-brand"
            : "font-medium text-muted hover:text-brand"
        }`}
      >
        EN
      </button>
    </div>
  );
}
