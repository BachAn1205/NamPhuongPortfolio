import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Theater, Music, Video, Sparkles } from "lucide-react";
import PendingNotice from "@/components/PendingNotice";
import { artisticWorks } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Artistic & Cultural Works — Đỗ Vũ Nam Phương",
  description:
    "Stage productions, visual storytelling, and classical music performances exploring historical memory, urban routines, and human resilience.",
};

export default function ArtsPage() {
  const iconMap: Record<string, React.ReactNode> = {
    "Stage Musical": <Theater className="w-5 h-5 text-[#d87d7d]" />,
    "Visual Storytelling": <Video className="w-5 h-5 text-[#d87d7d]" />,
    "Cultural Reenactment": <Sparkles className="w-5 h-5 text-[#d87d7d]" />,
    "Classical Music": <Music className="w-5 h-5 text-[#d87d7d]" />,
  };

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-12 py-16">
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
        <div className="text-xs font-mono text-[#d87d7d] font-semibold uppercase tracking-wider">
          Performance, Storytelling &amp; Music
        </div>

        <h1 className="text-4xl sm:text-6xl font-semibold text-[#1c1917] tracking-tight leading-tight">
          Artistic &amp; Cultural Works
        </h1>

        <p className="text-lg sm:text-xl text-[#78716c] font-light leading-relaxed max-w-3xl">
          Stage productions, visual storytelling, and classical music performances exploring historical memory, urban routines, and human resilience.
        </p>
      </div>

      {/* Grid of 4 Artistic Works */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        {artisticWorks.map((work) => (
          <article
            key={work.id}
            className="p-8 sm:p-10 rounded-3xl border border-[#d87d7d]/20 bg-white hover:border-[#d87d7d]/40 shadow-[0_10px_35px_-10px_rgba(216,125,125,0.08)] hover:shadow-[0_20px_45px_-10px_rgba(216,125,125,0.16)] transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-[#f7d6d0]/40 border border-[#d87d7d]/20 flex items-center justify-center">
                  {iconMap[work.category] || <Sparkles className="w-5 h-5 text-[#d87d7d]" />}
                </div>
                <span className="text-xs font-mono text-[#d87d7d] font-semibold">
                  {work.year}
                </span>
              </div>

              <div>
                <div className="text-xs font-mono text-[#78716c] mb-1">
                  {work.role} • {work.location}
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#1c1917] tracking-tight">
                  {work.title}
                </h2>
                {work.subtitle && (
                  <p className="text-xs font-mono text-[#d87d7d] mt-1">
                    {work.subtitle}
                  </p>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#78716c] font-light leading-relaxed">
                {work.description}
              </p>

              <ul className="space-y-2 pt-2">
                {work.highlights.map((item, hIdx) => (
                  <li
                    key={hIdx}
                    className="text-xs sm:text-sm text-[#78716c] flex items-start gap-2 font-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d87d7d] shrink-0 mt-1.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Available Materials Tag */}
              {work.availableMaterials && work.availableMaterials.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono text-[#78716c]">
                  <span className="font-semibold text-[#1c1917]">Available Materials:</span>
                  {work.availableMaterials.map((mat, mIdx) => (
                    <span
                      key={mIdx}
                      className="px-2.5 py-1 rounded-md bg-[#faf7f2] border border-[#d87d7d]/20 text-[#d87d7d]"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Reflection Callout if marked pending */}
            {work.reflectionPending && (
              <div className="pt-4 border-t border-[#d87d7d]/15">
                <PendingNotice
                  label="Đang chờ bổ sung thông tin"
                  note="Reflection: Trải nghiệm nghiên cứu nhân vật và góc nhìn nghệ thuật đang chờ bổ sung."
                />
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Navigation Quick Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/leadership"
          className="group p-8 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/35 hover:shadow-lg transition-all flex items-center justify-between"
        >
          <div>
            <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Next Section</div>
            <div className="text-xl font-semibold text-[#1c1917] mt-1 group-hover:text-[#d87d7d] transition-colors">
              Leadership, Academics &amp; Honors
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-[#d87d7d] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>

        <Link
          href="/contact"
          className="group p-8 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/35 hover:shadow-lg transition-all flex items-center justify-between"
        >
          <div>
            <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Get in Touch</div>
            <div className="text-xl font-semibold text-[#1c1917] mt-1 group-hover:text-[#d87d7d] transition-colors">
              Contact &amp; CV
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-[#d87d7d] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
