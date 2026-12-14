"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "@/components/Image";
import { motion, useInView } from "framer-motion";
import { STATS_STRIP } from "@/data/home";

const IMPACT_ARTWORKS = [
  "/assets/impact/client-satisfaction.webp",
  "/assets/impact/websites-delivered.webp",
  "/assets/impact/industries-served.webp",
  "/assets/impact/platforms-expertise.webp",
];

const IMPACT_DESCRIPTIONS = [
  "Trusted by D2C, healthcare, ayurveda & B2B brands building category-leading identities.",
  "Websites, packaging, campaigns, apps & shoots delivered under one roof.",
  "Tailored brand & digital experiences crafted across diverse Indian and global sectors.",
  "Studios in Ahmedabad & London serving ambitious founders across India and the UK.",
];

function AnimatedNumber({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const duration = 900;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function NumbersSection() {
  return (
    <section
      id="numbers"
      className="py-16 sm:py-22 bg-[#fbfaf6] border-b border-[#e6dfd3] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
        {/* Top Split Header (Matching Zip "Our Impact in Numbers") */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-10 sm:mb-12">
          <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
            White Ink in numbers
          </h2>
          <p className="text-xs sm:text-sm text-[#5e5245] max-w-xs md:text-right leading-relaxed pt-1">
            Consistent execution across brand identity, D2C packaging, digital marketing, and custom tech.
          </p>
        </div>

        {/* 4 Embossed Relief Cards (Plain HTML text for SEO + Animated Counters) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS_STRIP.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: 0.12 + idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-[22px] bg-[#fdfaf3] border border-[#e6dfd3] hover:border-[#c29438]/70 p-4 sm:p-5 flex flex-col justify-between transition-colors duration-300 shadow-[0_8px_28px_-16px_rgba(36,24,15,0.08)] hover:-translate-y-1"
            >
              {/* Top 3D Embossed Artwork Container */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#efe9da] mb-5">
                <Image
                  src={IMPACT_ARTWORKS[idx % IMPACT_ARTWORKS.length]}
                  alt={stat.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              {/* Bottom Metric + Label + Description */}
              <div className="px-1 pb-1">
                <p className="text-[clamp(32px,3vw,42px)] font-extrabold leading-none tracking-tight text-[#c29438]">
                  <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                </p>
                <h3 className="text-base sm:text-[17px] font-extrabold text-[#181410] mt-2.5">
                  {stat.label}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#5e5245] leading-relaxed mt-1.5">
                  {IMPACT_DESCRIPTIONS[idx] || stat.sublabel}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
