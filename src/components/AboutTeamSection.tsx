"use client";

import React, { useState } from "react";
import Image from "@/components/Image";
import { motion, AnimatePresence } from "framer-motion";
import { TEAM_MEMBERS } from "@/data/about";

export default function AboutTeamSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = TEAM_MEMBERS[activeIdx];

  return (
    <section
      id="team"
      style={{ backgroundColor: active.bgTint }}
      className="relative w-full h-[100svh] min-h-[680px] border-b border-[#e6dfd3] overflow-hidden transition-colors duration-700 select-none"
    >
      {/* Subtle Top-Right Warm Sunlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: `radial-gradient(ellipse 52% 58% at 86% 12%, ${active.glowColor} 0%, transparent 70%), radial-gradient(ellipse 40% 45% at 14% 20%, rgba(194, 148, 56, 0.08) 0%, transparent 70%)`,
        }}
      />

      {/* Centered Full-Height Uncropped Portrait (100% Visible, Zero Cropping) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.image}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-end justify-center pointer-events-none"
        >
          <div className="relative h-[86svh] sm:h-[92svh] w-full max-w-[680px]">
            <Image
              src={active.image}
              alt={`${active.name} – ${active.role}`}
              fill
              className="object-contain object-bottom"
              priority
            />

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Overlay Content: Top-Left Smaller Heading, Top-Right Bio, Bottom-Center Avatars */}
      <div className="relative z-10 h-full max-w-[1380px] mx-auto px-5 sm:px-9 pt-22 sm:pt-26 pb-7 sm:pb-9 flex flex-col justify-between">
        {/* Top Row: Smaller Left Headline + Right Bio */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-[290px] space-y-2">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#c29438]">
              Meet the team
            </span>
            <h2 className="text-[clamp(24px,2.6vw,36px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#181410]">
              White Ink is the
              <br />
              people behind
              <br />
              the work
            </h2>
          </div>

          {/* Top-Right Active Member Bio */}
          <div className="max-w-[290px] sm:max-w-[310px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-1.5 rounded-2xl bg-[#fbfaf6]/70 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-3 md:p-0"
              >
                <p className="text-sm font-extrabold text-[#181410]">
                  {active.name}
                </p>
                <p className="text-xs font-bold text-[#c29438]">{active.role}</p>
                <p className="text-xs sm:text-[13px] leading-relaxed font-medium text-[#181410]/80 pt-0.5">
                  {active.bio}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom-Center Circular Avatar Selector Strip */}
        <div className="flex justify-center pt-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-4 py-2.5 rounded-full bg-[#fbfaf6]/65 backdrop-blur-md border border-[#e6dfd3]/80 shadow-[0_12px_32px_-12px_rgba(36,24,15,0.18)]">
            {TEAM_MEMBERS.map((member, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={member.image}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  aria-label={`View ${member.name}`}
                  className="relative pt-2.5 cursor-pointer focus:outline-none"
                >
                  {/* Floating Active Indicator Dot Above Avatar */}
                  {isSelected && (
                    <motion.span
                      layoutId="active-team-dot"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#c29438]"
                    />
                  )}

                  <span
                    className={`block relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                      isSelected
                        ? "border-[#c29438] scale-110 shadow-[0_8px_18px_-4px_rgba(194,148,56,0.5)] opacity-100"
                        : "border-white opacity-75 hover:opacity-100 hover:scale-105"
                    }`}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
