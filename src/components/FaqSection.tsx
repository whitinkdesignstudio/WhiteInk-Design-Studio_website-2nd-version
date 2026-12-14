"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { FaqItem, HOME_FAQS, SITE_META } from "@/data/home";

export default function FaqSection({
  faqs = HOME_FAQS,
  heading,
}: {
  faqs?: FaqItem[];
  heading?: string;
}) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  // Number of visible messages (each FAQ = 2 steps: 1 question left, 1 answer right)
  const totalMessages = faqs.length * 2;
  const [visibleMessages, setVisibleMessages] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // 0 -> 0.18: Heading floats smoothly from vertical center up to top
  // 0.36 -> 0.50: Heading continues floating up out of the top so messages have full height without clipping
  const headingY = useTransform(scrollYProgress, [0, 0.18, 0.36, 0.5], ["32vh", "0vh", "0vh", "-16vh"]);
  const headingScale = useTransform(scrollYProgress, [0, 0.18], [1.08, 0.92]);
  const headingOpacity = useTransform(scrollYProgress, [0.36, 0.48], [1, 0]);
  const headingMaxH = useTransform(scrollYProgress, [0.36, 0.5], [160, 0]);
  const headingPadB = useTransform(scrollYProgress, [0.36, 0.5], [16, 0]);

  // 0.20 -> 0.92: Reveal WhatsApp messages one by one ONLY AFTER heading reaches top
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (p < 0.2) {
      setVisibleMessages(0);
      return;
    }
    const msgProgress = Math.min(1, (p - 0.2) / 0.72);
    const count = Math.min(
      totalMessages,
      Math.floor(msgProgress * totalMessages) + 1
    );
    setVisibleMessages(count);
  });

  // Auto-scroll chat thread smoothly to newest message just like WhatsApp
  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el || visibleMessages === 0) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: "smooth",
    });
  }, [visibleMessages]);

  return (
    <section
      id="faq"
      className="relative bg-[#fbfaf6] border-b border-[#e6dfd3]"
    >
      {/* ── MOBILE (< md): Normal Static Heading & FAQ List (No Heading/Scroll Animation) ── */}
      <div className="md:hidden px-5 py-14 space-y-7">
        <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#181410] text-center">
          {heading ? heading : "Questions clients ask us"}
        </h2>

        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div
              key={`mob-faq-${item.question}`}
              className="rounded-2xl bg-white border border-[#e6dfd3] p-4 shadow-[0_8px_22px_-14px_rgba(36,24,15,0.1)] space-y-2"
            >
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#c29438]">
                Question 0{idx + 1}
              </span>
              <h3 className="text-sm font-extrabold text-[#181410] leading-snug">
                {item.question}
              </h3>
              <p className="text-xs text-[#5e5245] leading-relaxed">
                {item.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#fdfaf3] border border-[#e6dfd3] hover:border-[#c29438] pl-2 pr-5 py-1.5 text-xs font-extrabold text-[#181410] transition-colors shadow-xs"
          >
            <span className="w-7 h-7 rounded-full bg-[#24180f] text-[#c29438] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            Talk to our team
          </Link>

          <a
            href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${encodeURIComponent(
              "Hi White Ink! I have a question about starting a project."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#24180f] hover:bg-[#160e08] px-4 py-2 text-xs font-bold text-white transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#c29438]" />
            WhatsApp us
          </a>
        </div>
      </div>

      {/* ── DESKTOP / TABLET (md+): Original Scroll-Driven WhatsApp Thread ── */}
      <div ref={sectionRef} className="hidden md:block relative h-[340vh]">
      <div className="sticky top-0 h-[100svh] w-full flex flex-col pt-20 sm:pt-24 pb-6 overflow-hidden">
        <div className="max-w-[820px] w-full mx-auto px-5 sm:px-8 flex flex-col flex-1 min-h-0">
          {/* Heading: Smoothly floats from center -> top -> clears upward as chat grows */}
          <motion.div
            style={{
              y: headingY,
              scale: headingScale,
              opacity: headingOpacity,
              maxHeight: headingMaxH,
              paddingBottom: headingPadB,
            }}
            className="text-center space-y-2 shrink-0 origin-top will-change-transform overflow-hidden"
          >
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410] sm:whitespace-nowrap">
              {heading ? heading : "Questions clients ask us"}
            </h2>
            {visibleMessages === 0 && (
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#5e5245]/60 pt-1">
                Scroll to read answers
              </p>
            )}
          </motion.div>

          {/* WhatsApp-Style Chat Thread (Questions Left -> Answers Right, Smooth Top Fade-Out) */}
          <div
            ref={chatScrollRef}
            style={{
              maskImage:
                visibleMessages >= 3
                  ? "linear-gradient(to bottom, transparent 0%, black 14%, black 100%)"
                  : undefined,
              WebkitMaskImage:
                visibleMessages >= 3
                  ? "linear-gradient(to bottom, transparent 0%, black 14%, black 100%)"
                  : undefined,
            }}
            className="flex-1 min-h-0 overflow-y-auto pt-4 pr-1 space-y-3.5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {faqs.map((item, idx) => {
              const showQ = visibleMessages >= idx * 2 + 1;
              const showA = visibleMessages >= idx * 2 + 2;

              return (
                <div key={item.question} className="space-y-2.5">
                  {/* Question Bubble (Left Side) */}
                  <AnimatePresence>
                    {showQ && (
                      <motion.div
                        initial={{ opacity: 0, x: -38, scale: 0.72 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -24, scale: 0.85 }}
                        transition={{
                          type: "spring",
                          stiffness: 240,
                          damping: 22,
                        }}
                        className="flex justify-start"
                      >
                        <div className="max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-bl-xs bg-[#24180f] px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_8px_22px_-10px_rgba(36,24,15,0.35)]">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#dfc076] mb-1">
                            Client Question • 0{idx + 1}
                          </span>
                          {item.question}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Answer Bubble (Right Side) */}
                  <AnimatePresence>
                    {showA && (
                      <motion.div
                        initial={{ opacity: 0, x: 38, scale: 0.72 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 24, scale: 0.85 }}
                        transition={{
                          type: "spring",
                          stiffness: 230,
                          damping: 22,
                        }}
                        className="flex justify-end"
                      >
                        <div className="max-w-[88%] sm:max-w-[78%] rounded-2xl rounded-br-xs bg-white border border-[#e6dfd3] px-4 sm:px-5 py-3.5 text-xs sm:text-sm text-[#5e5245] leading-relaxed shadow-[0_12px_32px_-18px_rgba(36,24,15,0.12)]">
                          <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#c29438] mb-1">
                            White Ink Studio
                          </span>
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Bottom CTA Row after all messages appear */}
            <AnimatePresence>
              {visibleMessages >= totalMessages && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="flex flex-wrap items-center justify-center gap-3 pt-4"
                >
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#fdfaf3] border border-[#e6dfd3] hover:border-[#c29438] pl-2 pr-5 py-1.5 text-xs font-extrabold text-[#181410] transition-colors shadow-xs"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#24180f] text-[#c29438] flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                    Talk to our team
                  </Link>

                  <a
                    href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${encodeURIComponent(
                      "Hi White Ink! I have a question about starting a project."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#24180f] hover:bg-[#160e08] px-4 py-2 text-xs font-bold text-white transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#c29438]" />
                    WhatsApp us
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
