"use client";

import React from "react";
import Image from "@/components/Image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
} from "lucide-react";
import {
  ABOUT_HERO,
  TEAM_MEMBERS,
} from "@/data/about";
import { CLIENT_LOGOS } from "@/data/home";
import AboutStorySection from "@/components/AboutStorySection";
import AboutTeamSection from "@/components/AboutTeamSection";
import ProcessSection from "@/components/ProcessSection";

export default function AboutContent() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero-ambient-bg pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <h1 className="text-[clamp(34px,4.4vw,60px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#181410]">
                {ABOUT_HERO.headline}
              </h1>

              <p className="text-base sm:text-[18.5px] leading-relaxed text-[#5e5245] max-w-2xl font-medium">
                {ABOUT_HERO.subline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#team"
                  className="bg-[#24180f] hover:bg-[#160e08] text-white font-bold text-sm sm:text-[15px] px-7 py-4 rounded-full inline-flex items-center gap-2 transition-all"
                >
                  {ABOUT_HERO.ctaLabel}
                  <ArrowDownRight className="w-4 h-4 text-[#c29438]" />
                </a>
                <Link
                  href="/work"
                  className="bg-white hover:bg-[#fdfaf3] text-[#181410] border border-[#e6dfd3] hover:border-[#c29438] font-semibold text-sm sm:text-[15px] px-6 py-4 rounded-full inline-flex items-center gap-2 transition-all"
                >
                  See our work
                  <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
                </Link>
              </div>
            </motion.div>

            {/* Studio / Founders Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl bg-white p-5 border border-[#e6dfd3] shadow-[0_24px_60px_-20px_rgba(36,24,15,0.12)]">
                <div className="grid grid-cols-2 gap-3.5">
                  {TEAM_MEMBERS.slice(0, 2).map((member, idx) => (
                    <div
                      key={member.name}
                      className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#fdfaf3] border border-[#e6dfd3]"
                    >
                      <Image
                        src={
                          idx === 0
                            ? "/assets/forum-shah.webp"
                            : "/assets/sarthak-shah.webp"
                        }
                        alt={`${member.name} – ${member.role} at White Ink`}
                        fill
                        className="object-cover"
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#181410]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <p className="text-sm font-extrabold leading-tight">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-[#dfc076] font-semibold">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-[#e6dfd3] flex items-center justify-between text-xs font-semibold text-[#5e5245]">
                  <span>Design Studio Ahmedabad</span>
                  <span className="text-[#c29438]">India • UK</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Our Story (Scroll-Drawn SVG Path + Editorial Reveal) */}
      <AboutStorySection />

      {/* 3. Team (Interactive Studio Spotlight + Dynamic Sunlit Background) */}
      <AboutTeamSection />



      {/* 5. Process (5 stages, same as Home) */}
      <ProcessSection />

      {/* 6. Clients & Recognition */}
      <section
        id="recognition"
        className="relative w-full flex flex-col justify-center items-center py-16 sm:py-24 px-3 sm:px-6 md:px-12 bg-[#FAF8F5] border-b border-[#e6dfd3] overflow-hidden"
      >
        <div className="max-w-7xl w-full mx-auto">
          <div className="relative w-full rounded-[24px] sm:rounded-[32px] bg-[#F5EFE6] text-[#141414] border border-[#E8DED0] shadow-xl overflow-hidden p-4 sm:p-7 md:p-8 lg:p-10 flex flex-col lg:block">
            {/* Warm glow */}
            <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#c29438]/[0.08] rounded-full blur-[140px] pointer-events-none" />
            {/* Dot grid */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-20"
              style={{
                backgroundImage: "radial-gradient(rgba(194,148,56,0.2) 1.2px, transparent 1.2px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* ── MOBILE (< lg) ── */}
            <div className="flex lg:hidden flex-col gap-8 relative z-10">
              {/* Heading */}
              <div>
                <h2 className="text-[1.3rem] sm:text-2xl font-black uppercase tracking-tight text-[#141414] leading-tight">
                  CLIENTS &amp; <span className="text-[#c29438]">RECOGNITION</span>
                </h2>
                <p className="mt-2 text-[11px] sm:text-xs text-[#77716A] font-medium leading-relaxed max-w-md">
                  For over 8 years, we have partnered with India and the UK&apos;s top brands delivering branding, high-converting websites, and performance growth solutions.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase text-[#141414]">
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#E8DED0]">400+ Total Brands</span>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#E8DED0]">70+ Healthcare</span>
                  <span className="px-2.5 py-1 rounded-full bg-white border border-[#E8DED0]">50+ Websites</span>
                </div>
              </div>

              {/* 3 horizontal marquee rows */}
              <div className="flex flex-col gap-2 relative overflow-hidden py-1">
                <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-[#F5EFE6] to-transparent z-10 pointer-events-none" />
                <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-[#F5EFE6] to-transparent z-10 pointer-events-none" />
                {[
                  { brands: CLIENT_LOGOS.slice(0, 4), dir: ["-50%", "0%"] as [string, string], dur: 22 },
                  { brands: CLIENT_LOGOS.slice(4, 8), dir: ["0%", "-50%"] as [string, string], dur: 25 },
                  { brands: [...CLIENT_LOGOS.slice(8), ...CLIENT_LOGOS.slice(0, 2)], dir: ["-50%", "0%"] as [string, string], dur: 20 },
                ].map(({ brands, dir, dur }, rowIdx) => (
                  <div key={rowIdx} className="overflow-hidden w-full">
                    <motion.div
                      animate={{ x: dir }}
                      transition={{ duration: dur, ease: "linear", repeat: Infinity }}
                      className="flex gap-2.5 w-max will-change-transform"
                    >
                      {[...brands, ...brands, ...brands].map((c, i) => (
                        <div key={`mob-r${rowIdx}-${i}`} className="shrink-0 w-[110px] h-[75px] sm:w-[130px] sm:h-[85px] bg-white rounded-xl p-2.5 border border-[#E8DED0] shadow-sm flex items-center justify-center overflow-hidden">
                          <Image src={c.logo} alt={c.name} width={120} height={70} className="w-full h-full object-contain" loading="lazy" />
                        </div>
                      ))}
                    </motion.div>
                  </div>
                ))}
              </div>

            </div>

            {/* ── DESKTOP (lg+) ── */}
            <div className="hidden lg:block relative z-10 space-y-10">
              <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left: text */}
                <div className="col-span-5 flex flex-col justify-center space-y-5">
                  <div className="space-y-1 select-none">
                    <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#141414]">
                      CLIENTS &amp; <span className="text-[#c29438]">RECOGNITION</span>
                    </h2>
                    <div className="text-5xl md:text-6xl lg:text-[4.6rem] font-black uppercase tracking-tighter text-[#141414] leading-none">BRANDS</div>
                    <div className="flex flex-wrap items-baseline gap-2 pt-1">
                      <span className="text-3xl lg:text-4xl font-black uppercase tracking-tight text-[#141414]">THAT</span>
                      <span className="text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#c29438]">TRUST US</span>
                    </div>
                    <div className="text-xl lg:text-2xl font-black uppercase tracking-widest text-[#77716A]">WHITE INK DESIGN STUDIO</div>
                  </div>
                  <p className="text-sm text-[#77716A] font-medium leading-relaxed max-w-md">
                    For over 8 years, we have partnered with India and the UK&apos;s top brands delivering branding, high-converting websites, and performance growth solutions.
                  </p>
                  <div className="flex flex-wrap gap-2.5 text-[11px] font-bold uppercase text-[#141414]">
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E8DED0] shadow-sm">400+ Total Brands</span>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E8DED0] shadow-sm">70+ Healthcare</span>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E8DED0] shadow-sm">50+ Websites</span>
                  </div>
                </div>

                {/* Right: 3 vertical scrolling columns */}
                <div className="col-span-7 relative h-[470px] overflow-hidden rounded-2xl">
                  <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#F5EFE6] to-transparent z-20 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F5EFE6] to-transparent z-20 pointer-events-none" />
                  <div className="grid grid-cols-3 gap-4 md:gap-5 h-full">
                    {[
                      { brands: CLIENT_LOGOS.slice(0, 4), anim: ["0%", "-50%"] as [string, string], dur: 18 },
                      { brands: CLIENT_LOGOS.slice(4, 8), anim: ["-50%", "0%"] as [string, string], dur: 22 },
                      { brands: [...CLIENT_LOGOS.slice(8), ...CLIENT_LOGOS.slice(0, 2)], anim: ["0%", "-50%"] as [string, string], dur: 20 },
                    ].map(({ brands, anim, dur }, colIdx) => (
                      <div key={colIdx} className="overflow-hidden h-full">
                        <motion.div
                          animate={{ y: anim }}
                          transition={{ duration: dur, ease: "linear", repeat: Infinity }}
                          className="flex flex-col gap-4 md:gap-5 will-change-transform"
                        >
                          {[...brands, ...brands].map((c, i) => (
                            <div key={`col${colIdx}-${i}`} className="w-full bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-sm border border-[#E8DED0] hover:border-[#c29438] hover:shadow-md transition-all duration-300 flex items-center justify-center aspect-[4/3] group overflow-hidden">
                              <Image src={c.logo} alt={c.name} width={160} height={100} className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                            </div>
                          ))}
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA Banner */}
      <section className="py-16 sm:py-24 hero-ambient-bg border-b border-[#e6dfd3]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
          <div className="rounded-3xl bg-white border border-[#e6dfd3] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_24px_60px_-20px_rgba(36,24,15,0.12)]">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-[clamp(30px,3.8vw,48px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#181410]">
                Let&apos;s ink it!
              </h2>
              <p className="text-sm sm:text-base text-[#5e5245]">
                Tell us about your brand and goals. Our Ahmedabad &amp; London teams reply within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap gap-3.5 shrink-0">
              <Link
                href="/contact"
                className="bg-[#24180f] hover:bg-[#160e08] text-white font-bold text-sm sm:text-[15px] px-7 py-4 rounded-full inline-flex items-center gap-2 transition-all"
              >
                Start a project
                <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
              </Link>
              <Link
                href="/services"
                className="bg-[#fbfaf6] hover:bg-[#fdfaf3] text-[#181410] border border-[#e6dfd3] hover:border-[#c29438] font-bold text-sm sm:text-[15px] px-6 py-4 rounded-full transition-all"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
