import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
  action,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`flex flex-col gap-4 ${
        action ? "md:flex-row md:items-end md:justify-between" : ""
      } ${isCenter ? "items-center text-center" : "items-start text-left"}`}
    >
      <div className={isCenter ? "max-w-2xl space-y-3" : "max-w-2xl space-y-3"}>
        {eyebrow && (
          <p
            className={`font-eyebrow text-[11px] font-semibold ${
              isDark ? "text-[#D4AF37]" : "text-[#8B6F47]"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-heading text-[30px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.15] tracking-[-0.01em] ${
            isDark ? "text-[#FAF6ED]" : "text-[#5A0E17]"
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`text-[15px] sm:text-[17px] leading-[1.6] ${
              isDark ? "text-[#FAF6ED]/80" : "text-[#44403C]"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
