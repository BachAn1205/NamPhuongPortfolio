"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin, CheckCircle2 } from "lucide-react";
import PendingNotice from "@/components/PendingNotice";
import { personalProfile } from "@/data/portfolio";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Academic / Research Collaboration",
    message: "",
  });

  return (
    <div className="max-w-4xl mx-auto px-6 sm:px-12 py-16">
      {/* Back to Home */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs font-mono text-[#78716c] hover:text-[#d87d7d] transition-colors mb-12 font-medium"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Overview</span>
      </Link>

      {/* Main Contact Container */}
      <div className="p-8 sm:p-14 rounded-3xl border border-[#d87d7d]/20 bg-gradient-to-b from-white to-[#fcf6f3] shadow-xl space-y-10">
        <div className="space-y-3 text-center sm:text-left">
          <div className="text-xs font-mono text-[#d87d7d] font-semibold uppercase tracking-wider">
            Inquiries &amp; Collaborations
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold text-[#1c1917] tracking-tight">
            Get in Touch
          </h1>
          <p className="text-base text-[#78716c] font-light max-w-xl">
            Connecting for academic dialogues, peer education initiatives, or artistic and musical collaborations.
          </p>
        </div>

        {/* Quick Contact & CV Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-white border border-[#d87d7d]/20 shadow-xs space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#78716c]">
              Location &amp; Direct Mail
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#78716c]">
              <MapPin className="w-3.5 h-3.5 text-[#d87d7d]" />
              <span>{personalProfile.location}</span>
            </div>
            <PendingNotice
              compact={true}
              label="Email: Đang chờ bổ sung thông tin"
            />
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#d87d7d]/20 shadow-xs space-y-3 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#78716c]">
                Curriculum Vitae (PDF)
              </div>
              <div className="text-xs text-[#78716c] font-light mt-1">
                Full Academic Transcript &amp; Experience Summary
              </div>
            </div>
            <PendingNotice
              compact={true}
              label="CV PDF: Đang chờ bổ sung thông tin"
            />
          </div>
        </div>

        {/* Message Form */}
        {formSubmitted ? (
          <div className="p-8 rounded-2xl bg-[#d87d7d]/10 border border-[#d87d7d]/30 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#d87d7d] mx-auto" />
            <h2 className="text-xl font-semibold text-[#1c1917]">
              Thank you! Message received.
            </h2>
            <p className="text-sm text-[#78716c]">
              Nam Phương will review your message and reply as soon as possible.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setFormSubmitted(true);
            }}
            className="space-y-6 text-base sm:text-lg font-light text-[#1c1917] leading-loose pt-4 border-t border-[#d87d7d]/15"
          >
            <div className="space-y-4">
              <p>
                My name is{" "}
                <input
                  type="text"
                  required
                  placeholder="your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border-b-2 border-[#d87d7d] bg-transparent px-2 py-0.5 text-[#1c1917] placeholder-[#1c1917]/30 focus:outline-none focus:border-[#c46d77] transition-colors"
                />
                , my email address is{" "}
                <input
                  type="email"
                  required
                  placeholder="email@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="border-b-2 border-[#d87d7d] bg-transparent px-2 py-0.5 text-[#1c1917] placeholder-[#1c1917]/30 focus:outline-none focus:border-[#c46d77] transition-colors"
                />
                .
              </p>

              <p>
                I am reaching out regarding{" "}
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="border-b-2 border-[#d87d7d] bg-white px-2 py-1 text-[#1c1917] focus:outline-none cursor-pointer rounded-t text-sm sm:text-base"
                >
                  <option value="Academic / Research Collaboration">
                    Academic / Research Collaboration
                  </option>
                  <option value="Community Education / Tutoring">
                    Community Education &amp; Mentorship
                  </option>
                  <option value="Artistic / Musical Project">
                    Artistic &amp; Theatrical Project
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
                .
              </p>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#78716c] mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Share your thoughts, project proposal, or inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-[#d87d7d]/20 rounded-2xl bg-white p-4 text-sm sm:text-base text-[#1c1917] placeholder-[#1c1917]/30 focus:outline-none focus:border-[#d87d7d] transition-colors shadow-inner"
                />
              </div>
            </div>

            <div className="pt-2 text-center sm:text-left">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#d87d7d] hover:bg-[#c46d77] text-white font-semibold px-8 py-3.5 rounded-full transition-all text-sm shadow-[0_4px_16px_rgba(216,125,125,0.35)]"
              >
                <span>Send Message</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
