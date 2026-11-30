import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GraduationCap, Award, Users, ShieldCheck } from "lucide-react";
import {
  personalProfile,
  leadershipActivities,
  honorsAndAwards,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Leadership, Academics & Honors — Đỗ Vũ Nam Phương",
  description:
    "Student leadership, academic transcript, English proficiency, and municipal awards of Đỗ Vũ Nam Phương.",
};

export default function LeadershipPage() {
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
          Student Governance, Academics &amp; Recognition
        </div>

        <h1 className="text-4xl sm:text-6xl font-semibold text-[#1c1917] tracking-tight leading-tight">
          Leadership &amp; Honors
        </h1>

        <p className="text-lg sm:text-xl text-[#78716c] font-light leading-relaxed max-w-3xl">
          Organizational stewardship, academic distinction in historical inquiry, and community storytelling.
        </p>
      </div>

      {/* SECTION 1: CLUB LEADERSHIP & VOLUNTEERING */}
      <div className="space-y-8 mb-20">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-[#d87d7d]" />
          <h2 className="text-2xl font-semibold text-[#1c1917] tracking-tight">
            Club Leadership &amp; Volunteering
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadershipActivities.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl border border-[#d87d7d]/15 bg-white shadow-sm flex flex-col justify-between space-y-6 hover:border-[#d87d7d]/35 transition-all"
            >
              <div className="space-y-3">
                <span className="text-xs font-mono text-[#d87d7d] font-semibold">
                  {item.period}
                </span>
                <h3 className="text-lg font-semibold text-[#1c1917] leading-snug">
                  {item.organization}
                </h3>
                <div className="text-xs font-mono text-[#78716c] font-medium">
                  {item.role}
                </div>
                <p className="text-sm text-[#78716c] font-light leading-relaxed pt-2">
                  {item.description}
                </p>
              </div>

              <ul className="space-y-2 pt-4 border-t border-[#d87d7d]/10">
                {item.highlights.map((h, hIdx) => (
                  <li key={hIdx} className="text-xs text-[#78716c] flex items-start gap-2 font-light">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d87d7d] shrink-0 mt-1" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: ACADEMIC PROFILE, GPA & HONORS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
        {/* Left Column: Education & GPA */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-[#d87d7d]" />
            <h2 className="text-2xl font-semibold text-[#1c1917] tracking-tight">
              Academic Profile
            </h2>
          </div>

          <div className="p-8 rounded-3xl border border-[#d87d7d]/20 bg-white shadow-sm space-y-6">
            <div>
              <div className="text-xs font-mono text-[#d87d7d] font-semibold">
                Expected Graduation: July 2027
              </div>
              <h3 className="text-lg font-semibold text-[#1c1917] mt-1">
                {personalProfile.school}
              </h3>
              <p className="text-xs font-mono text-[#78716c] mt-0.5">
                History Specialized Program
              </p>
            </div>

            {/* GPA Breakdown */}
            <div className="space-y-3 pt-3 border-t border-[#d87d7d]/15">
              <div className="text-xs font-mono uppercase tracking-wider text-[#78716c]">
                Cumulative GPA
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[#faf7f2] border border-[#d87d7d]/15">
                  <div className="text-xs font-mono text-[#78716c]">Grade 10</div>
                  <div className="text-xl font-bold text-[#1c1917] mt-1">
                    {personalProfile.gpa.grade10}
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#faf7f2] border border-[#d87d7d]/15">
                  <div className="text-xs font-mono text-[#78716c]">Grade 11</div>
                  <div className="text-xl font-bold text-[#d87d7d] mt-1">
                    {personalProfile.gpa.grade11}
                  </div>
                </div>
              </div>
              <div className="text-xs font-mono text-[#78716c] pt-1">
                Grade 12: In progress
              </div>
            </div>

            {/* Language & Skills */}
            <div className="space-y-3 pt-3 border-t border-[#d87d7d]/15">
              <div className="text-xs font-mono uppercase tracking-wider text-[#78716c]">
                English Proficiency
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#faf7f2] border border-[#d87d7d]/15">
                <span className="text-sm font-semibold text-[#1c1917]">IELTS Overall</span>
                <span className="text-lg font-bold text-[#d87d7d]">
                  {personalProfile.ielts}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#d87d7d]/15">
              <div className="text-xs font-mono uppercase tracking-wider text-[#78716c]">
                Core Capabilities
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {personalProfile.coreSkills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#f7d6d0]/40 border border-[#d87d7d]/20 text-[#1c1917]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Honors & Awards */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-[#d87d7d]" />
            <h2 className="text-2xl font-semibold text-[#1c1917] tracking-tight">
              Honors &amp; Awards
            </h2>
          </div>

          <div className="space-y-4">
            {honorsAndAwards.map((item, aIdx) => (
              <div
                key={aIdx}
                className="p-6 rounded-2xl border border-[#d87d7d]/15 bg-white shadow-sm flex items-start gap-4 hover:border-[#d87d7d]/35 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f7d6d0]/50 border border-[#d87d7d]/20 flex items-center justify-center text-[#d87d7d] shrink-0 mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-[#d87d7d] font-semibold">
                      {item.year}
                    </span>
                    {item.rank && (
                      <span className="text-[11px] font-mono text-[#78716c] bg-[#faf7f2] px-2.5 py-0.5 rounded-full border border-[#d87d7d]/15">
                        {item.rank}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-[#1c1917] mt-1 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#78716c] font-light mt-1">
                    {item.organization}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Quick Card */}
      <div className="p-8 sm:p-10 rounded-3xl border border-[#d87d7d]/20 bg-gradient-to-r from-white via-[#fcf6f3] to-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
        <div>
          <div className="text-xs font-mono text-[#d87d7d] uppercase tracking-wider">Connect</div>
          <h3 className="text-2xl font-semibold text-[#1c1917] mt-1">Ready to start a conversation?</h3>
          <p className="text-sm text-[#78716c] font-light mt-1">
            Reach out for research dialogues, peer tutoring, or artistic collaborations.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-[#d87d7d] hover:bg-[#c46d77] text-white font-semibold px-8 py-3.5 rounded-full transition-all text-sm shadow-[0_4px_16px_rgba(216,125,125,0.35)] shrink-0"
        >
          <span>Get in Touch</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
