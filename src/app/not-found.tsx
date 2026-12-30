import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { getLang } from "@/lib/i18n";
import { LOGO_GOLD_PATH } from "@/lib/constants";
import Footer from "@/components/layout/Footer";

export default async function NotFound() {
  const lang = await getLang();

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF6ED]">
      <div className="flex-1 bg-gradient-to-br from-[#2B0609] via-[#1A0406] to-[#1A1A1A] text-[#FAF6ED] flex items-center justify-center px-4 py-28">
        <div className="max-w-lg text-center space-y-5">
          <Image
            src={LOGO_GOLD_PATH}
            alt="पंडित संजयनिवास तिवारी"
            width={56}
            height={56}
            className="h-14 w-auto mx-auto object-contain"
          />
          <p className="font-eyebrow text-[11px] font-semibold text-[#D4AF37]">
            404 • {lang === "hi" ? "पेज नहीं मिला" : "PAGE NOT FOUND"}
          </p>
          <h1 className="font-heading text-[34px] sm:text-[44px] font-semibold leading-tight">
            {lang === "hi"
              ? "यह पृष्ठ उपलब्ध नहीं है"
              : "This Page Could Not Be Found"}
          </h1>
          <p className="text-[15.5px] leading-[1.65] text-[#FAF6ED]/75">
            {lang === "hi"
              ? "हो सकता है लिंक बदल गया हो। कृपया होम पेज पर वापस जाएं या हमारी सेवाएँ देखें।"
              : "The link may have moved. Return home or browse our Vedic services."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#E9C878] text-[#1A1A1A] text-[14px] font-semibold px-6 py-3 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>{lang === "hi" ? "होम पेज" : "Go Home"}</span>
            </Link>
            <Link
              href="/havan-puja"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/45 hover:border-[#E9C878] text-[#FAF6ED] text-[14px] font-medium px-6 py-3 transition-colors"
            >
              <span>{lang === "hi" ? "हवन व पूजा देखें" : "Explore Havan & Puja"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
      <Footer lang={lang} />
    </div>
  );
}
