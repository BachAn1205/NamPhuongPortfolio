import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/project/${project.slug}`}
      className="group relative flex flex-col rounded-3xl overflow-hidden border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/40 transition-all duration-500 shadow-[0_10px_35px_-10px_rgba(216,125,125,0.08)] hover:shadow-[0_20px_45px_-10px_rgba(216,125,125,0.18)] hover:-translate-y-1"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f5efeb]">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-50 group-hover:opacity-30 transition-opacity" />
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-4 bg-white">
        <div>
          <div className="flex items-center justify-between text-xs font-mono text-[#a8a29e] mb-2">
            <span>{project.client}</span>
            <span className="text-[#d87d7d] font-semibold">{project.year}</span>
          </div>
          <h3 className="text-xl font-semibold text-[#1c1917] tracking-tight group-hover:text-[#d87d7d] transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-[#78716c] line-clamp-2 mt-2 leading-relaxed font-light">
            {project.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#d87d7d]/10 text-xs text-[#78716c] font-mono">
          <span className="group-hover:text-[#1c1917] transition-colors">{project.category}</span>
          <div className="w-8 h-8 rounded-full bg-[#f7d6d0]/50 group-hover:bg-[#d87d7d] group-hover:text-white text-[#d87d7d] flex items-center justify-center transition-all">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
