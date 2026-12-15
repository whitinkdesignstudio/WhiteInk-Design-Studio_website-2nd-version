"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/home";

const INDUSTRY_DETAILS = [
  {
    watermark: "D2C Brands",
    pills: [
      "WellScience",
      "Devikrupa Kidswear",
      "Wand Fragrance",
      "Vioniq",
      "Shopify Stores",
      "Performance Ads",
    ],
  },
  {
    watermark: "Healthcare",
    pills: [
      "Dishant Ayurvedic",
      "Hevert India",
      "Dr. Reckeweg & Co.",
      "Felke Remedies",
      "Compliant Packaging",
      "Doctor Meets",
    ],
  },
  {
    watermark: "Clinics",
    pills: [
      "Dr. Harshil Shah",
      "Setu CDC",
      "Local SEO",
      "Google Reviews",
      "Appointment Flows",
      "Corporate Shoots",
    ],
  },
  {
    watermark: "FMCG",
    pills: [
      "Gut Too Good",
      "Quick-Commerce Packs",
      "FSSAI Labelling",
      "Dealer Portals",
      "Print & Cartons",
      "Product Shoots",
    ],
  },
  {
    watermark: "Real Estate",
    pills: [
      "Lead-Gen Campaigns",
      "Brochure Printing",
      "CRM Pipelines",
      "Project Launches",
      "Brand Films",
      "WhatsApp Automation",
    ],
  },
  {
    watermark: "Education",
    pills: [
      "Brand Identity",
      "Admissions Marketing",
      "Student Portals",
      "Corporate Videos",
      "SEO Content",
      "Event Management",
    ],
  },
];

function StackedIndustryCard({
  ind,
  index,
  total,
  progress,
}: {
  ind: (typeof INDUSTRIES)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const details = INDUSTRY_DETAILS[index] || INDUSTRY_DETAILS[0];

  // Segment of scroll dedicated to this card entering from bottom
  const step = 1 / total;
  const enterStart = Math.max(0, (index - 0.85) * step);
  const enterEnd = index * step;
  const exitStart = (index + 0.25) * step;
  const exitEnd = Math.min(1, (index + 1.15) * step);

  // Card 0 starts at y=0; subsequent cards slide smoothly up from bottom (100% -> 0%)
  const y = useTransform(
    progress,
    index === 0 ? [0, 1] : [enterStart, enterEnd],
    index === 0 ? ["0%", "0%"] : ["105%", "0%"]
  );

  // Subtle depth scale-down as next card stacks on top
  const scale = useTransform(
    progress,
    index === total - 1 ? [0, 1] : [exitStart, exitEnd],
    index === total - 1 ? [1, 1] : [1, 0.94]
  );

  const opacity = useTransform(
    progress,
    index === total - 1 ? [0, 1] : [exitStart, exitEnd],
    index === total - 1 ? [1, 1] : [1, 0.45]
  );

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity,
        zIndex: 10 + index,
      }}
      className="absolute inset-0 rounded-[28px] bg-[#fbfaf6] border border-[#e6dfd3] p-6 sm:p-10 flex flex-col justify-between shadow-[0_20px_50px_-20px_rgba(36,24,15,0.12)] overflow-hidden"
    >
      {/* Top Row: Eyebrow Number + Count + Link */}
      <div className="flex items-center justify-between gap-4 relative z-10">
        <div className="inline-flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-full bg-[#24180f] text-[#c29438] text-xs font-extrabold flex items-center justify-center">
            0{index + 1}
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-[#c29438]">
            {ind.count}
          </span>
        </div>

        <Link
          href={`/work?industry=${ind.slug}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#e6dfd3] hover:border-[#c29438] text-xs font-bold text-[#181410] transition-colors"
        >
          View {ind.name} work
          <ArrowUpRight className="w-3.5 h-3.5 text-[#c29438]" />
        </Link>
      </div>

      {/* Middle: Giant Watermark + Bold Heading + Client/Service Pills */}
      <div className="relative my-auto py-4 text-center space-y-5 z-10">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-[clamp(44px,8vw,112px)] font-extrabold tracking-tight text-[#c29438]/[0.09] leading-none whitespace-nowrap overflow-hidden"
        >
          {details.watermark}
        </div>

        <h3 className="relative text-[clamp(26px,3.8vw,48px)] font-extrabold tracking-[-0.025em] text-[#181410] leading-tight">
          {ind.name}
        </h3>

        <div className="relative flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
          {details.pills.map((pill) => (
            <Link
              key={pill}
              href={`/work?industry=${ind.slug}`}
              className="px-3.5 py-1.5 rounded-full bg-white/95 border border-[#e6dfd3] hover:border-[#c29438] hover:bg-[#fdfaf3] text-xs sm:text-[13px] font-semibold text-[#181410] transition-colors shadow-xs"
            >
              {pill}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom: Description + Golden Glow Bar */}
      <div className="relative z-10 text-center space-y-3">
        <p className="text-xs sm:text-sm font-medium text-[#5e5245] max-w-xl mx-auto">
          {ind.highlight}
        </p>
        <div
          aria-hidden="true"
          className="mx-auto w-32 h-[3px] rounded-full bg-gradient-to-r from-transparent via-[#c29438] to-transparent opacity-70"
        />
      </div>
    </motion.div>
  );
}

export default function IndustriesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="industries"
      ref={sectionRef}
      className="relative w-full h-[380vh] bg-[#fbfaf6] border-b border-[#e6dfd3] overflow-clip"
    >
      {/* Sticky Viewport Matching Zip "Industries We Build For" */}
      <div className="sticky top-0 w-full h-[100svh] min-h-[620px] flex flex-col justify-center py-8 overflow-hidden bg-[#fbfaf6]">
        {/* Radial Golden Dot Background (from Zip) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(rgba(194, 148, 56, 0.3) 1.2px, transparent 1.2px)",
            backgroundSize: "26px 26px",
            maskImage:
              "linear-gradient(to right, #000 0%, transparent 32%, transparent 68%, #000 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, #000 0%, transparent 32%, transparent 68%, #000 100%)",
          }}
        />

        {/* Ambient Gold Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] rounded-full bg-[#c29438]/10 blur-[130px]"
        />

        <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-9">
          {/* Header (Heading Left, Subheading Right on 1 Line) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8 mb-6 sm:mb-8">
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
              Industries we know well
            </h2>
            <p className="text-xs sm:text-sm font-medium text-[#5e5245] lg:text-right lg:max-w-md shrink-0">
              Deep category experience across D2C, healthcare &amp; ayurveda, clinics, FMCG, real estate, and education.
            </p>
          </div>

          {/* Unified Stacked Card Stage */}
          <div className="relative w-full h-[380px] sm:h-[430px] rounded-[28px] overflow-hidden border border-[#e6dfd3] shadow-[0_22px_64px_rgba(194,148,56,0.1),0_4px_16px_rgba(36,24,15,0.04)] bg-[#fbfaf6]">
            {INDUSTRIES.map((ind, idx) => (
              <StackedIndustryCard
                key={ind.slug}
                ind={ind}
                index={idx}
                total={INDUSTRIES.length}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
