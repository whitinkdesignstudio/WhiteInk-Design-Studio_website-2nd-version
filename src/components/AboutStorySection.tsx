"use client";

import React, { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { STORY_MILESTONES } from "@/data/about";

function JourneyChapter({
  chapter,
  index,
  progress,
}: {
  chapter: (typeof STORY_MILESTONES)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  // Each chapter illuminates as the scroll & golden dot pass alongside it
  const start = 0.08 + index * 0.28;
  const peak = start + 0.14;
  const end = start + 0.3;

  const opacity = useTransform(
    progress,
    [start - 0.08, peak, end, end + 0.1],
    [0.2, 1, 1, 0.38]
  );

  return (
    <motion.div style={{ opacity }} className="space-y-4 max-w-xl">
      <h3 className="text-2xl sm:text-4xl font-extrabold leading-[1.16] tracking-[-0.025em] text-[#181410]">
        {chapter.title}
      </h3>
      <p className="text-base sm:text-[19px] leading-relaxed font-medium text-[#5e5245]">
        {chapter.description}
      </p>
    </motion.div>
  );
}

export default function AboutStorySection() {
  const zoomRef = useRef<HTMLDivElement | null>(null);
  const journeyRef = useRef<HTMLDivElement | null>(null);

  // Part 1: "Our Story" Zoom-Through -> "From Fragmented Vendors" Center Fade-In -> Float to Top
  const { scrollYProgress: zoomProgress } = useScroll({
    target: zoomRef,
    offset: ["start start", "end end"],
  });
  const zoomScale = useTransform(zoomProgress, [0, 0.42], [1, 13]);
  const zoomOpacity = useTransform(zoomProgress, [0.22, 0.42], [1, 0]);

  const bridgeOpacity = useTransform(zoomProgress, [0.40, 0.56], [0, 1]);
  const bridgeScale = useTransform(zoomProgress, [0.40, 0.56], [0.94, 1]);
  const bridgeY = useTransform(zoomProgress, [0.58, 0.96], ["0vh", "-34vh"]);

  // Part 2: Natural Vertical Scroll Journey (Line Emerges From Below Heading -> Chapters)
  const { scrollYProgress: journeyProgress } = useScroll({
    target: journeyRef,
    offset: ["start 75%", "end 75%"],
  });

  const mainPathLength = useTransform(journeyProgress, [0, 0.96], [0, 1]);
  const loopsOpacity = useTransform(journeyProgress, [0.32, 0.44], [0, 1]);
  const loopsScale = useTransform(journeyProgress, [0.32, 0.48], [0.85, 1]);
  const splitOpacity = useTransform(journeyProgress, [0.64, 0.76], [0, 1]);
  const splitLength = useTransform(journeyProgress, [0.64, 0.94], [0, 1]);

  const dotY = useTransform(journeyProgress, [0, 0.96], ["2%", "96%"]);

  return (
    <section
      id="story"
      className="relative bg-[#fbfaf6] border-b border-[#e6dfd3] overflow-clip"
    >
      {/* ── MOBILE (< md): Clean Direct Header + Left Vertical Journey Line ── */}
      <div className="md:hidden px-5 py-14 space-y-9">
        <div className="space-y-2.5">
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#c29438]">
            White Ink Design Studio
          </span>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-[#181410]">
            Our Story
          </h2>
          <p className="text-lg font-extrabold leading-[1.2] tracking-[-0.02em] text-[#181410] pt-1">
            From Fragmented Vendors{" "}
            <span className="text-[#c29438]">to One Creative Studio</span>
          </p>
        </div>

        {/* Left Vertical Journey Line + Right Milestone Content */}
        <div className="relative pl-8 space-y-8">
          {/* Continuous Vertical Gold-Tinted Track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#c29438] via-[#c29438]/70 to-[#e6dfd3] rounded-full"
          />

          {STORY_MILESTONES.map((chapter, idx) => (
            <motion.div
              key={chapter.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Journey Node Dot on Left Line */}
              <span
                aria-hidden="true"
                className="absolute -left-8 top-1.5 w-[24px] h-[24px] rounded-full bg-[#fbfaf6] border-2 border-[#c29438] flex items-center justify-center shadow-[0_0_12px_rgba(194,148,56,0.3)]"
              >
                <span className="w-2 h-2 rounded-full bg-[#c29438]" />
              </span>

              <div className="rounded-2xl bg-white/75 border border-[#e6dfd3] p-4 shadow-[0_8px_24px_-12px_rgba(36,24,15,0.08)] space-y-2">
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#c29438]">
                  0{idx + 1}
                </span>
                <h3 className="text-xl font-extrabold leading-[1.2] tracking-[-0.02em] text-[#181410]">
                  {chapter.title}
                </h3>
                <p className="text-[14px] leading-relaxed font-medium text-[#5e5245]">
                  {chapter.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── DESKTOP / TABLET (md+): Original Scroll-Drawn SVG Path + Editorial Reveal ── */}
      <div className="hidden md:block">
      {/* PART 1: "Our Story" Zooms Out -> "From Fragmented Vendors" Appears Centered & Floats to Top */}
      <div ref={zoomRef} className="relative h-[220vh]">
        <div className="sticky top-0 h-[100svh] flex items-center justify-center overflow-hidden bg-[#fbfaf6]">
          {/* 1A: Our Story Zoom-Through */}
          <motion.div
            style={{ scale: zoomScale, opacity: zoomOpacity }}
            className="text-center px-5 pointer-events-none"
          >
            <span className="block text-xs font-extrabold uppercase tracking-[0.22em] text-[#c29438] mb-3">
              White Ink Design Studio
            </span>
            <h2 className="text-[clamp(44px,7.5vw,118px)] font-extrabold leading-none tracking-[-0.04em] text-[#181410]">
              Our Story
            </h2>
          </motion.div>

          {/* 1B: Bridge Heading Fades In at Center AFTER Our Story, Then Floats to Top */}
          <motion.div
            style={{
              opacity: bridgeOpacity,
              scale: bridgeScale,
              y: bridgeY,
            }}
            className="absolute inset-0 flex items-center justify-center text-center px-5 pointer-events-none will-change-transform"
          >
            <h2 className="text-[clamp(32px,4.8vw,64px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#181410]">
              From Fragmented Vendors
              <br />
              <span className="text-[#c29438]">to One Creative Studio</span>
            </h2>
          </motion.div>
        </div>
      </div>

      {/* PART 2: Continuous Vertical Line & Chapters Emerging Directly Below the Top-Docked Heading */}
      <div
        ref={journeyRef}
        className="relative max-w-[1380px] mx-auto px-5 sm:px-9 -mt-[56vh] pt-0 pb-24 sm:pb-32 z-10"
      >

        {/* Continuous Vertical Split Stage */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Tall Scroll-Drawn Line Emerging From Bottom-Center of Heading */}
          <div className="hidden lg:block lg:col-span-5 relative min-h-[1250px]">
            <svg
              viewBox="0 0 420 1250"
              fill="none"
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              {/* Faint guide track starting from top-right (near center of heading) -> curving left -> down */}
              <path
                d="M 380 0 C 340 120, 145 170, 145 310 C 145 450, 200 500, 200 620 L 200 840 C 200 980, 200 1120, 200 1200"
                stroke="#e6dfd3"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Scroll-drawn primary gold path */}
              <motion.path
                d="M 380 0 C 340 120, 145 170, 145 310 C 145 450, 200 500, 200 620 L 200 840 C 200 980, 200 1120, 200 1200"
                stroke="#c29438"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: mainPathLength }}
              />

              {/* Chapter 2: 3 Stacked Orbital Ellipses */}
              <motion.g style={{ opacity: loopsOpacity, scale: loopsScale }}>
                <ellipse
                  cx="200"
                  cy="565"
                  rx="115"
                  ry="32"
                  stroke="#c29438"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />
                <ellipse
                  cx="200"
                  cy="620"
                  rx="138"
                  ry="38"
                  stroke="#c29438"
                  strokeWidth="2.5"
                />
                <ellipse
                  cx="200"
                  cy="675"
                  rx="115"
                  ry="32"
                  stroke="#c29438"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />
              </motion.g>

              {/* Chapter 3: 3 Converging Parallel Lines -> Single Final Point */}
              <motion.g style={{ opacity: splitOpacity }}>
                <motion.path
                  d="M 200 840 C 115 880, 110 950, 110 1030 L 110 1120 C 110 1175, 170 1190, 200 1200"
                  stroke="#c29438"
                  strokeWidth="2.3"
                  strokeOpacity="0.82"
                  fill="none"
                  style={{ pathLength: splitLength }}
                />
                <motion.path
                  d="M 200 840 C 285 880, 290 950, 290 1030 L 290 1120 C 290 1175, 230 1190, 200 1200"
                  stroke="#c29438"
                  strokeWidth="2.3"
                  strokeOpacity="0.82"
                  fill="none"
                  style={{ pathLength: splitLength }}
                />
              </motion.g>
            </svg>

            {/* Glowing Gold Indicator Dot */}
            <motion.div
              style={{ top: dotY }}
              className="absolute left-[47.6%] -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#c29438] ring-4 ring-[#c29438]/25 shadow-[0_0_22px_rgba(194,148,56,0.75)] pointer-events-none"
            />
          </div>

          {/* Right Column: Generously Spaced Chapters Scrolling Naturally Upward */}
          <div className="lg:col-span-7 flex flex-col justify-between py-24 sm:py-32 space-y-44 sm:space-y-56">
            {STORY_MILESTONES.map((chapter, idx) => (
              <JourneyChapter
                key={chapter.title}
                chapter={chapter}
                index={idx}
                progress={journeyProgress}
              />
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
