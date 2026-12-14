"use client";

import React, { useEffect, useState } from "react";
import Image from "@/components/Image";
import { motion, AnimatePresence } from "framer-motion";

const STRIP_COUNT = 6;

export default function IntroPreloader() {
  const [phase, setPhase] = useState<"logo" | "reveal" | "done">("logo");

  useEffect(() => {
    // Hold logo screen for 1 full second before strips sweep upward
    const t1 = setTimeout(() => setPhase("reveal"), 1000);
    const t2 = setTimeout(() => setPhase("done"), 1950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <div
          key="intro-preloader"
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* 6 Warm Lighter-Espresso Strips that Slide Upward to Reveal the Hero */}
          <div className="absolute inset-0 grid grid-cols-6">
            {Array.from({ length: STRIP_COUNT }).map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ y: "0%" }}
                animate={phase === "reveal" ? { y: "-100%" } : { y: "0%" }}
                transition={{
                  duration: 0.72,
                  delay: idx * 0.06,
                  ease: [0.77, 0, 0.175, 1],
                }}
                className="w-full h-full bg-gradient-to-b from-[#fdfaf3] via-[#fbfaf6] to-[#f4efe4] border-r border-[#e6dfd3] last:border-r-0"
              />
            ))}
          </div>

          {/* Centered White Ink Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              phase === "logo"
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, y: -24, scale: 0.96 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center z-10"
          >
            <div className="relative px-7 py-5 rounded-3xl bg-white/90 backdrop-blur-sm border border-[#e6dfd3] shadow-[0_18px_50px_-16px_rgba(36,24,15,0.14)]">
              <Image
                src="/assets/white-ink-logo.webp"
                alt="White Ink Design Studio"
                width={200}
                height={84}
                className="h-14 sm:h-18 w-auto object-contain"
                priority
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
