import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Post } from "@/data/posts";

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col sm:flex-row gap-6 p-6 sm:p-7 rounded-3xl border border-[#d87d7d]/15 bg-white hover:border-[#d87d7d]/35 hover:shadow-[0_15px_35px_-10px_rgba(216,125,125,0.14)] transition-all duration-300"
    >
      <div className="relative aspect-[16/10] sm:w-64 rounded-2xl overflow-hidden shrink-0 bg-[#f5efeb]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col justify-between flex-1 gap-4">
        <div>
          <div className="flex items-center gap-3 text-xs font-mono text-[#a8a29e] mb-2">
            <span className="text-[#d87d7d] font-semibold">{post.category}</span>
            <span>•</span>
            <span>{post.readTime}</span>
            <span>•</span>
            <span>{post.publishedAt}</span>
          </div>
          <h3 className="text-xl font-semibold text-[#1c1917] group-hover:text-[#d87d7d] transition-colors leading-snug">
            {post.title}
          </h3>
          <p className="text-sm text-[#78716c] line-clamp-2 mt-2 leading-relaxed font-light">
            {post.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#d87d7d]/10 text-xs font-mono text-[#78716c]">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full overflow-hidden relative border border-[#d87d7d]/30">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
            </span>
            <span className="text-[#1c1917] font-medium">{post.author.name}</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[#d87d7d] font-semibold group-hover:translate-x-1 transition-transform">
            Read Essay <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
