"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import VanteRibbonHero from "@/components/VanteRibbonHero";

export default function WorkPortfolioClient() {
  return (
    <>
      {/* Single Scroll-Driven 3D Ribbon Showcase -> Settles into All Projects Grid */}
      <VanteRibbonHero />

      {/* Final CTA Banner */}
      <section className="py-16 sm:py-20 hero-ambient-bg border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
          <div className="rounded-3xl bg-white border border-[#e6dfd3] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_24px_60px_-20px_rgba(36,24,15,0.12)]">
            <div className="space-y-2">
              <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold text-[#181410]">
                Want results like these?
              </h2>
              <p className="text-sm sm:text-base text-[#5e5245]">
                Share your goals and get a tailored scope, timeline, and fixed quote within 24 hours.
              </p>
            </div>

            <Link
              href="/contact"
              className="bg-[#24180f] hover:bg-[#160e08] text-white font-bold text-sm sm:text-[15px] px-7 py-4 rounded-full inline-flex items-center gap-2 self-start lg:self-auto shrink-0 transition-all"
            >
              LET&apos;S INK IT!
              <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
