"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { AccordionItem } from "@/data/about";

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string | null;
}

export default function Accordion({ items, defaultOpenId = null }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  return (
    <div className="divide-y divide-[#8B6F47]/25 border-y border-[#8B6F47]/25">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A0E17]"
            >
              <span className="font-heading text-[18px] sm:text-[20px] font-semibold text-[#5A0E17] group-hover:text-[#1A1A1A] transition-colors">
                {item.title}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#8B6F47] shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#5A0E17]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="pb-5 pr-8 text-[15px] leading-[1.65] text-[#44403C]">
                {item.detail}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
