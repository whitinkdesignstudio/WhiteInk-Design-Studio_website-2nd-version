"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Gauge,
  Share2,
  Lock,
  Megaphone,
  MessageCircle,
  Palette,
  Search,
  Star,
} from "lucide-react";
import { SITE_META } from "@/data/home";

const CHECKLIST_ITEMS = [
  {
    title: "Website speed and SEO",
    description:
      "Mobile PageSpeed, Core Web Vitals, broken links, heading hierarchy, and Google indexability.",
    icon: Gauge,
  },
  {
    title: "Social profile",
    description:
      "Bio clarity, feed visual consistency, reels hook quality, highlights, and conversion links.",
    icon: Share2,
  },
  {
    title: "Google reviews",
    description:
      "Google Business Profile completeness, star rating vs local competitors, and review response rate.",
    icon: Star,
  },
  {
    title: "Ads setup",
    description:
      "Meta Pixel, GA4 conversion tracking, landing page match, and wasted ad spend opportunities.",
    icon: Megaphone,
  },
  {
    title: "Brand consistency",
    description:
      "Logo usage, typography, colour harmony, messaging clarity, and trust signals across touchpoints.",
    icon: Palette,
  },
];

const GOALS = [
  "Get more leads & enquiries",
  "Increase D2C / e-commerce sales",
  "Improve Google ranking (SEO)",
  "Fix social media & brand look",
  "Audit ad spend & ROAS",
];

