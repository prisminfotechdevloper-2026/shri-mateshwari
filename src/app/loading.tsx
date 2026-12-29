import Image from "next/image";
import { getLang } from "@/lib/i18n";
import { BRAND_DISPLAY, LOGO_PATH } from "@/lib/constants";

export default async function Loading() {
  const lang = await getLang();
  const brand = BRAND_DISPLAY[lang];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={lang === "hi" ? "पृष्ठ लोड हो रहा है" : "Loading page"}
      className="min-h-[70vh] w-full flex flex-col items-center justify-center bg-[#FAF6ED] px-4 py-16 text-center"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <Image
          src={LOGO_PATH}
          alt=""
          width={64}
          height={64}
          priority
          className="h-full w-full object-contain animate-gold-pulse"
        />
      </div>
      <p className="font-heading mt-4 text-lg font-semibold text-[#5A0E17]">
        {brand.name}
      </p>
      <div className="mt-4 h-[2.5px] w-40 overflow-hidden rounded-full bg-[#8B6F47]/20">
        <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#5A0E17] via-[#D4AF37] to-[#E9C878] animate-loader-shimmer" />
      </div>
    </div>
  );
}
