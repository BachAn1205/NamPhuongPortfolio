import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { posts } from "@/data/posts";
import PendingNotice from "@/components/PendingNotice";

export async function generateStaticParams() {
  return posts.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: `${post.title} — Đỗ Vũ Nam Phương`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-6 sm:px-12 py-16">
      {/* Back Link */}
      <Link
        href="/#research"
        className="inline-flex items-center gap-2 text-xs font-mono text-[#78716c] hover:text-[#d87d7d] transition-colors mb-12 font-medium"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to research</span>
      </Link>

      {/* Header Info */}
      <div className="space-y-6 mb-12">
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#78716c]">
          <span className="text-[#1c1917] font-semibold">
            {post.category}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#d87d7d]" />
            {post.publishedAt}
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#d87d7d]" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-semibold text-[#1c1917] tracking-tight leading-tight">
          {post.title}
        </h1>

        <p className="text-lg text-[#78716c] font-light leading-relaxed">
          {post.excerpt}
        </p>

        {/* Author Byline */}
        <div className="flex items-center gap-3 pt-4 border-t border-[#d87d7d]/15">
          <div className="w-10 h-10 rounded-full overflow-hidden relative border border-[#d87d7d]/30 bg-[#f5efeb]">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <div className="text-sm font-semibold text-[#1c1917]">{post.author.name}</div>
            <div className="text-xs text-[#78716c] font-mono">{post.author.role}</div>
          </div>
        </div>
      </div>

      {/* Main Cover Image */}
      <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border border-[#d87d7d]/20 bg-white mb-12 shadow-[0_15px_40px_-10px_rgba(216,125,125,0.15)]">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority
          sizes="(max-width: 800px) 100vw, 800px"
          className="object-cover"
        />
      </div>

      {/* Pending Notice if marked */}
      {post.isPending && (
        <div className="mb-8">
          <PendingNotice
            label="Đang chờ bổ sung thông tin"
            note="(Chờ bổ sung báo cáo / nghiên cứu sau theo tài liệu gốc)"
          />
        </div>
      )}

      {/* Content Body */}
      <div className="space-y-6 text-base sm:text-lg text-[#1c1917]/85 font-light leading-relaxed">
        {post.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
