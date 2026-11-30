import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects & Initiatives — Đỗ Vũ Nam Phương",
  description: "Initiatives in peer education, community mentoring, and artistic stage productions.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-12 py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-mono text-[#78716c] hover:text-[#d87d7d] transition-colors mb-12 font-medium"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to home</span>
      </Link>

      <div className="space-y-4 max-w-2xl mb-16">
        <h1 className="text-4xl sm:text-6xl font-semibold text-[#1c1917] tracking-tight">
          Selected Initiatives &amp; Works
        </h1>
        <p className="text-base text-[#78716c] font-light leading-relaxed">
          Community educational projects, theatrical performances, and historical inquiry initiatives by Đỗ Vũ Nam Phương.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
