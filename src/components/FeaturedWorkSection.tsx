"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "@/components/Image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED_WORK } from "@/data/home";

const PROJECT_FILES: Record<string, string[]> = {
  wellscience: [
    "/assets/dr-harshil-shah.webp",
    "/assets/wellscience.webp",
    "/assets/vioniq.webp",
  ],
  "house-of-pushpam": [
    "/assets/pmaurajewels.webp",
    "/assets/pushpam.webp",
    "/assets/wand.webp",
  ],
  "felke-remedies": [
    "/assets/wellscience.webp",
    "/assets/felke.webp",
    "/assets/sealwell.webp",
  ],
  "gut-too-good": [
    "/assets/devikrupa.webp",
    "/assets/guttoogood.webp",
    "/assets/wand.webp",
  ],
};

export default function FeaturedWorkSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section
      id="work"
      className="py-16 sm:py-24 bg-[#fbfaf6] text-[#181410] border-b border-[#e6dfd3] overflow-hidden"
    >
      {/* Shared SVG ClipPath for Frosted Glass Folder Pocket */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="work-folder-pocket" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.08 Q 0,0 0.055,0 L 0.40,0 Q 0.46,0 0.49,0.075 Q 0.52,0.145 0.58,0.145 L 0.945,0.145 Q 1,0.145 1,0.225 L 1,0.92 Q 1,1 0.945,1 L 0.055,1 Q 0,1 0,0.92 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
              Work we&apos;re proud of
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-6 py-3 rounded-full bg-[#24180f] hover:bg-[#160e08] text-white text-sm font-bold transition-all"
          >
            See all work
            <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
          </Link>
        </div>

        {/* 4 Interactive Frosted Glass Project Folders (Single Row on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {FEATURED_WORK.map((project, idx) => {
            const files = PROJECT_FILES[project.slug] || [
              project.image,
              project.image,
              project.image,
            ];
            const isHovered = hoveredSlug === project.slug;

            return (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className="relative pt-12 w-full max-w-[340px] sm:max-w-none mx-auto"
              >
                <Link href={project.href} className="block group">
                  {/* Back Folder Plate (Square) */}
                  <div className="relative w-full aspect-square rounded-3xl bg-gradient-to-b from-[#efe9dd] to-[#e6dfd3]/70 border border-[#e6dfd3] shadow-[0_18px_45px_-20px_rgba(36,24,15,0.16)]">
                    {/* 3 Project Files Inside Folder (Tucked inside at rest -> Pop out on hover) */}
                    <div className="absolute inset-x-3 top-3 h-[52%] pointer-events-none">
                      {/* Left File */}
                      <motion.div
                        animate={
                          isHovered
                            ? { x: -8, y: -44, rotate: -10, scale: 1.05 }
                            : { x: 0, y: 14, rotate: -4, scale: 0.96 }
                        }
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                        className="absolute left-0 top-1 w-[42%] aspect-square rounded-2xl overflow-hidden bg-white border-2 border-white shadow-[0_14px_30px_-10px_rgba(24,20,16,0.28)] z-[5]"
                      >
                        <Image
                          src={files[0]}
                          alt={`${project.client} preview 1`}
                          fill
                          className="object-cover"
                        />
                      </motion.div>

                      {/* Center Main Project File */}
                      <motion.div
                        animate={
                          isHovered
                            ? { x: 0, y: -56, rotate: 0, scale: 1.08 }
                            : { x: 0, y: 8, rotate: 0, scale: 0.98 }
                        }
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                        className="absolute left-1/2 -translate-x-1/2 top-0 w-[46%] aspect-square rounded-2xl overflow-hidden bg-white border-2 border-white shadow-[0_18px_36px_-12px_rgba(24,20,16,0.34)] z-[8]"
                      >
                        <Image
                          src={files[1]}
                          alt={`${project.client}: ${project.services.join(", ")} case study for ${project.industry}`}
                          fill
                          className="object-cover"
                        />
                      </motion.div>

                      {/* Right File */}
                      <motion.div
                        animate={
                          isHovered
                            ? { x: 8, y: -42, rotate: 10, scale: 1.05 }
                            : { x: 0, y: 14, rotate: 4, scale: 0.96 }
                        }
                        transition={{ type: "spring", stiffness: 260, damping: 22 }}
                        className="absolute right-0 top-1 w-[42%] aspect-square rounded-2xl overflow-hidden bg-white border-2 border-white shadow-[0_14px_30px_-10px_rgba(24,20,16,0.28)] z-[6]"
                      >
                        <Image
                          src={files[2]}
                          alt={`${project.client} preview 3`}
                          fill
                          className="object-cover"
                        />
                      </motion.div>
                    </div>

                    {/* Frosted Glass Front Folder Pocket */}
                    <div
                      style={{ clipPath: "url(#work-folder-pocket)" }}
                      className="absolute inset-x-0 bottom-0 h-[66%] z-20 bg-white/78 backdrop-blur-xl border-t border-white/80 p-4 sm:p-5 pt-6 sm:pt-7 flex flex-col justify-between transition-colors duration-300 group-hover:bg-white/84"
                    >
                      <div className="pr-6">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#c29438]">
                          {project.industry}
                        </span>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#181410] mt-0.5 leading-tight group-hover:text-[#c29438] transition-colors">
                          {project.client}
                        </h3>
                        <p className="text-[11px] sm:text-xs font-semibold text-[#5e5245] mt-1 line-clamp-2">
                          {project.result}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap gap-1">
                          {project.services.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#fbfaf6]/90 border border-[#e6dfd3] text-[#5e5245]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isHovered
                              ? "bg-[#c29438] text-[#181410] scale-105 shadow-[0_8px_20px_-6px_rgba(194,148,56,0.6)]"
                              : "bg-[#24180f] text-white"
                          }`}
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
