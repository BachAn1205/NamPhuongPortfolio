import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GraduationCap, MapPin, Heart, BookOpen, Sparkles } from "lucide-react";
import PendingNotice from "@/components/PendingNotice";
import { personalProfile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About — Đỗ Vũ Nam Phương (Do Vu Nam Phuong)",
  description:
    "Personal statement, background, and academic philosophy of Đỗ Vũ Nam Phương, History-specialized student at Hanoi - Amsterdam High School for the Gifted.",
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-12 py-16">
      {/* Back to Home */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-mono text-[#78716c] hover:text-[#d87d7d] transition-colors mb-12 font-medium"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Overview</span>
      </Link>

      {/* Page Header */}
      <div className="space-y-6 mb-16">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#78716c]">
          <span className="text-[#1c1917] font-semibold">{personalProfile.school}</span>
          <span>•</span>
          <span className="text-[#d87d7d] font-bold">{personalProfile.cohort}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#d87d7d]" />
            {personalProfile.location}
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-semibold text-[#1c1917] tracking-tight leading-tight">
          About Đỗ Vũ Nam Phương
        </h1>

        <p className="text-lg sm:text-xl text-[#78716c] font-light leading-relaxed max-w-3xl">
          History-Specialized student exploring the intersections of historical memory, peer education dynamics, and artistic storytelling.
        </p>
      </div>

      {/* Main Narrative Card */}
      <div className="p-8 sm:p-14 rounded-3xl border border-[#d87d7d]/20 bg-white shadow-[0_15px_45px_-15px_rgba(216,125,125,0.12)] space-y-10 relative overflow-hidden mb-16">
        <div className="absolute top-0 right-0 w-80 h-80 bg-radial from-[#f7d6d0]/35 to-transparent blur-3xl pointer-events-none" />

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#d87d7d] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Personal Statement (150–220 words)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#1c1917] tracking-tight">
            Bridging Past and Present Through Human Connection
          </h2>
          <p className="text-base sm:text-lg text-[#78716c] font-light leading-relaxed">
            A reflection on how studying History at Hanoi - Amsterdam High School informs everyday social observations, community leadership, and stage performances.
          </p>
        </div>

        {/* Pending Notice for docx red/commented text */}
        <PendingNotice
          label="Đang chờ bổ sung thông tin"
          note="Đoạn văn giới thiệu bản thân (khoảng 150-220 từ tiếng Anh chia thành 3 đoạn) đang chờ bổ sung nội dung chính thức theo tài liệu copywriting."
        />

        {/* Background Focus Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#d87d7d]/15">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#f7d6d0]/40 border border-[#d87d7d]/20 flex items-center justify-center text-[#d87d7d]">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#1c1917]">Historical Inquiry</h3>
            <p className="text-xs text-[#78716c] font-light leading-relaxed">
              Investigating urban living routines, maternal resilience, and socio-cultural memories across Vietnamese history.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#f7d6d0]/40 border border-[#d87d7d]/20 flex items-center justify-center text-[#d87d7d]">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#1c1917]">Humane Education</h3>
            <p className="text-xs text-[#78716c] font-light leading-relaxed">
              Expanding academic access and mental health support for 9th-grade students navigating competitive admissions.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#f7d6d0]/40 border border-[#d87d7d]/20 flex items-center justify-center text-[#d87d7d]">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-[#1c1917]">Artistic Expression</h3>
            <p className="text-xs text-[#78716c] font-light leading-relaxed">
              12+ years of classical pianism and lead theatrical performance exploring trauma psychology and emotional healing.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Quick Cards to other pages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/impact"
          className="group p-8 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/35 hover:shadow-lg transition-all flex items-center justify-between"
        >
          <div>
            <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Explore Work</div>
            <div className="text-xl font-semibold text-[#1c1917] mt-1 group-hover:text-[#d87d7d] transition-colors">
              Education &amp; Impact
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-[#d87d7d] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>

        <Link
          href="/arts"
          className="group p-8 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/35 hover:shadow-lg transition-all flex items-center justify-between"
        >
          <div>
            <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Explore Work</div>
            <div className="text-xl font-semibold text-[#1c1917] mt-1 group-hover:text-[#d87d7d] transition-colors">
              Artistic &amp; Cultural Works
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-[#d87d7d] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
