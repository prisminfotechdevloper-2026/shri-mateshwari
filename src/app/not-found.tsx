import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LotusEmblem } from "@/components/ui/VedicIcons";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center bg-canvas px-5 py-20"
    >
      <div className="max-w-[520px] text-center">
        <LotusEmblem className="mx-auto h-10 w-12 text-gold-bronze" />
        <p className="mt-3 font-ui text-[13px] font-bold tracking-[0.2em] text-gold-ink">
          404
        </p>
        <h1 className="mt-2 font-heading text-[30px] font-bold leading-[1.38] text-brand sm:text-[36px]">
          पृष्ठ नहीं मिला
        </h1>
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
          आप जिस पृष्ठ को खोज रहे हैं वह उपलब्ध नहीं है। कृपया मुख्य पृष्ठ पर
          लौटें।
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-[15px] font-semibold text-on-primary shadow-sm transition-colors hover:bg-brand-hover"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <span>होम पर वापस जाएँ</span>
        </Link>
      </div>
    </main>
  );
}
