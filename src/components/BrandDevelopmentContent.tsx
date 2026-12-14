"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "@/components/Image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Layers,
  MessageCircle,
  MessageSquare,
  RefreshCw,
  Rocket,
  Search,
  Sparkles,
} from "lucide-react";
import { SITE_META } from "@/data/home";
import LogoPortfolioShowcase from "@/components/LogoPortfolioShowcase";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import {
  BRAND_DEV_HERO,
  BRAND_DEV_INCLUDED_ITEMS,
  BRAND_DEV_PAIN_POINTS,
  BRAND_DEV_TRUST_CLIENTS,
  BRAND_DEV_TRUST_STATS,
  BRAND_FAQS,
  BRAND_PACKAGES,
  BRAND_PROCESS_STEPS,
  BRAND_RELATED_SERVICES,
  BRAND_STAGE_OPTIONS,
} from "@/data/brandDevelopment";

const PAIN_DUMMY_IMAGES = [
  "/assets/wellscience.webp",
  "/assets/pushpam.webp",
  "/assets/hero-3d-mockup.png",
  "/assets/felke.webp",
];

const PAIN_EDITORIAL_TAGS = [
  "01 / DIFFERENTIATION",
  "02 / FRAGMENTED LOOK",
  "03 / LAUNCH CLARITY",
  "04 / SCALE-UP FIT",
];

const INCLUDED_PREVIEWS = [
  { image: "/assets/wellscience.webp", label: "Discovery Workshop" },
  { image: "/assets/pushpam.webp", label: "Market & Audience" },
  { image: "/assets/felke.webp", label: "Positioning & Strategy" },
  { image: "/assets/wand.webp", label: "Voice & Messaging" },
  { image: "/assets/pmaurajewels.webp", label: "Visual Identity" },
  { image: "/assets/hero-3d-mockup.png", label: "Brand Guidelines" },
];

const STAGE_IMAGES = ["/assets/pushpam.webp", "/assets/wellscience.webp"];

const PROCESS_STEP_ICONS = [
  Compass,
  Search,
  Layers,
  MessageSquare,
  Sparkles,
  BookOpen,
  Rocket,
];

function TrustCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const decimals =
    match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(target * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

function EditorialPainBlock({
  pain,
  idx,
  image,
  onAction,
}: {
  pain: { title: string; detail: string };
  idx: number;
  image: string;
  onAction: () => void;
}) {
  const blockRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ["start end", "end start"],
  });

  const mediaY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [26, -26]
  );
  const mediaScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduceMotion ? [1, 1, 1] : [1.06, 1.02, 1.0]
  );
  const railY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [14, -14]
  );

  return (
    <div
      ref={blockRef}
      className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-10 sm:py-14 border-t border-[#e6dfd3] first:border-t-0"
    >
      <motion.span
        style={{ y: railY }}
        aria-hidden="true"
        className="hidden xl:block absolute -left-8 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] rotate-180 text-[10px] font-bold tracking-[0.26em] uppercase text-[#5e5245]/60 select-none"
      >
        {PAIN_EDITORIAL_TAGS[idx % PAIN_EDITORIAL_TAGS.length]}
      </motion.span>

      <div className="lg:col-span-6 space-y-5">
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs font-bold uppercase tracking-[0.22em] text-[#c29438]"
        >
          {PAIN_EDITORIAL_TAGS[idx % PAIN_EDITORIAL_TAGS.length]}
        </motion.p>

        <motion.h3
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(24px,2.8vw,36px)] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#181410]"
        >
          {pain.title}
        </motion.h3>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm sm:text-base text-[#5e5245] leading-relaxed max-w-lg"
        >
          {pain.detail}
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="pt-1"
        >
          <button
            type="button"
            onClick={onAction}
            className="group inline-flex items-center gap-3 text-sm font-bold text-[#181410] hover:text-[#c29438] transition-colors cursor-pointer"
          >
            <span>Fix this with White Ink</span>
            <span className="h-[1.5px] w-7 bg-[#c29438] group-hover:w-12 transition-all duration-300" />
            <ArrowRight className="w-4 h-4 text-[#c29438] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-6"
      >
        <div className="relative aspect-[4/3.6] sm:aspect-[4/3.3] w-full rounded-3xl overflow-hidden bg-white border border-[#e6dfd3] shadow-[0_22px_55px_-26px_rgba(36,24,15,0.16)]">
          <motion.div
            style={{ y: mediaY, scale: mediaScale }}
            className="absolute inset-0 will-change-transform"
          >
            <Image src={image} alt={pain.title} fill className="object-cover" />
          </motion.div>
          <span
            aria-hidden="true"
            className="hidden sm:block absolute right-3 bottom-4 [writing-mode:vertical-rl] text-[10px] font-bold tracking-[0.24em] uppercase text-white/85 drop-shadow-sm select-none"
          >
            WHITE INK STUDIO
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function StageExpandDeck({
  selectedStage,
  onSelectStage,
}: {
  selectedStage: string;
  onSelectStage: (stageId: string) => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div>
      {/* Desktop: Expand-on-Hover Horizontal Cards */}
      <div className="hidden lg:flex flex-row gap-5 items-stretch h-[310px]">
        {BRAND_STAGE_OPTIONS.map((stage, idx) => {
          const isActive = activeIdx === idx;
          const isSelected = selectedStage === stage.id;
          const Icon = idx === 0 ? Rocket : RefreshCw;

          return (
            <div
              key={stage.id}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => onSelectStage(stage.id)}
              style={{
                flex: isActive ? 2.1 : 1,
                transition: "flex 520ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={`relative rounded-[28px] border overflow-hidden cursor-pointer select-none shadow-[0_18px_45px_-22px_rgba(36,24,15,0.12)] ${
                isActive
                  ? "bg-gradient-to-br from-[#ffffff] via-[#faf6ec] to-[#ece0c6] border-[#d8c7a3]"
                  : "bg-gradient-to-br from-[#ffffff] via-[#f8f3e7] to-[#e6d8ba] border-[#e6dfd3] hover:border-[#c29438]"
              } ${isSelected ? "ring-2 ring-[#c29438]/60" : ""}`}
            >
              <div className="h-full p-7 flex items-stretch justify-between gap-6">
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#c29438]" />
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#c29438]">
                        {stage.code}
                      </span>
                      {isActive && (
                        <span className="text-[11px] font-semibold text-[#5e5245] truncate">
                          • {stage.bestFor}
                        </span>
                      )}
                    </div>

                    <h3 className="text-[clamp(22px,2vw,28px)] font-extrabold text-[#181410] leading-snug">
                      {stage.title}
                    </h3>

                    <div
                      className={`transition-all duration-400 ${
                        isActive
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-2 pointer-events-none h-0 overflow-hidden"
                      }`}
                    >
                      <p className="text-sm text-[#5e5245] leading-relaxed line-clamp-3">
                        {stage.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <span className="text-xs sm:text-sm font-bold text-[#181410]">
                      Choose this option
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-[#c29438] text-[#181410]"
                          : "border border-[#181410]/25 bg-white/60 text-[#181410]"
                      }`}
                    >
                      {isActive ? (
                        <ArrowRight className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </div>

                <div
                  className={`relative rounded-2xl overflow-hidden bg-white border border-[#e6dfd3] shrink-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "w-[44%] opacity-100 scale-100"
                      : "w-0 opacity-0 scale-95 border-0"
                  }`}
                >
                  <Image
                    src={STAGE_IMAGES[idx % STAGE_IMAGES.length]}
                    alt={stage.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet Responsive */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-5">
        {BRAND_STAGE_OPTIONS.map((stage, idx) => {
          const isSelected = selectedStage === stage.id;
          return (
            <div
              key={stage.id}
              onClick={() => onSelectStage(stage.id)}
              className={`rounded-[26px] border p-6 flex flex-col justify-between gap-5 cursor-pointer bg-gradient-to-br from-[#ffffff] via-[#faf6ec] to-[#ece0c6] ${
                isSelected ? "border-[#c29438] ring-2 ring-[#c29438]/40" : "border-[#e6dfd3]"
              }`}
            >
              <div className="space-y-3">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#c29438]">
                  {stage.code} • {stage.bestFor}
                </span>
                <h3 className="text-xl font-extrabold text-[#181410]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#5e5245] leading-relaxed">
                  {stage.description}
                </p>
              </div>
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#e6dfd3]">
                <Image
                  src={STAGE_IMAGES[idx % STAGE_IMAGES.length]}
                  alt={stage.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#181410]">
                  Choose this option
                </span>
                <span className="w-8 h-8 rounded-full bg-[#c29438] text-[#181410] flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BrandProcessJourneySection({ onBookCall }: { onBookCall: () => void }) {
  const [activeStep, setActiveStep] = useState(0);
  const total = BRAND_PROCESS_STEPS.length;

  const goPrev = () => setActiveStep((s) => Math.max(0, s - 1));
  const goNext = () => setActiveStep((s) => Math.min(total - 1, s + 1));

  return (
    <section className="py-16 sm:py-22 bg-[#fbfaf6] border-b border-[#e6dfd3] overflow-hidden">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-9 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-[clamp(30px,3.8vw,46px)] font-extrabold text-[#181410] leading-[1.08] tracking-[-0.025em]">
              Our branding process
            </h2>
            <p className="text-[clamp(22px,2.8vw,34px)] font-bold text-[#5e5245]/60 leading-tight tracking-[-0.02em]">
              (7 simple steps • 3–6 weeks)
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={goPrev}
              disabled={activeStep === 0}
              aria-label="Previous step"
              className="w-11 h-11 rounded-full bg-white border border-[#e6dfd3] hover:border-[#c29438] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center text-[#181410] transition-all cursor-pointer shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={activeStep === total - 1}
              aria-label="Next step"
              className="w-11 h-11 rounded-full bg-[#24180f] hover:bg-[#160e08] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center text-white transition-all cursor-pointer shadow-sm"
            >
              <ArrowRight className="w-4 h-4 text-[#c29438]" />
            </button>
          </div>
        </div>

        {/* Single-Row Journey Cards Stage */}
        <div className="relative h-[265px] sm:h-[280px] flex items-center">
          <div className="relative w-full h-full">
            {BRAND_PROCESS_STEPS.map((st, idx) => {
              const offset = idx - activeStep;
              const Icon = PROCESS_STEP_ICONS[idx % PROCESS_STEP_ICONS.length];
              const isActive = offset === 0;
              const isPast = offset < 0;

              const xPx = offset * 340;
              const scale = isPast ? Math.max(0.76, 1 + offset * 0.12) : 1;
              const opacity = isPast
                ? offset === -1
                  ? 0.48
                  : offset === -2
                  ? 0.16
                  : 0
                : offset <= 2
                ? 1
                : offset === 3
                ? 0.45
                : 0;
              const blurPx = isPast ? Math.min(6, Math.abs(offset) * 3) : 0;

              return (
                <motion.div
                  key={st.step}
                  onClick={() => setActiveStep(idx)}
                  animate={{
                    x: xPx,
                    y: 0,
                    scale,
                    opacity,
                    filter: `blur(${blurPx}px)`,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 190,
                    damping: 25,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex: isActive ? 30 : 20 - Math.abs(offset),
                    pointerEvents: opacity > 0.1 ? "auto" : "none",
                  }}
                  className={`absolute top-4 left-0 sm:left-24 lg:left-40 w-[275px] sm:w-[320px] h-[230px] sm:h-[245px] rounded-3xl bg-white border p-6 flex flex-col justify-between cursor-pointer select-none ${
                    isActive
                      ? "border-[#c29438]/75 shadow-[0_24px_55px_-22px_rgba(36,24,15,0.18)]"
                      : "border-[#e6dfd3] shadow-[0_14px_34px_-20px_rgba(36,24,15,0.1)]"
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#181410] leading-snug">
                        {st.title}
                      </h3>
                      <span className="shrink-0 text-[10px] font-bold text-[#c29438] bg-[#fdfaf3] border border-[#e6dfd3] px-2.5 py-0.5 rounded-full">
                        {st.time}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#5e5245] leading-relaxed">
                      {st.detail}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#181410]" />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#5e5245]/60">
                      Step {st.step}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Numbered Stepper Track */}
        <div className="relative pt-3">
          <div className="absolute left-2 right-2 top-1/2 -translate-y-1/2 h-[1.5px] bg-[#e6dfd3]" />

          <div className="relative z-10 flex items-center gap-2 overflow-x-auto py-1">
            {BRAND_PROCESS_STEPS.map((st, idx) => {
              const isActive = idx === activeStep;
              const isDone = idx < activeStep;
              return (
                <React.Fragment key={st.step}>
                  <motion.button
                    layout
                    transition={{ type: "spring", stiffness: 240, damping: 26 }}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer border ${
                      isActive
                        ? "bg-[#24180f] text-white border-[#24180f] shadow-sm"
                        : isDone
                        ? "bg-[#fdfaf3] text-[#c29438] border-[#c29438]/60"
                        : "bg-white text-[#5e5245] border-[#e6dfd3] hover:border-[#c29438]"
                    }`}
                  >
                    {st.step}
                  </motion.button>

                  {idx === activeStep && idx < total - 1 && (
                    <motion.div
                      layout
                      className="flex-1 min-w-[28px] h-[1.5px] bg-[#c29438]/50"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onBookCall}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#24180f] text-white text-xs font-bold hover:bg-[#160e08] transition-colors cursor-pointer"
          >
            Start step 1: book a call
            <ArrowRight className="w-3.5 h-3.5 text-[#c29438]" />
          </button>
        </div>
      </div>
    </section>
  );
}

function SpotlightBorder({
  children,
  className = "",
  size = 460,
  intensity = 0.65,
}: {
  children: React.ReactNode;
  className?: string;
  size?: number;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spot-x", "-9999px");
    el.style.setProperty("--spot-y", "-9999px");
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--spot-x": "-9999px",
          "--spot-y": "-9999px",
          "--spot-size": `${size}px`,
        } as React.CSSProperties
      }
      className={`group/spot relative rounded-2xl p-[1px] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300"
        style={{
          padding: "1px",
          background: `radial-gradient(circle var(--spot-size) at var(--spot-x) var(--spot-y), rgba(194,148,56,${intensity}), transparent 60%)`,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

export default function BrandDevelopmentContent() {
  const [selectedStage, setSelectedStage] = useState("New brand launch");
  const [selectedPackage, setSelectedPackage] = useState("Brand Builder");
  const [hoveredIncluded, setHoveredIncluded] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const scrollToForm = (opts?: { stage?: string; pkg?: string }) => {
    if (opts?.stage) setSelectedStage(opts.stage);
    if (opts?.pkg) setSelectedPackage(opts.pkg);
    const el = document.getElementById("brand-discovery-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummary = encodeURIComponent(
    `Hi White Ink! I'm interested in Brand Development.\nName: ${
      name || "-"
    }\nPhone: ${phone || "-"}\nBusiness: ${business || "-"}\nStage: ${
      selectedStage
    }\nPackage: ${selectedPackage}\nMessage: ${message || "-"}`
  );

  return (
    <>
      {/* 1. HERO SECTION (Matching Reference Layout in White Ink Light Theme) */}
      <section className="hero-ambient-bg relative overflow-hidden pt-28 sm:pt-32 pb-0 border-b border-[#e6dfd3]">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5 pb-10 sm:pb-12"
            >
              <h1 className="text-[clamp(32px,4.2vw,54px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#181410]">
                {BRAND_DEV_HERO.h1}
              </h1>

              <p className="text-sm sm:text-base text-[#5e5245] leading-relaxed max-w-xl">
                {BRAND_DEV_HERO.subline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToForm()}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#c29438] hover:bg-[#ad8027] text-[#181410] text-sm font-extrabold transition-colors cursor-pointer shadow-[0_10px_26px_-10px_rgba(194,148,56,0.55)]"
                >
                  {BRAND_DEV_HERO.primaryCta}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#fdfaf3] border border-[#e6dfd3] hover:border-[#c29438] text-sm font-bold text-[#181410] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#c29438]" />
                  {BRAND_DEV_HERO.secondaryCta}
                </a>
              </div>
            </motion.div>

            {/* Right Column: Portrait + Concentric Rings + Floating Client Logos */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative h-[350px] sm:h-[410px] flex items-end justify-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full opacity-70 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(194,148,56,0.28) 0%, rgba(251,250,246,0) 72%)",
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 w-[270px] h-[270px] sm:w-[370px] sm:h-[370px] rounded-full border border-[#c29438]/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 w-[190px] h-[190px] sm:w-[260px] sm:h-[260px] rounded-full border border-[#c29438]/20"
              />

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-6 left-4 sm:left-12 z-20 w-15 h-15 sm:w-18 sm:h-18 rounded-2xl bg-white/95 border border-[#e6dfd3] shadow-[0_14px_30px_-12px_rgba(36,24,15,0.2)] p-2.5 -rotate-12 flex items-center justify-center"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={BRAND_DEV_TRUST_CLIENTS[0].logo}
                    alt={BRAND_DEV_TRUST_CLIENTS[0].name}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute top-4 right-6 sm:right-14 z-20 w-15 h-15 sm:w-18 sm:h-18 rounded-2xl bg-white/95 border border-[#e6dfd3] shadow-[0_14px_30px_-12px_rgba(36,24,15,0.2)] p-2.5 rotate-12 flex items-center justify-center"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={BRAND_DEV_TRUST_CLIENTS[1].logo}
                    alt={BRAND_DEV_TRUST_CLIENTS[1].name}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute bottom-24 left-2 sm:left-6 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/95 border border-[#e6dfd3] shadow-[0_14px_30px_-12px_rgba(36,24,15,0.2)] p-2 -rotate-6 flex items-center justify-center"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={BRAND_DEV_TRUST_CLIENTS[2].logo}
                    alt={BRAND_DEV_TRUST_CLIENTS[2].name}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
                className="absolute bottom-16 right-3 sm:right-8 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/95 border border-[#e6dfd3] shadow-[0_14px_30px_-12px_rgba(36,24,15,0.2)] p-2 rotate-6 flex items-center justify-center"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={BRAND_DEV_TRUST_CLIENTS[3].logo}
                    alt={BRAND_DEV_TRUST_CLIENTS[3].name}
                    fill
                    className="object-contain"
                  />
                </div>
              </motion.div>

              <div className="relative z-10 w-[260px] sm:w-[325px] h-[330px] sm:h-[390px]">
                <Image
                  src="/assets/Team-Photos/ChatGPT Image Aug 6, 2026, 09_32_54 AM (7).png"
                  alt="White Ink Brand Development Lead"
                  fill
                  className="object-contain object-bottom"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP (Count-up Numbers + Auto-Floating Left -> Right Logos) */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#e6dfd3] overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <p className="text-base sm:text-lg font-extrabold text-[#181410]">
              40+ brands trust White Ink for branding
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
              {BRAND_DEV_TRUST_STATS.map((st, idx) => (
                <motion.div
                  key={st.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.08 }}
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#181410] tabular-nums">
                    <TrustCounter value={st.value} />
                  </p>
                  <p className="text-xs font-medium text-[#5e5245]">{st.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="relative pt-6 border-t border-[#f0ebe1] overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

            <motion.div
              className="flex items-center gap-5 w-max"
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 24, ease: "linear", repeat: Infinity }}
            >
              {[...BRAND_DEV_TRUST_CLIENTS, ...BRAND_DEV_TRUST_CLIENTS].map(
                (client, idx) => (
                  <div
                    key={`${client.name}-${idx}`}
                    className="shrink-0 w-[165px] sm:w-[205px] h-20 sm:h-24 rounded-2xl bg-[#fbfaf6] border border-[#e6dfd3]/80 px-5 flex items-center justify-center"
                  >
                    <div className="relative w-full h-12 sm:h-14">
                      <Image
                        src={client.logo}
                        alt={`${client.name} – branding client of White Ink`}
                        fill
                        className="object-contain opacity-85 hover:opacity-100 transition-opacity"
                      />
                    </div>
                  </div>
                )
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. PROBLEMS WE SOLVE (Editorial Split Layout with Scroll Parallax) */}
      <section className="py-16 sm:py-22 bg-[#fbfaf6] border-b border-[#e6dfd3]">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold text-[#181410] leading-tight">
                Struggling with branding? You&apos;re not alone
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#181410] hover:text-[#c29438] transition-colors cursor-pointer self-start md:self-auto"
            >
              Talk to an expert
              <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
            </button>
          </div>

          <div>
            {BRAND_DEV_PAIN_POINTS.map((pain, idx) => (
              <EditorialPainBlock
                key={pain.title}
                pain={pain}
                idx={idx}
                image={PAIN_DUMMY_IMAGES[idx % PAIN_DUMMY_IMAGES.length]}
                onAction={() => scrollToForm()}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHAT YOU GET (Architectural Horizontal Rows) */}
      <section className="py-16 sm:py-22 bg-white border-b border-[#e6dfd3] overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
                What&apos;s included
              </span>
              <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold text-[#181410]">
                Brand Development Services We Offer
              </h2>
            </div>
            <a
              href="#packages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#24180f] text-white text-xs font-bold hover:bg-[#160e08] transition-colors self-start md:self-auto"
            >
              See packages
              <ArrowRight className="w-3.5 h-3.5 text-[#c29438]" />
            </a>
          </div>

          <div className="border-t border-[#e6dfd3]">
            {BRAND_DEV_INCLUDED_ITEMS.map((item, idx) => {
              const isHovered = hoveredIncluded === idx;
              const preview = INCLUDED_PREVIEWS[idx % INCLUDED_PREVIEWS.length];

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredIncluded(idx)}
                  onMouseLeave={() => setHoveredIncluded(null)}
                  className={`relative grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6 py-6 sm:py-7 border-b border-[#e6dfd3] transition-colors duration-200 ${
                    isHovered ? "bg-[#fdfaf3]/85" : "bg-transparent"
                  }`}
                >
                  <div className="lg:col-span-1 flex items-center">
                    <span
                      className={`text-xs font-extrabold tracking-widest transition-colors ${
                        isHovered ? "text-[#c29438]" : "text-[#5e5245]/70"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="lg:col-span-4 relative flex items-center gap-3">
                    <h3
                      className={`text-[clamp(20px,2vw,28px)] font-extrabold leading-tight tracking-[-0.02em] transition-colors duration-200 ${
                        isHovered ? "text-[#181410]" : "text-[#5e5245]"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <AnimatePresence>
                      {isHovered && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.75 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.75 }}
                          transition={{ duration: 0.2 }}
                          className="hidden sm:inline-flex shrink-0 items-center px-2.5 py-1 rounded-full bg-[#c29438] text-[#181410] text-[10px] font-extrabold uppercase tracking-wider"
                        >
                          Included
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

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
                          className="absolute z-20 w-[142px] h-[94px] rounded-2xl overflow-hidden bg-white border-2 border-white shadow-[0_22px_45px_-12px_rgba(24,20,16,0.32)] pointer-events-none"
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

                  <div className="lg:col-span-4">
                    <p className="text-sm sm:text-[15px] text-[#5e5245] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="lg:col-span-1 flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() => scrollToForm()}
                      aria-label={`Enquire about ${item.title}`}
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer ${
                        isHovered
                          ? "bg-[#24180f] border-[#24180f] text-[#c29438] scale-105"
                          : "bg-[#fbfaf6] border-[#e6dfd3] text-[#181410] hover:border-[#c29438]"
                      }`}
                    >
                      {isHovered ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : (
                        <ArrowRight className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. NEW BRAND OR REBRAND (Expand-on-Hover Horizontal Cards) */}
      <section className="py-16 sm:py-22 bg-[#fdfaf3] border-b border-[#e6dfd3] overflow-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9 space-y-8">
          <div className="space-y-2 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
              New brand or rebrand?
            </span>
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold text-[#181410] leading-tight">
              Starting fresh or starting over?
            </h2>
          </div>

          <StageExpandDeck
            selectedStage={selectedStage}
            onSelectStage={(stageId) => scrollToForm({ stage: stageId })}
          />
        </div>
      </section>

      {/* 6. HOW WE WORK (7 STEPS JOURNEY) */}
      <BrandProcessJourneySection onBookCall={() => scrollToForm()} />

      {/* 7. RECENT WORK (3D Sphere + Distributed Projects Grid) */}
      <LogoPortfolioShowcase heading="Our branding portfolio" />

      {/* 8. PACKAGES & PRICING (SpotlightBorder + Bottom-Up Staggered Reveal) */}
      <section
        id="packages"
        className="relative w-full bg-[#fdfaf3] py-16 sm:py-22 border-b border-[#e6dfd3] overflow-hidden"
      >
        <div className="mx-auto max-w-[1260px] px-5 sm:px-9">
          <div className="mb-12 sm:mb-14 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#e6dfd3] px-3.5 py-1 text-xs font-bold text-[#5e5245]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c29438]" />
                  Packages
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(24px,3.1vw,40px)] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#181410] lg:whitespace-nowrap"
              >
                Branding cost in India: packages and prices
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xs text-sm text-[#5e5245] lg:text-right leading-relaxed"
            >
              Fixed-scope brand development packages with clear milestones and launch kits.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch pt-2">
            {BRAND_PACKAGES.map((pkg, idx) => {
              const numericPrice = pkg.price.replace("Starting from ", "");
              return (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.22 + idx * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <SpotlightBorder size={460} intensity={0.7} className="h-full">
                    <div
                      className={`relative flex h-full flex-col rounded-2xl border p-7 sm:p-8 transition-shadow ${
                        pkg.popular
                          ? "bg-[#fbf5e6] border-[#d8c18e] shadow-[0_24px_60px_-24px_rgba(194,148,56,0.32)]"
                          : "bg-white border-[#e6dfd3] shadow-[0_14px_40px_-22px_rgba(36,24,15,0.09)]"
                      }`}
                    >
                      {pkg.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-[#b88628]/30 bg-[#c29438] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#181410] shadow-xs">
                          Most popular
                        </div>
                      )}

                      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5e5245]">
                        {pkg.name}
                      </div>
                      <div className="mt-3 border-t border-[#e6dfd3]" />

                      <div className="mt-8 space-y-1">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#c29438]">
                          Starting from
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-[2.5rem] leading-none font-extrabold tracking-tight text-[#181410]">
                            {numericPrice}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#5e5245]">
                        {pkg.timeline} • {pkg.scope}
                      </p>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={() => scrollToForm({ pkg: pkg.name })}
                          className={`group/btn relative inline-flex h-10 items-center justify-center overflow-hidden rounded-full px-5 text-xs font-extrabold transition-colors cursor-pointer ${
                            pkg.popular
                              ? "bg-[#24180f] text-white hover:bg-[#160e08]"
                              : "bg-[#fbfaf6] text-[#181410] border border-[#e6dfd3] hover:border-[#c29438] hover:bg-white"
                          }`}
                        >
                          <span className="relative inline-flex overflow-hidden">
                            <span className="transition-transform duration-300 group-hover/btn:-translate-y-full">
                              Get a fixed quote
                            </span>
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 translate-y-full transition-transform duration-300 group-hover/btn:translate-y-0"
                            >
                              Get a fixed quote
                            </span>
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 ml-2 text-[#c29438]" />
                        </button>
                      </div>

                      <ul className="mt-7 flex flex-1 flex-col">
                        {pkg.features.map((feat, fIdx) => (
                          <li
                            key={feat}
                            className={`flex items-center gap-3 py-3.5 text-sm text-[#181410]/90 ${
                              fIdx !== 0 ? "border-t border-[#e6dfd3]/80" : ""
                            }`}
                          >
                            <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-[#c29438]/40 bg-[#fdfaf3]">
                              <Check className="w-3 h-3 text-[#c29438]" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightBorder>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CLIENT REVIEWS (Home Page 3D Spiral Reviews) */}
      <TestimonialsSection />

      {/* 10. FAQS (WhatsApp Chat Thread Animation) */}
      <FaqSection faqs={BRAND_FAQS} heading="Brand Development FAQs" />

      {/* 11. FINAL CTA + FORM */}
      <section
        id="brand-discovery-form"
        className="py-16 sm:py-22 bg-[#fdfaf3] border-b border-[#e6dfd3]"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#e6dfd3] text-xs font-bold text-[#5e5245]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c29438]" />
                Free brand discovery call
              </span>
              <h2 className="text-[clamp(30px,4vw,46px)] font-extrabold text-[#181410] leading-tight">
                Let&apos;s ink it!
              </h2>
              <p className="text-sm sm:text-base text-[#5e5245] leading-relaxed">
                Ready to get started with branding? Book a free brand discovery
                call with our branding agency in Ahmedabad. We reply within 24
                hours. No obligation.
              </p>
              <div className="pt-2 space-y-1 text-xs sm:text-sm font-semibold text-[#181410]">
                <p>✓ Selected stage: {selectedStage}</p>
                <p>✓ Selected package: {selectedPackage}</p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-8 shadow-[0_18px_50px_-22px_rgba(36,24,15,0.1)]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#c29438] mx-auto" />
                  <h3 className="text-2xl font-extrabold text-[#181410]">
                    Discovery call request received!
                  </h3>
                  <p className="text-sm text-[#5e5245] max-w-md mx-auto">
                    Thank you, {name || "friend"}. Our brand strategy team will
                    reach out within 24 hours to schedule your discovery call.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-full border border-[#e6dfd3] text-xs font-bold text-[#5e5245] cursor-pointer"
                  >
                    Submit another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 81605 11477"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Business / Brand
                      </label>
                      <input
                        type="text"
                        value={business}
                        onChange={(e) => setBusiness(e.target.value)}
                        placeholder="Brand name"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Brand Stage
                      </label>
                      <select
                        value={selectedStage}
                        onChange={(e) => setSelectedStage(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      >
                        {BRAND_STAGE_OPTIONS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Package / Budget
                      </label>
                      <select
                        value={selectedPackage}
                        onChange={(e) => setSelectedPackage(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      >
                        {BRAND_PACKAGES.map((p) => (
                          <option key={p.name} value={p.name}>
                            {p.name} ({p.price})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#181410] mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your brand stage, goals, or launch timeline..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410] resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="px-7 py-3.5 rounded-full bg-[#24180f] hover:bg-[#160e08] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      LET&apos;S INK IT!
                      <ArrowRight className="w-4 h-4 text-[#c29438]" />
                    </button>
                    <a
                      href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${whatsappSummary}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3.5 rounded-full bg-[#fbfaf6] border border-[#e6dfd3] hover:border-[#c29438] text-sm font-bold text-[#181410] inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#c29438]" />
                      WhatsApp us
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 12. RELATED SERVICES */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9 space-y-8">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#c29438]">
              Related services
            </span>
            <h2 className="text-[clamp(24px,3.2vw,34px)] font-extrabold text-[#181410]">
              You may also need
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRAND_RELATED_SERVICES.map((svc) => (
              <Link
                key={svc.name}
                href={svc.href}
                className="group rounded-2xl bg-[#fbfaf6] border border-[#e6dfd3] hover:border-[#c29438] p-6 flex flex-col justify-between space-y-4 transition-colors"
              >
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-[#181410] group-hover:text-[#c29438] transition-colors">
                    {svc.name}
                  </h3>
                  <p className="text-sm text-[#5e5245] leading-relaxed">
                    {svc.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#181410]">
                  View {svc.anchorText}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#c29438]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
