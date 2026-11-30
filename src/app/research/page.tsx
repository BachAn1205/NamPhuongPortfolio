import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Compass, FileText, Search } from "lucide-react";
import PendingNotice from "@/components/PendingNotice";

export const metadata: Metadata = {
  title: "Research — Đỗ Vũ Nam Phương",
  description:
    "Social sciences inquiry, historical investigations, and urban memory studies by Đỗ Vũ Nam Phương.",
};

export default function ResearchPage() {
  const researchPillars = [
    {
      title: "Socio-Historical Memory & Urban Routines",
      description:
        "Documenting grassroots living routines in Hanoi and analyzing how historical memory shapes contemporary youth identity and community spaces.",
      status: "In Progress",
    },
    {
      title: "Trauma Psychology & Character Realism in Stage Drama",
      description:
        "Investigative historical research grounding the depiction of post-war late 20th-century trauma in theatrical performance (GALA'25).",
      status: "Completed",
    },
    {
      title: "Peer-Led Educational Community Dynamics",
      description:
        "Analyzing the effectiveness of student-to-student exam counseling, structured study group networks, and mental-health interventions across Hanoi high school admissions.",
      status: "Published In-House",
    },
  ];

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
        <div className="text-xs font-mono text-[#d87d7d] font-semibold uppercase tracking-wider">
          Social Sciences &amp; History
        </div>

        <h1 className="text-4xl sm:text-6xl font-semibold text-[#1c1917] tracking-tight leading-tight">
          Research &amp; Inquiry
        </h1>

        <p className="text-lg sm:text-xl text-[#78716c] font-light leading-relaxed max-w-3xl">
          Explorations into historical memory, urban routines of Hanoi, and the sociodynamics of peer-led education.
        </p>
      </div>

      {/* Main Research Status Card */}
      <div className="p-8 sm:p-14 rounded-3xl border border-[#d87d7d]/20 bg-white shadow-[0_15px_45px_-15px_rgba(216,125,125,0.12)] space-y-8 mb-16 relative overflow-hidden">
        <div className="flex items-center gap-3 text-[#d87d7d]">
          <BookOpen className="w-6 h-6" />
          <h2 className="text-2xl font-semibold text-[#1c1917]">
            Academic Papers &amp; Case Studies
          </h2>
        </div>

        <p className="text-base text-[#78716c] font-light leading-relaxed">
          This archive compiles analytical reflections, socio-historical research papers, and quantitative findings from peer mentoring initiatives.
        </p>

        {/* Pending Notice per docx line 20: "(Chờ bổ sung báo cáo/nghiên cứu sau)" */}
        <PendingNotice
          label="Đang chờ bổ sung thông tin"
          note="(Chờ bổ sung báo cáo / nghiên cứu sau theo tài liệu gốc)"
        />
      </div>

      {/* Areas of Investigation */}
      <div className="space-y-6 mb-16">
        <h2 className="text-2xl font-semibold text-[#1c1917] tracking-tight">
          Current Research Focus Areas
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {researchPillars.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl border border-[#d87d7d]/15 bg-white shadow-sm flex flex-col justify-between space-y-6 hover:border-[#d87d7d]/35 transition-all"
            >
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-xl bg-[#f7d6d0]/40 border border-[#d87d7d]/20 flex items-center justify-center text-[#d87d7d]">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-semibold text-[#1c1917] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#78716c] font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#d87d7d]/10 flex items-center justify-between text-xs font-mono text-[#78716c]">
                <span>Status</span>
                <span className="text-[#d87d7d] font-semibold">{item.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Quick Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/impact"
          className="group p-8 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/35 hover:shadow-lg transition-all flex items-center justify-between"
        >
          <div>
            <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Related Initiative</div>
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
            <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Related Project</div>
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
