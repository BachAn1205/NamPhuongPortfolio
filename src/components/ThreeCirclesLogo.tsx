import Link from "next/link";

interface LogoProps {
  darkMode?: boolean;
  className?: string;
}

export default function ThreeCirclesLogo({ darkMode = false, className = "" }: LogoProps) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`}>
      {/* Refined Geometric Monogram Mark */}
      <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
        <span
          className={`absolute inset-0 rounded-full border transition-all duration-500 group-hover:scale-110 ${
            darkMode
              ? "border-[#d87d7d]/50 bg-white/5"
              : "border-[#d87d7d]/40 bg-[#f7d6d0]/30"
          }`}
        />
        <span
          className={`absolute w-5 h-5 rounded-full border transition-all duration-700 group-hover:rotate-45 ${
            darkMode ? "border-[#f7d6d0]/60" : "border-[#d87d7d]/60"
          }`}
        />
        <span
          className={`w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125 ${
            darkMode ? "bg-[#f7d6d0]" : "bg-[#d87d7d]"
          }`}
        />
      </div>

      {/* Typographic Identity */}
      <div className="flex flex-col">
        <span
          className={`text-sm sm:text-base font-semibold tracking-tight transition-colors ${
            darkMode
              ? "text-[#faf7f2] group-hover:text-[#f7d6d0]"
              : "text-[#1c1917] group-hover:text-[#d87d7d]"
          }`}
        >
          Do Vu Nam Phuong
        </span>
        <span
          className={`text-[10px] tracking-wider uppercase font-mono ${
            darkMode ? "text-[#a8a29e]" : "text-[#78716c]"
          }`}
        >
          Hanoi - Amsterdam &apos;27
        </span>
      </div>
    </Link>
  );
}