export default function FreeAuditContent() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [instagramHandle, setInstagramHandle] = useState("");
  const [goal, setGoal] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappAuditText = encodeURIComponent(
    `Hi White Ink! I'd like a Free Brand & Marketing Audit.\nName: ${
      name || "-"
    }\nPhone: ${phone || "-"}\nWebsite: ${website || "-"}\nInstagram: ${
      instagramHandle || "-"
    }\nMain Goal: ${goal || "-"}`
  );

  return (
    <>
      {/* 1. Hero + Form Above Fold */}
      <section className="hero-ambient-bg pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fdfaf3] border border-[#e6dfd3]">
              <span className="w-2 h-2 rounded-full bg-[#c29438]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#5e5245]">
                Free Digital Marketing Audit for Your Brand
              </span>
            </div>

            <h1 className="text-[clamp(32px,4.1vw,54px)] font-extrabold leading-[1.07] tracking-[-0.03em] text-[#181410]">
              Get a free audit of your brand&apos;s online presence
            </h1>

            <p className="text-base sm:text-lg text-[#5e5245] leading-relaxed">
              Website, social, Google profile and ads reviewed by our senior team; custom report delivered in{" "}
              <span className="font-bold text-[#181410]">48 hours</span>, with zero obligation.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 max-w-md">
              <div className="rounded-2xl bg-white border border-[#e6dfd3] p-4">
                <p className="text-xl font-extrabold text-[#c29438]">48 hrs</p>
                <p className="text-xs font-semibold text-[#5e5245] mt-0.5">
                  Report turnaround
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-[#e6dfd3] p-4">
                <p className="text-xl font-extrabold text-[#181410]">100% Free</p>
                <p className="text-xs font-semibold text-[#5e5245] mt-0.5">
                  No obligation call
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Form Above Fold */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            id="audit-form"
            className="lg:col-span-6"
          >
            <div className="rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(36,24,15,0.14)]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#fdfaf3] border border-[#c29438] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-[#c29438]" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#181410]">
                    Audit request received!
                  </h2>
                  <p className="text-sm text-[#5e5245] max-w-md mx-auto">
                    We&apos;re reviewing {website || instagramHandle || "your brand"} and will send your audit report within 48 hours.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${whatsappAuditText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#24180f] text-white text-sm font-bold"
                    >
                      <MessageCircle className="w-4 h-4 text-[#c29438]" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3 rounded-full border border-[#e6dfd3] text-sm font-semibold text-[#5e5245] cursor-pointer"
                    >
                      Submit another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="mb-2">
                    <h2 className="text-xl font-extrabold text-[#181410]">
                      Request your free audit
                    </h2>
                    <p className="text-xs text-[#5e5245] mt-0.5">
                      Takes 30 seconds. Sent directly to our strategy team.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Riya Mehta"
                        className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                        Website URL
                      </label>
                      <input
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://yourbrand.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                        Instagram Handle
                      </label>
                      <input
                        type="text"
                        value={instagramHandle}
                        onChange={(e) => setInstagramHandle(e.target.value)}
                        placeholder="@yourbrand"
                        className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                      Main Goal *
                    </label>
                    <select
                      required
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                    >
                      <option value="">Select your main goal</option>
                      {GOALS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#24180f] hover:bg-[#160e08] text-white font-bold text-sm sm:text-[15px] py-4 rounded-full inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    Get my free audit
                    <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. What We Check */}
      <section className="py-16 sm:py-24 bg-[#fbfaf6] border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
              5-Point Brand &amp; Growth Check
            </span>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold text-[#181410]">
              What we check
            </h2>
            <p className="text-sm sm:text-base text-[#5e5245]">
              Every audit is reviewed manually by our strategists—not a generic automated PDF.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CHECKLIST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-2xl bg-white border border-[#e6dfd3] hover:border-[#c29438] p-6 space-y-3 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#fdfaf3] border border-[#e6dfd3] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#c29438]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#181410]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5e5245] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Sample Report Preview (Blurred Sample Pages) */}
      <section className="py-16 sm:py-24 bg-[#fdfaf3] border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
              Is It Worth It?
            </span>
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold text-[#181410]">
              See a sample report
            </h2>
            <p className="text-sm sm:text-base text-[#5e5245] leading-relaxed">
              You receive a clear, prioritised action plan with quick wins you can fix this week—whether you work with us or not.
            </p>
            <a
              href="#audit-form"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#24180f] text-white text-sm font-bold hover:bg-[#160e08] transition-colors"
            >
              Get my free audit
              <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
            </a>
          </div>

          {/* Blurred Sample Report Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(36,24,15,0.12)] relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#e6dfd3] pb-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <Search className="w-4 h-4 text-[#c29438]" />
                  <span className="text-sm font-extrabold text-[#181410]">
                    White Ink Brand &amp; Digital Audit — Sample
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#fdfaf3] border border-[#e6dfd3] text-[#c29438]">
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                <div className="rounded-2xl bg-[#fbfaf6] border border-[#e6dfd3] p-4">
                  <p className="text-xs font-bold text-[#5e5245]">Website &amp; SEO</p>
                  <p className="text-2xl font-extrabold text-[#181410] mt-1">
                    64 / 100
                  </p>
                  <p className="text-[11px] text-[#8c6216] font-semibold mt-1">
                    3 high-impact fixes found
                  </p>
                </div>
                <div className="rounded-2xl bg-[#fbfaf6] border border-[#e6dfd3] p-4">
                  <p className="text-xs font-bold text-[#5e5245]">Google Profile</p>
                  <p className="text-2xl font-extrabold text-[#181410] mt-1">
                    4.2 ★
                  </p>
                  <p className="text-[11px] text-[#8c6216] font-semibold mt-1">
                    Missing category keywords
                  </p>
                </div>
                <div className="rounded-2xl bg-[#fbfaf6] border border-[#e6dfd3] p-4">
                  <p className="text-xs font-bold text-[#5e5245]">Ads &amp; Tracking</p>
                  <p className="text-2xl font-extrabold text-[#181410] mt-1">
                    Partial
                  </p>
                  <p className="text-[11px] text-[#8c6216] font-semibold mt-1">
                    CAPI event gap detected
                  </p>
                </div>
              </div>

              {/* Blurred Action Plan Lines */}
              <div className="space-y-3 select-none blur-[3px] opacity-70 pointer-events-none">
                <div className="h-4 bg-[#f4efe4] rounded w-3/4" />
                <div className="h-4 bg-[#f4efe4] rounded w-full" />
                <div className="h-4 bg-[#f4efe4] rounded w-5/6" />
                <div className="h-4 bg-[#f4efe4] rounded w-2/3" />
              </div>

              <div className="mt-5 pt-4 border-t border-[#e6dfd3] flex items-center justify-between text-xs font-semibold text-[#5e5245]">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#c29438]" />
                  Full 6-page PDF customised for your brand
                </span>
                <span className="text-[#c29438] font-bold">Delivered in 48h</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
