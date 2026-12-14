"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ChevronRight,
  Compass,
  FileText,
  Layers,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import { PROCESS_STEPS } from "@/data/home";

const STEP_ICONS = [Compass, FileText, Layers, ShieldCheck, Rocket];
const LINE_HEIGHTS = [85, 145, 205, 265, 325];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  // Animation timeline (in seconds)
  const headingDuration = 0.45;
  const sprintBaseDelay = 0.45;
  const sprintStepDelay = 0.25;
  const sprintDuration = 0.35;
  const allSprintsDone =
    sprintBaseDelay + (PROCESS_STEPS.length - 1) * sprintStepDelay + sprintDuration; // ~1.80s

  const lineBaseDelay = allSprintsDone + 0.08; // ~1.88s
  const lineStepDelay = 0.42;
  const lineDuration = 0.34;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-16 sm:py-24 bg-[#fbfaf6] text-[#181410] border-b border-[#e6dfd3] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
        {/* 1. Header with Fade-In Animation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: headingDuration, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl space-y-3 mb-10 lg:mb-4"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c29438]">
            <span className="w-2 h-2 rounded-full bg-[#c29438] shadow-[0_0_8px_rgba(194,148,56,0.7)]" />
            Our Process
          </div>

          <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
            How we work with every client
          </h2>

          <p className="text-sm sm:text-base text-[#5e5245] leading-relaxed">
            One team from the first call to launch day. Clear steps, zero surprises.
          </p>
        </motion.div>

        {/* Desktop: Staircase Sprint Timeline (Matches Reference Image) */}
        <div className="hidden lg:grid grid-cols-5 items-end gap-4 pt-6 pb-4">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            const lineHeight = LINE_HEIGHTS[idx] ?? 85 + idx * 60;

            const sprintDelay = sprintBaseDelay + idx * sprintStepDelay;
            const lineDelay = lineBaseDelay + idx * lineStepDelay;
            const contentDelay = lineDelay + lineDuration;

            return (
              <div
                key={step.step}
                style={{ zIndex: PROCESS_STEPS.length - idx }}
                className="relative flex flex-col items-center"
              >
                {/* Rising Line + Dot + Content Stack */}
                <div className="w-full flex flex-col items-center">
                  {/* 4. Content (Appears right after its line & dot finish) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                    }
                    transition={{
                      duration: 0.32,
                      delay: contentDelay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-center px-2 mb-3.5 max-w-[230px]"
                  >
                    <h3 className="text-lg xl:text-xl font-extrabold text-[#181410] leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#5e5245] leading-relaxed mt-1.5">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* 3. Dot + Rising Vertical Line */}
                  <div
                    style={{ height: `${lineHeight}px` }}
                    className="relative flex flex-col items-center justify-end"
                  >
                    {/* Ringed Dot at the Top of the Line */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={
                        isInView
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0 }
                      }
                      transition={{
                        duration: 0.22,
                        delay: lineDelay + lineDuration * 0.72,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="w-4 h-4 rounded-full bg-white border-[3.5px] border-[#c29438] shadow-[0_0_12px_rgba(194,148,56,0.45)] z-10 -mb-0.5 shrink-0"
                    />

                    {/* Vertical Gradient Line Growing Upward From Sprint Pill */}
                    <motion.div
                      initial={{ scaleY: 0, opacity: 0 }}
                      animate={
                        isInView
                          ? { scaleY: 1, opacity: 1 }
                          : { scaleY: 0, opacity: 0 }
                      }
                      transition={{
                        duration: lineDuration,
                        delay: lineDelay,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ transformOrigin: "bottom" }}
                      className="w-[2.5px] flex-1 bg-gradient-to-t from-transparent via-[#c29438]/65 to-[#c29438]"
                    />
                  </div>
                </div>

                {/* 2. Sprint Pill + Connector Chevrons */}
                <div className="relative w-full flex items-center justify-center mt-1">
                  {/* Connector Chevrons (>>>) between Sprint i and Sprint i+1 */}
                  {idx < PROCESS_STEPS.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={
                        isInView
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -10 }
                      }
                      transition={{
                        duration: 0.25,
                        delay: sprintDelay + sprintStepDelay * 0.7,
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[calc(50%+78px)] xl:left-[calc(50%+86px)] flex items-center -space-x-2 text-[#d8cfc1]"
                    >
                      <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
                      <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
                      <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
                    </motion.div>
                  )}

                  {/* Sprint Pill: Sprint 1 fades in, Sprints 2..5 emerge from behind previous sprint */}
                  <motion.div
                    initial={
                      idx === 0
                        ? { opacity: 0, scale: 0.92 }
                        : { opacity: 0, x: -110, scale: 0.9 }
                    }
                    animate={
                      isInView
                        ? { opacity: 1, x: 0, scale: 1 }
                        : idx === 0
                        ? { opacity: 0, scale: 0.92 }
                        : { opacity: 0, x: -110, scale: 0.9 }
                    }
                    transition={{
                      duration: sprintDuration,
                      delay: sprintDelay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative z-20 inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-white border border-[#e6dfd3] shadow-[0_10px_28px_-12px_rgba(36,24,15,0.16)]"
                  >
                    <span className="text-sm font-extrabold text-[#181410] whitespace-nowrap">
                      Sprint {idx + 1}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-[#c29438] text-[#181410] flex items-center justify-center shadow-sm">
                      <Icon className="w-4 h-4" strokeWidth={2.3} />
                    </span>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Compact Sequential Sprint List */}
        <div className="lg:hidden space-y-6">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            const delay = 0.25 + idx * 0.14;

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{
                  duration: 0.4,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#e6dfd3] shadow-[0_8px_24px_-14px_rgba(36,24,15,0.12)]"
              >
                <div className="inline-flex items-center gap-2 pl-3 pr-1 py-1 rounded-full bg-[#fbfaf6] border border-[#e6dfd3] shrink-0">
                  <span className="text-xs font-extrabold text-[#181410] whitespace-nowrap">
                    Sprint {idx + 1}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#c29438] text-[#181410] flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5" strokeWidth={2.3} />
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-[#181410]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5e5245] leading-relaxed mt-1">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
