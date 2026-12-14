"use client";

import React, { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Compass,
  FileText,
  Layers,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { PROCESS_STEPS } from "@/data/home";

const STEP_ICONS = [Compass, FileText, Layers, ShieldCheck, Rocket];

interface NodeConfig {
  top: string;
  left: string;
  align: "left" | "right";
  threshold: number;
}

const NODE_POSITIONS: NodeConfig[] = [
  { top: "17.03%", left: "73%", align: "right", threshold: 0.14 },
  { top: "35.87%", left: "23%", align: "left", threshold: 0.34 },
  { top: "55.07%", left: "75%", align: "right", threshold: 0.54 },
  { top: "73.91%", left: "23%", align: "left", threshold: 0.74 },
  { top: "90.94%", left: "72%", align: "right", threshold: 0.9 },
];

function ProcessStepNode({
  step,
  index,
  config,
  progress,
}: {
  step: (typeof PROCESS_STEPS)[number];
  index: number;
  config: NodeConfig;
  progress: MotionValue<number>;
}) {
  const Icon = STEP_ICONS[index % STEP_ICONS.length];
  const isLeft = config.align === "left";
  const t = config.threshold;

  // 1. Icon appears ONLY after the golden line reaches threshold `t`
  const iconOpacity = useTransform(progress, [t, t + 0.035], [0, 1]);
  const iconScale = useTransform(
    progress,
    [t, t + 0.025, t + 0.045],
    [0.35, 1.12, 1]
  );

  // 2. Content emerges out from the icon right AFTER icon pops in
  const contentOpacity = useTransform(progress, [t + 0.03, t + 0.075], [0, 1]);
  const contentX = useTransform(
    progress,
    [t + 0.03, t + 0.075],
    [isLeft ? 28 : -28, 0]
  );
  const contentScale = useTransform(progress, [t + 0.03, t + 0.075], [0.92, 1]);

  return (
    <div
      style={{ top: config.top, left: config.left }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
    >
      {/* Light-Theme Icon Centered Directly ON the Golden Line */}
      <motion.div
        style={{ opacity: iconOpacity, scale: iconScale }}
        className="w-20 h-20 rounded-3xl bg-white border-2 border-[#c29438] shadow-[0_14px_36px_-8px_rgba(194,148,56,0.45)] flex items-center justify-center relative z-20"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#fdfaf3] border border-[#e6dfd3] flex items-center justify-center">
          <Icon className="w-8 h-8 text-[#c29438]" strokeWidth={2.2} />
        </div>
      </motion.div>

      {/* Content Anchored Cleanly to Left or Right of the Icon (Never Overlaps the Line) */}
      <motion.div
        style={{
          opacity: contentOpacity,
          x: contentX,
          scale: contentScale,
        }}
        className={`absolute top-1/2 -translate-y-1/2 w-[260px] xl:w-[300px] ${
          isLeft
            ? "right-full mr-6 text-right"
            : "left-full ml-6 text-left"
        }`}
      >
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#c29438]">
          {step.step}
        </span>
        <h3 className="text-2xl xl:text-[26px] font-extrabold text-[#181410] leading-tight mt-0.5">
          {step.title}
        </h3>
        <p className="text-sm text-[#5e5245] leading-relaxed mt-1.5">
          {step.description}
        </p>
      </motion.div>
    </div>
  );
}

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 85%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative bg-[#fbfaf6] border-b border-[#e6dfd3] overflow-hidden"
    >
      {/* Desktop: Long Winding Journey Emerging Directly From Section Top */}
      <div className="hidden lg:block relative max-w-[1380px] mx-auto px-9 h-[1380px]">
        {/* Top-Left Header + Button (Matches Reference Image) */}
        <div className="relative z-20 pt-16 max-w-md space-y-4">
          <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
            How we work with every client
          </h2>
          <p className="text-sm sm:text-base text-[#5e5245] leading-relaxed">
            One team from the first call to launch day. Clear steps, zero surprises.
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#24180f] hover:bg-[#160e08] text-white text-sm font-bold transition-all shadow-[0_10px_24px_-10px_rgba(36,24,15,0.4)]"
            >
              Book a free consultation
              <ArrowRight className="w-4 h-4 text-[#c29438]" />
            </a>
          </div>
        </div>

        {/* Full-Height Winding SVG Path Starting at y = 0 (Very Top of Section) */}
        <svg
          viewBox="0 0 1000 1380"
          fill="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle background guide */}
          <path
            d="M 520 0 C 660 80, 770 155, 730 235 C 680 335, 230 330, 230 495 C 230 620, 480 575, 455 645 C 430 710, 750 645, 750 760 C 750 885, 230 855, 230 1020 C 230 1160, 660 1125, 720 1255 C 745 1310, 620 1350, 500 1375"
            stroke="#e6dfd3"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Scroll-Drawn Glowing Gold Path */}
          <motion.path
            d="M 520 0 C 660 80, 770 155, 730 235 C 680 335, 230 330, 230 495 C 230 620, 480 575, 455 645 C 430 710, 750 645, 750 760 C 750 885, 230 855, 230 1020 C 230 1160, 660 1125, 720 1255 C 745 1310, 620 1350, 500 1375"
            stroke="#c29438"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#gold-glow)"
            style={{ pathLength }}
          />
        </svg>

        {/* 5 Sequential Line -> Icon -> Content Nodes */}
        {PROCESS_STEPS.map((step, idx) => (
          <ProcessStepNode
            key={step.step}
            step={step}
            index={idx}
            config={NODE_POSITIONS[idx]}
            progress={scrollYProgress}
          />
        ))}
      </div>

      {/* Mobile / Tablet Vertical Journey */}
      <div className="lg:hidden max-w-[1380px] mx-auto px-5 sm:px-9 py-16 space-y-10">
        <div className="space-y-4">
          <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
            How we work with every client
          </h2>
          <p className="text-sm text-[#5e5245] leading-relaxed">
            One team from the first call to launch day. Clear steps, zero surprises.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#24180f] text-white text-sm font-bold"
          >
            Book a free consultation
            <ArrowRight className="w-4 h-4 text-[#c29438]" />
          </a>
        </div>

        <div className="relative pl-10 space-y-7 before:content-[''] before:absolute before:left-4 before:top-2 before:bottom-2 before:w-[3px] before:bg-gradient-to-b before:from-[#c29438] before:via-[#c29438]/60 before:to-[#e6dfd3]">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="relative rounded-2xl bg-white border border-[#e6dfd3] p-6 shadow-[0_12px_30px_-14px_rgba(36,24,15,0.1)]"
              >
                <span className="absolute -left-[42px] top-5 w-10 h-10 rounded-xl bg-white border-2 border-[#c29438] flex items-center justify-center shadow-sm">
                  <Icon className="w-5 h-5 text-[#c29438]" />
                </span>
                <span className="text-xs font-extrabold tracking-widest text-[#c29438]">
                  Step {step.step}
                </span>
                <h3 className="text-xl font-extrabold text-[#181410] mt-1">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5e5245] leading-relaxed mt-1.5">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
