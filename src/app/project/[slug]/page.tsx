import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { projects } from "@/data/projects";
import PendingNotice from "@/components/PendingNotice";

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Đỗ Vũ Nam Phương`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="max-w-5xl mx-auto px-6 sm:px-12 py-16">
      {/* Back Link */}
      <Link
        href="/#impact"
        className="inline-flex items-center gap-2 text-xs font-mono text-[#78716c] hover:text-[#d87d7d] transition-colors mb-12 font-medium"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to portfolio</span>
      </Link>

      {/* Header Info */}
      <div className="space-y-6 mb-12">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#78716c]">
          <span className="text-[#1c1917] font-semibold">
            {project.category}
          </span>
          <span>•</span>
          <span>Role / Organization: {project.client}</span>
          <span>•</span>
          <span className="text-[#d87d7d] font-bold">Period: {project.year}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#1c1917] tracking-tight leading-tight">
          {project.title}
        </h1>

        <p className="text-lg sm:text-xl text-[#78716c] font-light leading-relaxed max-w-3xl">
          {project.description}
        </p>

        {project.link && (
          <div className="pt-2">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase bg-[#d87d7d] hover:bg-[#c46d77] text-white font-semibold px-6 py-3 rounded-full transition-all shadow-[0_4px_16px_rgba(216,125,125,0.35)]"
            >
              <span>Visit Link</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Main Cover Frame */}
      <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-[#d87d7d]/20 bg-white mb-16 shadow-[0_15px_40px_-10px_rgba(216,125,125,0.15)]">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority
          sizes="(max-width: 1200px) 100vw, 1200px"
          className="object-cover"
        />
      </div>

      {/* Stats row if available */}
      {project.stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-8 rounded-3xl border border-[#d87d7d]/15 bg-white shadow-sm mb-16">
          {project.stats.map((stat, i) => (
            <div key={i} className="text-center sm:text-left">
              <div className="text-3xl font-bold text-[#d87d7d] tracking-tight">{stat.value}</div>
              <div className="text-xs font-mono text-[#78716c] uppercase tracking-widest mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Narrative Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-12 border-t border-[#d87d7d]/15 mb-16">
        <div>
          <h2 className="text-xs font-mono uppercase tracking-widest text-[#d87d7d] font-semibold mb-4">
            Core Initiatives
          </h2>
          <ul className="space-y-2.5 text-sm text-[#78716c]">
            {project.deliverables.map((item, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#d87d7d] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 space-y-6 text-[#78716c] font-light leading-relaxed">
          <h2 className="text-2xl font-semibold text-[#1c1917] tracking-tight">Overview &amp; Impact</h2>
          <p>{project.fullDescription}</p>

          {project.reflectionPending && (
            <div className="pt-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[#78716c] mb-2">
                Reflection
              </div>
              <PendingNotice
                label="Đang chờ bổ sung thông tin"
                note="Nội dung reflection đang chờ học sinh bổ sung suy ngẫm theo tài liệu copywriting gốc."
              />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
