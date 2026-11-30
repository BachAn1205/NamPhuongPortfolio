import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ThreeCirclesLogo from "@/components/ThreeCirclesLogo";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-24">
      <ThreeCirclesLogo className="mb-8" />
      <h1 className="text-4xl sm:text-6xl font-semibold text-[#1c1917] tracking-tight mb-4">
        Page Not Found
      </h1>
      <p className="text-base text-[#78716c] font-light max-w-md mx-auto mb-8 leading-relaxed">
        The page you requested could not be found. Please return to the homepage to explore the portfolio.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-[#d87d7d] hover:bg-[#c46d77] text-white font-semibold px-7 py-3.5 rounded-full transition-all text-sm shadow-[0_4px_16px_rgba(216,125,125,0.35)]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Portfolio</span>
      </Link>
    </div>
  );
}
