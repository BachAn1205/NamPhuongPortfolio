import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BlogCard from "@/components/BlogCard";
import { posts } from "@/data/posts";
import PendingNotice from "@/components/PendingNotice";

export const metadata: Metadata = {
  title: "Research & Essays — Đỗ Vũ Nam Phương",
  description: "Essays and inquiries in historical memory, youth education, and social sciences.",
};

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-12 py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-mono text-[#78716c] hover:text-[#d87d7d] transition-colors mb-12 font-medium"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to home</span>
      </Link>

      <div className="space-y-4 mb-12">
        <h1 className="text-4xl sm:text-6xl font-semibold text-[#1c1917] tracking-tight">
          Research &amp; Essays
        </h1>
        <p className="text-base text-[#78716c] font-light leading-relaxed">
          Inquiries into historical memory, urban routines of Hanoi, and peer education frameworks.
        </p>
      </div>

      <div className="mb-8">
        <PendingNotice
          label="Đang chờ bổ sung thông tin"
          note="(Chờ bổ sung báo cáo / nghiên cứu sau theo tài liệu gốc)"
        />
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
