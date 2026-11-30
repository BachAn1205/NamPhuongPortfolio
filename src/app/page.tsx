import Link from "next/link";
import {
  ArrowUpRight,
  MoveRight,
  GraduationCap,
  Award,
  Users,
  Theater,
  Music,
  BookOpen,
  MapPin,
  Sparkles,
  Heart,
  Compass,
} from "lucide-react";
import ThreeCirclesHeroCanvas from "@/components/ThreeCirclesHeroCanvas";
import PendingNotice from "@/components/PendingNotice";
import { personalProfile } from "@/data/portfolio";

export default function HomePage() {
  const sections = [
    {
      id: "about",
      href: "/about",
      title: "About",
      subtitle: "Personal Philosophy & Journey",
      icon: <Heart className="w-5 h-5 text-[#d87d7d]" />,
      description:
        "Student of History exploring how historical memory, grassroots peer mentoring, and artistic expression intersect to foster empathy and human connection.",
      tag: "Biography",
    },
    {
      id: "research",
      href: "/research",
      title: "Research",
      subtitle: "Social Sciences & Inquiry",
      icon: <BookOpen className="w-5 h-5 text-[#d87d7d]" />,
      description:
        "Academic inquiries into urban living routines in Hanoi, trauma psychology in stage drama, and peer-led educational community dynamics.",
      tag: "Academic Papers",
    },
    {
      id: "impact",
      href: "/impact",
      title: "Education & Impact",
      subtitle: "High School Help Kit & Mentorship",
      icon: <Users className="w-5 h-5 text-[#d87d7d]" />,
      description:
        "Leading educational communities supporting 70,000+ followers, co-managing Unboxing Day for 600 attendees, and delivering free 1-on-1 exam tutoring.",
      tag: "Peer Education",
    },
    {
      id: "arts",
      href: "/arts",
      title: "Artistic & Cultural Works",
      subtitle: "Stage Musical, Video & Piano",
      icon: <Theater className="w-5 h-5 text-[#d87d7d]" />,
      description:
        "Lead Actress ('Clara') in GALA'25: Hồi Ức Vỡ, Hanoi cultural exploration campaign, historical reenactment, and 12+ years of classical pianism.",
      tag: "Creative Works",
    },
    {
      id: "leadership",
      href: "/leadership",
      title: "Leadership & Honors",
      subtitle: "Student Governance & Awards",
      icon: <Award className="w-5 h-5 text-[#d87d7d]" />,
      description:
        "Head of HR at Humans of Hanoi - Amsterdam, Vice Head of History Cohort, GPA 9.6, IELTS 7.5, and 6 municipal and school-wide honors.",
      tag: "Recognition",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-[#faf7f2] text-[#1c1917]">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1300px] h-[700px] bg-gradient-to-b from-[#f7d6d0]/40 via-[#ffe479]/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-0 w-[550px] h-[550px] bg-[#f7d6d0]/20 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* =========================================================================
          HERO SECTION
          ========================================================================= */}
      <section className="relative px-6 sm:px-12 py-16 lg:py-24 max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-8 text-center lg:text-left">
          {/* Main Title / Typographic Anchor */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#1c1917] leading-[1.08]">
              {personalProfile.nameEnglish}
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal text-[#d87d7d] mt-2">
                ({personalProfile.name})
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-[#78716c] font-light pt-1">
              {personalProfile.title}
            </p>
          </div>

          {/* Academic Profile Meta Bar */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono text-[#78716c]">
            <span className="text-[#1c1917] font-semibold">{personalProfile.school}</span>
            <span>•</span>
            <span className="text-[#d87d7d] font-bold">{personalProfile.cohort}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#d87d7d]" />
              {personalProfile.location}
            </span>
          </div>

          {/* Opening Statement Placeholder (Docx Red/Commented Section) */}
          <div className="pt-2">
            <PendingNotice
              label="Đang chờ bổ sung thông tin"
              note="1-2 câu mở đầu về mối liên kết giữa lịch sử, đời sống người trẻ và nghệ thuật kể chuyện"
            />
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              href="/arts"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#d87d7d] hover:bg-[#c46d77] text-white font-semibold px-8 py-3.5 rounded-full transition-all text-sm shadow-[0_6px_20px_rgba(216,125,125,0.35)]"
            >
              <span>Explore Works</span>
              <MoveRight className="w-4 h-4" />
            </Link>
            <Link
              href="/impact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#d87d7d]/25 bg-white text-[#1c1917] hover:bg-[#f7d6d0]/30 font-medium px-6 py-3.5 rounded-full transition-all text-sm shadow-xs"
            >
              <span>Education &amp; Impact</span>
              <ArrowUpRight className="w-4 h-4 text-[#d87d7d]" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs font-mono text-[#78716c] hover:text-[#d87d7d] py-3.5 transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Hero Interactive Kinetic Visual */}
        <div className="flex-1 flex items-center justify-center w-full">
          <ThreeCirclesHeroCanvas />
        </div>
      </section>

      {/* =========================================================================
          KEY STATS STRIP
          ========================================================================= */}
      <section className="px-6 sm:px-12 py-10 max-w-6xl mx-auto border-t border-[#d87d7d]/15">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-6 rounded-2xl bg-white border border-[#d87d7d]/15 shadow-xs">
            <div className="text-3xl sm:text-4xl font-bold text-[#d87d7d]">70,000+</div>
            <div className="text-xs font-mono text-[#78716c] mt-1">Community Reach</div>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#d87d7d]/15 shadow-xs">
            <div className="text-3xl sm:text-4xl font-bold text-[#1c1917]">12+ Years</div>
            <div className="text-xs font-mono text-[#78716c] mt-1">Classical Pianism</div>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#d87d7d]/15 shadow-xs">
            <div className="text-3xl sm:text-4xl font-bold text-[#d87d7d]">GPA 9.6</div>
            <div className="text-xs font-mono text-[#78716c] mt-1">Grade 11 Cumulative</div>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-[#d87d7d]/15 shadow-xs">
            <div className="text-3xl sm:text-4xl font-bold text-[#1c1917]">IELTS 7.5</div>
            <div className="text-xs font-mono text-[#78716c] mt-1">English Proficiency</div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PORTFOLIO SECTIONS (MULTI-PAGE DIRECTORY)
          ========================================================================= */}
      <section className="px-6 sm:px-12 py-24 max-w-6xl mx-auto border-t border-[#d87d7d]/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <div className="text-xs font-mono text-[#d87d7d] font-semibold uppercase tracking-wider mb-2">
              Portfolio Structure
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#1c1917] tracking-tight">
              Selected Pillars &amp; Archives
            </h2>
          </div>
          <p className="text-sm text-[#78716c] font-light max-w-xs">
            Explore dedicated pages across education initiatives, theatrical arts, and academic distinction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((sec) => (
            <Link
              key={sec.id}
              href={sec.href}
              className="group p-8 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/40 hover:shadow-[0_15px_40px_-10px_rgba(216,125,125,0.16)] transition-all flex flex-col justify-between space-y-6 hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-[#f7d6d0]/40 border border-[#d87d7d]/20 flex items-center justify-center">
                    {sec.icon}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#d87d7d] bg-[#faf7f2] px-2.5 py-1 rounded-full border border-[#d87d7d]/15">
                    {sec.tag}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[#1c1917] group-hover:text-[#d87d7d] transition-colors tracking-tight">
                    {sec.title}
                  </h3>
                  <div className="text-xs font-mono text-[#78716c] mt-0.5">
                    {sec.subtitle}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#78716c] font-light leading-relaxed">
                  {sec.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#d87d7d]/10 flex items-center justify-between text-xs font-mono text-[#d87d7d] font-semibold">
                <span>View Full Page</span>
                <div className="w-7 h-7 rounded-full bg-[#f7d6d0]/50 group-hover:bg-[#d87d7d] group-hover:text-white flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================================
          CALL TO ACTION FOOTER CARD
          ========================================================================= */}
      <section className="px-6 sm:px-12 py-20 max-w-5xl mx-auto border-t border-[#d87d7d]/15">
        <div className="p-8 sm:p-14 rounded-3xl border border-[#d87d7d]/20 bg-gradient-to-r from-white via-[#fcf6f3] to-white flex flex-col sm:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl sm:text-4xl font-semibold text-[#1c1917] tracking-tight">
              Connect &amp; Collaborate
            </h3>
            <p className="text-sm text-[#78716c] font-light max-w-md">
              Connecting for academic dialogues, community education initiatives, or artistic and musical collaborations.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#d87d7d] hover:bg-[#c46d77] text-white font-semibold px-8 py-4 rounded-full transition-all text-sm shadow-[0_4px_16px_rgba(216,125,125,0.35)] shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
