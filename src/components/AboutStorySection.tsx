"use client";

import React, { useRef } from "react";
import Image from "@/components/Image";
import { motion, useScroll, useTransform } from "framer-motion";
import { STORY_MILESTONES } from "@/data/about";

const DUMMY_YEARS = ["2018", "2021", "2024"];

const CHAPTER_PHOTOS = [
  {
    left: { src: "/assets/forum-shah.webp", alt: "Forum Shah", bw: true },
    right: { src: "/assets/sarthak-shah.webp", alt: "Sarthak Shah", bw: false },
  },
  {
    left: {
      src: "/assets/Team-Photos/forum-studio.webp",
      alt: "Forum Shah in studio",
      bw: false,
    },
    right: {
      src: "/assets/Team-Photos/sarthak-studio.webp",
      alt: "Sarthak Shah in studio",
      bw: true,
    },
  },
  {
    left: { src: "/assets/sarthak-shah.webp", alt: "Sarthak Shah", bw: false },
    right: { src: "/assets/forum-shah.webp", alt: "Forum Shah", bw: false },
  },
];

export default function AboutStorySection() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Scroll-scrubbed progress (only animates as user scrolls through this section)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // ── CHAPTER 1 (2018): 0.00 -> 0.36 ──
  const ch1Opacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.28, 0.36],
    [1, 1, 1, 0]
  );
  const ch1YearScale = useTransform(scrollYProgress, [0, 0.14, 0.34], [0.95, 1, 1.08]);
  const ch1YearY = useTransform(scrollYProgress, [0, 0.16, 0.34], [0, -10, -40]);
  const ch1Photo1Opacity = useTransform(scrollYProgress, [0.06, 0.15, 0.28, 0.36], [0, 1, 1, 0]);
  const ch1Photo1X = useTransform(scrollYProgress, [0.06, 0.22], [-90, 0]);
  const ch1Photo1Rotate = useTransform(scrollYProgress, [0.06, 0.24], [-18, -8]);
  const ch1Photo2Opacity = useTransform(scrollYProgress, [0.1, 0.19, 0.28, 0.36], [0, 1, 1, 0]);
  const ch1Photo2X = useTransform(scrollYProgress, [0.1, 0.26], [90, 0]);
  const ch1Photo2Rotate = useTransform(scrollYProgress, [0.1, 0.28], [18, 7]);

  // ── CHAPTER 2 (2021): 0.32 -> 0.70 ──
  const ch2Opacity = useTransform(
    scrollYProgress,
    [0.3, 0.38, 0.62, 0.7],
    [0, 1, 1, 0]
  );
  const ch2CircleScale = useTransform(scrollYProgress, [0.3, 0.44, 0.68], [0.45, 1, 1.25]);
  const ch2TextX = useTransform(scrollYProgress, [0.34, 0.48], [-40, 0]);
  const ch2Photo1Y = useTransform(scrollYProgress, [0.36, 0.56], [80, 0]);
  const ch2Photo1Rotate = useTransform(scrollYProgress, [0.36, 0.58], [-12, -5]);
  const ch2Photo2Y = useTransform(scrollYProgress, [0.4, 0.6], [110, 16]);
  const ch2Photo2Rotate = useTransform(scrollYProgress, [0.4, 0.62], [14, 6]);

  // ── CHAPTER 3 (2024): 0.66 -> 1.00 ──
  const ch3Opacity = useTransform(scrollYProgress, [0.65, 0.74, 1], [0, 1, 1]);
  const ch3YearScale = useTransform(scrollYProgress, [0.66, 0.82, 1], [0.88, 1, 1.04]);
  const ch3Photo1X = useTransform(scrollYProgress, [0.68, 0.86], [-70, 0]);
  const ch3Photo1Rotate = useTransform(scrollYProgress, [0.68, 0.88], [-14, -7]);
  const ch3Photo2X = useTransform(scrollYProgress, [0.72, 0.9], [70, 0]);
  const ch3Photo2Rotate = useTransform(scrollYProgress, [0.72, 0.92], [14, 7]);

  // Subtle dashed path draw
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  // Bottom-right timeline progress indicator
  const year1Active = useTransform(scrollYProgress, [0, 0.33], [1, 0.35]);
  const year2Active = useTransform(scrollYProgress, [0.3, 0.4, 0.66, 0.72], [0.35, 1, 1, 0.35]);
  const year3Active = useTransform(scrollYProgress, [0.66, 0.76], [0.35, 1]);

  return (
    <section
      id="story"
      className="relative bg-[#fbfaf6] border-b border-[#e6dfd3] overflow-clip"
    >
      {/* ── MOBILE (< md): Scroll-Triggered Editorial Polaroid Story ── */}
      <div className="md:hidden px-5 py-16 space-y-14">
        <div className="text-center space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#c29438]">
            White Ink • Our Story
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#181410]">
            Our Journey
          </h2>
        </div>

        <div className="space-y-14">
          {STORY_MILESTONES.map((chapter, idx) => {
            const year = DUMMY_YEARS[idx] ?? "2024";
            const photos = CHAPTER_PHOTOS[idx] ?? CHAPTER_PHOTOS[0];

            return (
              <motion.div
                key={chapter.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl bg-[#f5efe4] border border-[#e6dfd3] p-6 text-center space-y-5 overflow-hidden"
              >
                <div className="relative inline-block">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-1 translate-y-1 text-6xl font-black tracking-tighter text-[#c29438]/25 select-none"
                  >
                    {year}
                  </span>
                  <span className="relative text-6xl font-black tracking-tighter text-[#181410]">
                    {year}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#c29438]">
                    {chapter.phase}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#181410] leading-snug">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-[#5e5245] leading-relaxed">
                    {chapter.description}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3 pt-2">
                  <div className="w-28 aspect-[4/5] bg-white p-1.5 pb-4 rounded-sm shadow-md -rotate-6 border border-[#e6dfd3]">
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={photos.left.src}
                        alt={photos.left.alt}
                        fill
                        className={`object-cover ${photos.left.bw ? "grayscale" : ""}`}
                      />
                    </div>
                  </div>
                  <div className="w-28 aspect-[4/5] bg-white p-1.5 pb-4 rounded-sm shadow-md rotate-6 border border-[#e6dfd3]">
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={photos.right.src}
                        alt={photos.right.alt}
                        fill
                        className={`object-cover ${photos.right.bw ? "grayscale" : ""}`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── DESKTOP / TABLET (md+): Video-Style Scroll-Scrubbed Sticky Timeline ── */}
      <div ref={containerRef} className="hidden md:block relative h-[320vh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#f6f1e8] flex items-center justify-center">
          {/* Subtle Dotted Curved Background Path (Matches Video) */}
          <svg
            viewBox="0 0 1200 800"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M 600 40 C 780 180, 380 340, 620 480 C 840 610, 460 720, 600 790"
              stroke="#c29438"
              strokeWidth="2"
              strokeDasharray="5 8"
              strokeLinecap="round"
              style={{ pathLength }}
            />
          </svg>

          {/* ── CHAPTER 1 (2018): Centered Layered Year + Tilted Polaroids ── */}
          <motion.div
            style={{ opacity: ch1Opacity }}
            className="absolute inset-0 max-w-[1380px] mx-auto px-9 flex items-center justify-center pointer-events-none"
          >
            {/* Left Tilted B&W Polaroid (Mam) */}
            <motion.div
              style={{
                opacity: ch1Photo1Opacity,
                x: ch1Photo1X,
                rotate: ch1Photo1Rotate,
              }}
              className="absolute left-[7%] lg:left-[10%] top-[18%] w-[190px] lg:w-[235px] aspect-[4/5] bg-white p-2.5 pb-8 rounded-sm shadow-[0_24px_50px_-15px_rgba(24,20,16,0.28)] border border-[#e6dfd3]"
            >
              <div className="relative w-full h-full overflow-hidden bg-[#ece5d8]">
                <Image
                  src={CHAPTER_PHOTOS[0].left.src}
                  alt={CHAPTER_PHOTOS[0].left.alt}
                  fill
                  className="object-cover grayscale contrast-110"
                />
              </div>
              <p className="mt-2 text-[11px] font-bold tracking-wider uppercase text-[#5e5245] text-center">
                Forum Shah
              </p>
            </motion.div>

            {/* Right Tilted Color Polaroid (Sir) */}
            <motion.div
              style={{
                opacity: ch1Photo2Opacity,
                x: ch1Photo2X,
                rotate: ch1Photo2Rotate,
              }}
              className="absolute right-[7%] lg:right-[10%] bottom-[14%] w-[190px] lg:w-[235px] aspect-[4/5] bg-white p-2.5 pb-8 rounded-sm shadow-[0_24px_50px_-15px_rgba(24,20,16,0.28)] border border-[#e6dfd3]"
            >
              <div className="relative w-full h-full overflow-hidden bg-[#ece5d8]">
                <Image
                  src={CHAPTER_PHOTOS[0].right.src}
                  alt={CHAPTER_PHOTOS[0].right.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-[11px] font-bold tracking-wider uppercase text-[#5e5245] text-center">
                Sarthak Shah
              </p>
            </motion.div>

            {/* Center Layered Year + Story Caption */}
            <motion.div
              style={{ scale: ch1YearScale, y: ch1YearY }}
              className="relative z-10 text-center max-w-xl mx-auto px-4"
            >
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#c29438] mb-3">
                White Ink • Our Story
              </span>

              <div className="relative inline-block select-none">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2 translate-y-2 text-[clamp(76px,11vw,148px)] font-black leading-none tracking-[-0.04em] text-[#c29438]/28"
                >
                  {DUMMY_YEARS[0]}
                </span>
                <h2 className="relative text-[clamp(76px,11vw,148px)] font-black leading-none tracking-[-0.04em] text-[#181410]">
                  {DUMMY_YEARS[0]}
                </h2>
              </div>

              <h3 className="text-xl lg:text-2xl font-extrabold text-[#181410] mt-4">
                {STORY_MILESTONES[0].title}
              </h3>
              <p className="text-sm lg:text-base text-[#5e5245] font-medium leading-relaxed mt-2">
                {STORY_MILESTONES[0].description}
              </p>
            </motion.div>
          </motion.div>

          {/* ── CHAPTER 2 (2021): Circular Spotlight Backdrop + Split Story & Polaroids ── */}
          <motion.div
            style={{ opacity: ch2Opacity }}
            className="absolute inset-0 max-w-[1380px] mx-auto px-9 flex items-center justify-center pointer-events-none"
          >
            {/* Circular Spotlight Iris (Matches Frame 00:02 in Video) */}
            <motion.div
              style={{ scale: ch2CircleScale }}
              className="absolute w-[520px] h-[520px] lg:w-[660px] lg:h-[660px] rounded-full bg-[#e9dfd0]/85 border border-[#dfd2be] shadow-[inset_0_0_80px_rgba(194,148,56,0.12)]"
            />

            <div className="relative z-10 w-full grid grid-cols-12 gap-8 items-center">
              {/* Left: Year + Story Text */}
              <motion.div
                style={{ x: ch2TextX }}
                className="col-span-6 lg:col-span-6 pl-4 lg:pl-12 space-y-3"
              >
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#c29438]">
                  {STORY_MILESTONES[1].phase}
                </span>

                <div className="relative inline-block select-none">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-x-2 translate-y-2 text-[clamp(70px,9.5vw,130px)] font-black leading-none tracking-[-0.04em] text-[#c29438]/28"
                  >
                    {DUMMY_YEARS[1]}
                  </span>
                  <h2 className="relative text-[clamp(70px,9.5vw,130px)] font-black leading-none tracking-[-0.04em] text-[#181410]">
                    {DUMMY_YEARS[1]}
                  </h2>
                </div>

                <h3 className="text-2xl lg:text-3xl font-extrabold text-[#181410] leading-tight">
                  {STORY_MILESTONES[1].title}
                </h3>
                <p className="text-sm lg:text-base text-[#5e5245] font-medium leading-relaxed max-w-md">
                  {STORY_MILESTONES[1].description}
                </p>
              </motion.div>

              {/* Right: Overlapping Tilted Polaroid Frames */}
              <div className="col-span-6 lg:col-span-6 relative h-[420px] flex items-center justify-center">
                <motion.div
                  style={{ y: ch2Photo1Y, rotate: ch2Photo1Rotate }}
                  className="absolute left-[8%] top-[6%] w-[200px] lg:w-[240px] aspect-[4/5] bg-white p-2.5 pb-8 rounded-sm shadow-[0_24px_50px_-15px_rgba(24,20,16,0.28)] border border-[#e6dfd3] z-10"
                >
                  <div className="relative w-full h-full overflow-hidden bg-[#ece5d8]">
                    <Image
                      src={CHAPTER_PHOTOS[1].left.src}
                      alt={CHAPTER_PHOTOS[1].left.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-[11px] font-bold tracking-wider uppercase text-[#5e5245] text-center">
                    Creative Direction
                  </p>
                </motion.div>

                <motion.div
                  style={{ y: ch2Photo2Y, rotate: ch2Photo2Rotate }}
                  className="absolute right-[8%] bottom-[4%] w-[195px] lg:w-[235px] aspect-[4/5] bg-white p-2.5 pb-8 rounded-sm shadow-[0_24px_50px_-15px_rgba(24,20,16,0.28)] border border-[#e6dfd3] z-20"
                >
                  <div className="relative w-full h-full overflow-hidden bg-[#ece5d8]">
                    <Image
                      src={CHAPTER_PHOTOS[1].right.src}
                      alt={CHAPTER_PHOTOS[1].right.alt}
                      fill
                      className="object-cover grayscale contrast-110"
                    />
                  </div>
                  <p className="mt-2 text-[11px] font-bold tracking-wider uppercase text-[#5e5245] text-center">
                    Strategy &amp; Tech
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* ── CHAPTER 3 (2024): Global Expansion + Both Founders Polaroids ── */}
          <motion.div
            style={{ opacity: ch3Opacity }}
            className="absolute inset-0 max-w-[1380px] mx-auto px-9 flex items-center justify-center pointer-events-none"
          >
            {/* Left Polaroid */}
            <motion.div
              style={{ x: ch3Photo1X, rotate: ch3Photo1Rotate }}
              className="absolute left-[7%] lg:left-[10%] bottom-[16%] w-[190px] lg:w-[230px] aspect-[4/5] bg-white p-2.5 pb-8 rounded-sm shadow-[0_24px_50px_-15px_rgba(24,20,16,0.28)] border border-[#e6dfd3]"
            >
              <div className="relative w-full h-full overflow-hidden bg-[#ece5d8]">
                <Image
                  src={CHAPTER_PHOTOS[2].left.src}
                  alt={CHAPTER_PHOTOS[2].left.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-[11px] font-bold tracking-wider uppercase text-[#5e5245] text-center">
                Ahmedabad Studio
              </p>
            </motion.div>

            {/* Right Polaroid */}
            <motion.div
              style={{ x: ch3Photo2X, rotate: ch3Photo2Rotate }}
              className="absolute right-[7%] lg:right-[10%] top-[16%] w-[190px] lg:w-[230px] aspect-[4/5] bg-white p-2.5 pb-8 rounded-sm shadow-[0_24px_50px_-15px_rgba(24,20,16,0.28)] border border-[#e6dfd3]"
            >
              <div className="relative w-full h-full overflow-hidden bg-[#ece5d8]">
                <Image
                  src={CHAPTER_PHOTOS[2].right.src}
                  alt={CHAPTER_PHOTOS[2].right.alt}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-[11px] font-bold tracking-wider uppercase text-[#5e5245] text-center">
                London Studio
              </p>
            </motion.div>

            {/* Center Layered Year + Story */}
            <motion.div
              style={{ scale: ch3YearScale }}
              className="relative z-10 text-center max-w-xl mx-auto px-4"
            >
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.26em] text-[#c29438] mb-3">
                {STORY_MILESTONES[2].phase}
              </span>

              <div className="relative inline-block select-none">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2 translate-y-2 text-[clamp(76px,11vw,148px)] font-black leading-none tracking-[-0.04em] text-[#c29438]/28"
                >
                  {DUMMY_YEARS[2]}
                </span>
                <h2 className="relative text-[clamp(76px,11vw,148px)] font-black leading-none tracking-[-0.04em] text-[#181410]">
                  {DUMMY_YEARS[2]}
                </h2>
              </div>

              <h3 className="text-xl lg:text-2xl font-extrabold text-[#181410] mt-4">
                {STORY_MILESTONES[2].title}
              </h3>
              <p className="text-sm lg:text-base text-[#5e5245] font-medium leading-relaxed mt-2">
                {STORY_MILESTONES[2].description}
              </p>
            </motion.div>
          </motion.div>

          {/* Bottom-Right Year Timeline Indicator (Matches Video Bottom-Right) */}
          <div className="absolute bottom-6 right-8 z-30 flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#181410]">
            <motion.span style={{ opacity: year1Active }}>{DUMMY_YEARS[0]}</motion.span>
            <span className="w-4 h-[1.5px] bg-[#c29438]/50" />
            <motion.span style={{ opacity: year2Active }}>{DUMMY_YEARS[1]}</motion.span>
            <span className="w-4 h-[1.5px] bg-[#c29438]/50" />
            <motion.span style={{ opacity: year3Active }}>{DUMMY_YEARS[2]}</motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
