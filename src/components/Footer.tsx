import Link from "next/link";
import ThreeCirclesLogo from "./ThreeCirclesLogo";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1c1917] text-[#faf7f2] pt-20 pb-12 px-6 sm:px-12 border-t border-[#d87d7d]/20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
        <div className="space-y-4 max-w-sm">
          <ThreeCirclesLogo darkMode={true} />
          <p className="text-xs text-[#a8a29e] leading-relaxed font-light pt-2">
            History-Specialized High School Student at Hanoi - Amsterdam High School for the Gifted (Class of 2027). Exploring historical memory, peer education, and artistic storytelling.
          </p>
          <div className="text-xs font-mono text-[#d87d7d]">
            Hanoi, Vietnam
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-xs font-mono">
          <div className="space-y-3">
            <div className="text-[#f7d6d0] uppercase tracking-wider font-semibold text-[11px]">
              Navigation
            </div>
            <ul className="space-y-2 text-[#a8a29e]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-white transition-colors">
                  Research
                </Link>
              </li>
              <li>
                <Link href="/impact" className="hover:text-white transition-colors">
                  Education &amp; Impact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[#f7d6d0] uppercase tracking-wider font-semibold text-[11px]">
              Creative &amp; Honors
            </div>
            <ul className="space-y-2 text-[#a8a29e]">
              <li>
                <Link href="/arts" className="hover:text-white transition-colors">
                  Artistic &amp; Cultural Works
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="hover:text-white transition-colors">
                  Leadership &amp; Honors
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; CV
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 col-span-2 sm:col-span-1">
            <div className="text-[#f7d6d0] uppercase tracking-wider font-semibold text-[11px]">
              Academic Cohort
            </div>
            <div className="text-[#a8a29e] space-y-1.5 leading-relaxed">
              <div>Hanoi - Amsterdam High School for the Gifted</div>
              <div className="text-[#d87d7d]">Class of 2027</div>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-[#f7d6d0] hover:text-white transition-colors"
                >
                  <span>Connect</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#78716c]">
        <div>&copy; 2026 Đỗ Vũ Nam Phương. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <span>Social Sciences Portfolio</span>
          <span>•</span>
          <span>Hanoi, Vietnam</span>
        </div>
      </div>
    </footer>
  );
}
