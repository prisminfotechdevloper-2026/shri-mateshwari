"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Lang } from "@/lib/i18n";

export default function CopyPhoneButton({
  phone,
  lang,
}: {
  phone: string;
  lang: Lang;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#D4AF37] hover:text-[#E9C878] transition-colors cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5" />
          <span>{lang === "hi" ? "कॉपी हुआ" : "Copied"}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>{lang === "hi" ? "कॉपी" : "Copy"}</span>
        </>
      )}
    </button>
  );
}
