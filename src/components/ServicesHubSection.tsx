"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "@/components/Image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICE_GROUPS } from "@/data/home";

const ROW_PREVIEWS: Record<string, { image: string; label: string }> = {
  brand: { image: "/assets/felke.webp", label: "Brand Identity & Strategy" },
  "digital-marketing": {
    image: "/assets/dr-harshil-shah.webp",
    label: "Performance & SEO Growth",
  },
  "design-print": {
    image: "/assets/guttoogood.webp",
    label: "Packaging & Print Craft",
  },
  technology: {
    image: "/assets/wellscience.webp",
    label: "Web, Apps & Portals",
  },
  production: {
    image: "/assets/pmaurajewels.webp",
    label: "Shoots & Brand Films",
  },
  experiences: {
    image: "/assets/pushpam.webp",
    label: "Launches & Activations",
  },
};

export default function ServicesHubSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 bg-[#fbfaf6] border-b border-[#e6dfd3] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
              Everything your brand needs, under one roof
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-6 py-3 rounded-full bg-[#24180f] hover:bg-[#160e08] text-white text-sm font-bold transition-all"
          >
            Explore services
            <ArrowRight className="w-4 h-4 text-[#c29438]" />
          </Link>
        </div>

        {/* Architectural Horizontal Rows (Matching Reference Image) */}
        <div className="border-t border-[#e6dfd3]">
          {SERVICE_GROUPS.map((group, index) => {
            const isHovered = hoveredId === group.id;
            const preview = ROW_PREVIEWS[group.id];

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredId(group.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative grid grid-cols-1 lg:grid-cols-12 items-center gap-5 lg:gap-6 py-7 sm:py-9 border-b border-[#e6dfd3] transition-colors duration-200 ${
                  isHovered ? "bg-[#fdfaf3]/75" : "bg-transparent"
                }`}
              >
                {/* Far Left: Index Number */}
                <div className="lg:col-span-1 flex items-center gap-3">
                  <span
                    className={`text-xs font-extrabold tracking-widest transition-colors ${
                      isHovered ? "text-[#c29438]" : "text-[#5e5245]/70"
                    }`}
                  >
                    0{index + 1}
                  </span>
                </div>

                {/* Left-Center: Large Service Group Title + Subtitle */}
                <div className="lg:col-span-4 relative flex items-center gap-3">
                  <div>
                    <Link href={group.ctaHref} className="inline-block">
                      <h3
                        className={`text-[clamp(26px,2.8vw,40px)] font-extrabold leading-none tracking-[-0.025em] transition-colors duration-200 ${
                          isHovered ? "text-[#181410]" : "text-[#5e5245]"
                        }`}
                      >
                        {group.title}
                      </h3>
                    </Link>
                    <p className="text-xs font-semibold text-[#5e5245]/80 mt-2">
                      {group.services.length}{" "}
                      {group.services.length === 1
                        ? "dedicated service"
                        : "integrated services"}
                    </p>
                  </div>

                  {/* Gold Accent Pill on Hover (like reference yellow badge) */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={{ duration: 0.2 }}
                        className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-[#c29438] text-[#181410] text-[10px] font-extrabold uppercase tracking-wider ml-2"
                      >
                        Explore
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Middle: Floating Tilted Preview Card on Hover (Desktop) */}
                <div className="hidden lg:flex lg:col-span-2 justify-center items-center relative h-12">
                  <AnimatePresence>
                    {isHovered && preview && (
                      <motion.div
                        initial={{ opacity: 0, y: 18, scale: 0.85, rotate: -6 }}
                        animate={{ opacity: 1, y: -4, scale: 1, rotate: -4 }}
                        exit={{ opacity: 0, y: 12, scale: 0.88, rotate: -6 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 22,
                        }}
                        className="absolute z-20 w-[145px] h-[98px] rounded-2xl overflow-hidden bg-white border-2 border-white shadow-[0_22px_45px_-12px_rgba(24,20,16,0.32)] pointer-events-none"
                      >
                        <Image
                          src={preview.image}
                          alt={preview.label}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#181410]/70 via-transparent to-transparent" />
                        <span className="absolute bottom-1.5 left-2 right-2 text-[9px] font-bold text-white truncate">
                          {preview.label}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right-Center: Tagline + Service Pills */}
                <div className="lg:col-span-4 space-y-3">
                  <p className="text-sm sm:text-[15px] text-[#181410] font-medium leading-snug">
                    {group.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.services.map((svc, sIdx) => (
                      <Link
                        key={svc.href}
                        href={svc.href}
                        title={svc.anchorText}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition-colors ${
                          isHovered && sIdx === group.services.length - 1
                            ? "bg-[#c29438] border-[#c29438] text-[#181410]"
                            : "bg-white border-[#e6dfd3] hover:border-[#c29438] text-[#5e5245] hover:text-[#181410]"
                        }`}
                      >
                        {svc.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Far Right: Circular Arrow CTA */}
                <div className="lg:col-span-1 flex lg:justify-end">
                  <Link
                    href={group.ctaHref}
                    aria-label={group.ctaLabel}
                    className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 ${
                      isHovered
                        ? "bg-[#24180f] border-[#24180f] text-[#c29438] scale-105"
                        : "bg-white border-[#e6dfd3] text-[#181410] hover:border-[#c29438]"
                    }`}
                  >
                    {isHovered ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowRight className="w-4 h-4" />
                    )}
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
