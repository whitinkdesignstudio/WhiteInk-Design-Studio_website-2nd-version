"use client";

import React from "react";
import Link from "next/link";
import Image from "@/components/Image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Quote } from "lucide-react";
import { CaseStudyDetail } from "@/data/work";

export default function CaseStudyContent({
  project,
  related,
}: {
  project: CaseStudyDetail;
  related: CaseStudyDetail[];
}) {
  return (
    <>
      {/* 1. Header: Hero Image + Fact Strip */}
      <section className="hero-ambient-bg pt-28 sm:pt-36 pb-14 sm:pb-20 border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9 space-y-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#5e5245] hover:text-[#24180f] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#c29438]" />
            Back to all work
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 max-w-4xl"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
              {project.industry} Case Study
            </span>
            <h1 className="text-[clamp(30px,4vw,54px)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#181410]">
              {project.client}: {project.resultHeadline}
            </h1>
            <p className="text-base sm:text-lg text-[#5e5245] leading-relaxed max-w-2xl">
              {project.summary}
            </p>
          </motion.div>

          {/* Fact Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-2xl bg-white border border-[#e6dfd3] p-5 sm:p-6 shadow-[0_12px_36px_-18px_rgba(36,24,15,0.1)]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5e5245]">
                Client
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#181410] mt-1">
                {project.client}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5e5245]">
                Industry
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#181410] mt-1">
                {project.industry}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5e5245]">
                Services
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#181410] mt-1">
                {project.services.join(", ")}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5e5245]">
                Duration
              </p>
              <p className="text-sm sm:text-base font-extrabold text-[#c29438] mt-1">
                {project.duration}
              </p>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative aspect-[16/9] max-h-[580px] w-full rounded-3xl overflow-hidden bg-[#f7f4ec] border border-[#e6dfd3] shadow-[0_24px_60px_-20px_rgba(36,24,15,0.14)]">
            <Image
              src={project.image}
              alt={`${project.client} case study showcase`}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. Challenge & 3. What We Did */}
      <section className="py-16 sm:py-24 bg-[#fbfaf6] border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* The Challenge */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
              01 • Context
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181410]">
              The challenge
            </h2>
            <p className="text-base text-[#5e5245] leading-relaxed">
              {project.challenge}
            </p>
          </div>

          {/* What We Did */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#e6dfd3] p-7 sm:p-9 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
                02 • Execution
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#181410] mt-1">
                What we did
              </h2>
            </div>

            <ul className="space-y-4">
              {project.whatWeDid.map((step) => (
                <li key={step} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#c29438] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#181410] leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ul>

            {/* Keyword-anchored internal links to service pages (per SEO Tip) */}
            <div className="pt-4 border-t border-[#e6dfd3] flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5e5245]">
                Related services:
              </span>
              {project.serviceLinks.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  title={svc.anchorText}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#fdfaf3] border border-[#e6dfd3] hover:border-[#c29438] text-xs font-bold text-[#24180f] transition-colors"
                >
                  {svc.anchorText}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#c29438]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Results (3 Stat Cards) */}
      <section className="py-16 sm:py-20 bg-[#fdfaf3] border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9 space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
              03 • Impact
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#181410]">
              Results
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.results.map((res, idx) => (
              <motion.div
                key={res.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-2xl bg-white border border-[#e6dfd3] p-7 shadow-[0_10px_28px_-16px_rgba(36,24,15,0.1)]"
              >
                <p className="text-[clamp(32px,3.6vw,48px)] font-extrabold text-[#c29438] leading-none">
                  {res.metric}
                </p>
                <p className="text-sm sm:text-base font-bold text-[#181410] mt-3">
                  {res.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonial */}
      <section className="py-16 sm:py-20 bg-[#fbfaf6] border-b border-[#e6dfd3]">
        <div className="max-w-[980px] mx-auto px-5 sm:px-9">
          <div className="rounded-3xl bg-white border border-[#e6dfd3] p-8 sm:p-12 shadow-[0_20px_50px_-24px_rgba(36,24,15,0.12)] space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
                What {project.client} says
              </h2>
              <Quote className="w-8 h-8 text-[#c29438]/30" />
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-[#181410] leading-snug">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <p className="text-sm font-bold text-[#5e5245]">
              — {project.testimonial.author}, {project.testimonial.role}
            </p>
          </div>
        </div>
      </section>

      {/* 6. Similar Projects + CTA */}
      <section className="py-16 sm:py-24 bg-[#fbfaf6] border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
                Keep Exploring
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#181410] mt-1">
                Similar projects
              </h2>
            </div>
            <Link
              href="/contact"
              className="bg-[#24180f] hover:bg-[#160e08] text-white font-bold text-sm px-6 py-3.5 rounded-full inline-flex items-center gap-2 self-start sm:self-auto transition-all"
            >
              LET&apos;S INK IT!
              <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group rounded-3xl overflow-hidden bg-white border border-[#e6dfd3] hover:border-[#c29438]/70 shadow-[0_12px_36px_-18px_rgba(36,24,15,0.1)] transition-all"
              >
                <div className="relative aspect-[16/9] bg-[#f7f4ec] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.client} case study`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#c29438]">
                    {item.industry}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#181410] group-hover:text-[#c29438] transition-colors">
                    {item.client}
                  </h3>
                  <p className="text-sm text-[#5e5245]">{item.resultHeadline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
