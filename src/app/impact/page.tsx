import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Users, BookOpen, HeartHandshake } from "lucide-react";
import PendingNotice from "@/components/PendingNotice";
import { educationImpactProjects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Education & Impact — Đỗ Vũ Nam Phương",
  description:
    "Peer-led educational initiatives, pro-bono tutoring, and entrance examination orientation programs by Đỗ Vũ Nam Phương.",
};

export default function ImpactPage() {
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
          Community Engagement &amp; Youth Mentorship
        </div>

        <h1 className="text-4xl sm:text-6xl font-semibold text-[#1c1917] tracking-tight leading-tight">
          Education &amp; Impact
        </h1>

        <p className="text-lg sm:text-xl text-[#78716c] font-light leading-relaxed max-w-3xl">
          Peer-led initiatives expanding access to structured academic resources, exam orientation, and mental-health support for Grade 9 students preparing for Hanoi&apos;s high school entrance examinations.
        </p>
      </div>

      {/* Projects Showcase */}
      <div className="space-y-16 mb-20">
        {educationImpactProjects.map((project) => (
          <article
            key={project.id}
            className="p-8 sm:p-14 rounded-3xl border border-[#d87d7d]/20 bg-white shadow-[0_15px_45px_-15px_rgba(216,125,125,0.12)] space-y-8"
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#d87d7d]/15 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#78716c] mb-2">
                  <span className="text-[#d87d7d] font-semibold">{project.category}</span>
                  <span>•</span>
                  <span>{project.location}</span>
                  <span>•</span>
                  <span className="text-[#1c1917] font-medium">{project.period}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-semibold text-[#1c1917] tracking-tight">
                  {project.title}
                </h2>
                <div className="text-sm font-mono text-[#d87d7d] mt-1.5 font-medium">
                  {project.role}
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#1c1917] font-light leading-relaxed">
              {project.description}
            </p>

            {/* Metrics */}
            {project.metrics && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-2">
                {project.metrics.map((m, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-5 rounded-2xl bg-[#faf7f2] border border-[#d87d7d]/15 text-center"
                  >
                    <div className="text-3xl font-bold text-[#d87d7d] tracking-tight">
                      {m.value}
                    </div>
                    <div className="text-xs font-mono text-[#78716c] mt-1.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Core Action Points */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#78716c]">
                Operational Scope &amp; Responsibilities
              </h3>
              <ul className="space-y-3">
                {project.bulletPoints.map((point, pIdx) => (
                  <li
                    key={pIdx}
                    className="text-sm sm:text-base text-[#78716c] font-light leading-relaxed flex items-start gap-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#d87d7d] shrink-0 mt-2" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reflection Callout */}
            {project.reflectionPending && (
              <div className="pt-4 border-t border-[#d87d7d]/15">
                <div className="text-xs font-mono uppercase tracking-wider text-[#78716c] mb-2">
                  Personal Reflection
                </div>
                <PendingNotice
                  label="Đang chờ bổ sung thông tin"
                  note="Reflection: Trải nghiệm trò chuyện 1-1 và soạn giáo án với các em lớp 9 đang chờ học sinh bổ sung suy ngẫm."
                />
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Navigation Quick Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/arts"
          className="group p-8 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/35 hover:shadow-lg transition-all flex items-center justify-between"
        >
          <div>
            <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Next Section</div>
            <div className="text-xl font-semibold text-[#1c1917] mt-1 group-hover:text-[#d87d7d] transition-colors">
              Artistic &amp; Cultural Works
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-[#d87d7d] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>

        <Link
          href="/leadership"
          className="group p-8 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/35 hover:shadow-lg transition-all flex items-center justify-between"
        >
          <div>
            <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Explore Honors</div>
            <div className="text-xl font-semibold text-[#1c1917] mt-1 group-hover:text-[#d87d7d] transition-colors">
              Leadership &amp; Honors
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-[#d87d7d] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
