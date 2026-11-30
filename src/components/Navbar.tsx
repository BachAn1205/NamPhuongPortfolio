"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThreeCirclesLogo from "./ThreeCirclesLogo";

interface NavItem {
  id: string;
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { id: "overview", name: "Overview", href: "/" },
  { id: "about", name: "About", href: "/about" },
  { id: "research", name: "Research", href: "/research" },
  { id: "impact", name: "Education & Impact", href: "/impact" },
  { id: "arts", name: "Artistic & Cultural Works", href: "/arts" },
  { id: "leadership", name: "Leadership & Honors", href: "/leadership" },
  { id: "contact", name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Determine active item from the current route pathname
  const getActiveId = () => {
    if (!pathname || pathname === "/") return "overview";
    if (pathname.startsWith("/about")) return "about";
    if (pathname.startsWith("/research") || pathname.startsWith("/blog")) return "research";
    if (pathname.startsWith("/impact") || pathname.startsWith("/project")) return "impact";
    if (pathname.startsWith("/arts")) return "arts";
    if (pathname.startsWith("/leadership")) return "leadership";
    if (pathname.startsWith("/contact")) return "contact";
    return "overview";
  };

  const activeId = getActiveId();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between backdrop-blur-xl bg-white/90 border border-[#d87d7d]/20 rounded-full px-5 py-2.5 shadow-[0_10px_30px_rgba(180,120,120,0.08)]">
        <ThreeCirclesLogo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`relative px-3.5 py-1.5 text-xs tracking-wider transition-colors duration-200 rounded-full whitespace-nowrap ${
                  isActive
                    ? "text-[#1c1917] font-semibold"
                    : "text-[#78716c] hover:text-[#1c1917]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-[#f7d6d0]/75 rounded-full border border-[#d87d7d]/35 -z-10 shadow-xs"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                      mass: 0.8,
                    }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-[#d87d7d] hover:bg-[#c46d77] text-white text-xs font-semibold px-4 py-2 rounded-full transition-all shadow-[0_4px_16px_rgba(216,125,125,0.3)]"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-[#78716c] hover:text-[#1c1917] p-1.5"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-3 max-w-7xl mx-auto backdrop-blur-2xl bg-white/95 border border-[#d87d7d]/20 rounded-3xl p-6 shadow-2xl"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium transition-colors py-2 border-b border-[#d87d7d]/10 ${
                    activeId === item.id
                      ? "text-[#d87d7d] font-bold"
                      : "text-[#1c1917] hover:text-[#d87d7d]"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-[#d87d7d] hover:bg-[#c46d77] text-white font-semibold px-5 py-3 rounded-xl mt-2 shadow-[0_4px_16px_rgba(216,125,125,0.35)]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
