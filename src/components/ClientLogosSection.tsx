"use client";

import React from "react";
import Image from "@/components/Image";
import { motion } from "framer-motion";
import { CLIENT_LOGOS } from "@/data/home";

export default function ClientLogosSection() {
  const doubled = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients"
      className="py-10 sm:py-12 bg-[#fbfaf6] border-b border-[#e6dfd3]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm sm:text-base font-bold tracking-wide uppercase text-[#5e5245]"
        >
          Brands that trust White Ink
        </motion.h2>
        <p className="text-xs font-medium text-[#5e5245]/80">
          D2C, Healthcare, Ayurveda &amp; Enterprise Partners
        </p>
      </div>

      {/* Auto-scrolling greyscale logos */}
      <div className="relative overflow-hidden py-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#fbfaf6] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#fbfaf6] to-transparent z-10" />

        <div className="animate-marquee flex items-center gap-10 sm:gap-14">
          {doubled.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="shrink-0 flex items-center justify-center px-3 py-2 rounded-xl transition-all duration-300 grayscale opacity-75 hover:grayscale-0 hover:opacity-100"
            >
              <Image
                src={client.logo}
                alt={`${client.name} logo`}
                width={140}
                height={56}
                className="h-10 sm:h-12 w-auto max-w-[135px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
