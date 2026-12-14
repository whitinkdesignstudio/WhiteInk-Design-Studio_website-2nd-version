"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "@/components/Image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Star } from "lucide-react";
import { HERO_DATA, SITE_META } from "@/data/home";

const CYCLING_WORDS = [
  "WEBSITE",
  "GRAPHICS",
  "VIDEO EDITING",
  "MAGIC",
  "GROWTH",
];

const SHOWCASE_CARDS = [
  {
    title: "Devikrupa",
    tag: "E-commerce",
    image: "/assets/devikrupa.webp",
    href: "/work/devikrupa-kidswear",
  },
  {
    title: "House of Pushpam",
    tag: "Luxury Jewellery",
    image: "/assets/pushpam.webp",
    href: "/work/house-of-pushpam",
  },
  {
    title: "Gut Too Good",
    tag: "D2C Packaging",
    image: "/assets/guttoogood.webp",
    href: "/work/gut-too-good",
  },
  {
    title: "WellScience",
    tag: "Healthcare & Web",
    image: "/assets/wellscience.webp",
    href: "/work/wellscience",
  },
  {
    title: "PM Aura Jewels",
    tag: "Product & Web",
    image: "/assets/pmaurajewels.webp",
    href: "/work/pm-aura-jewels",
  },
  {
    title: "Wand Fragrance",
    tag: "Brand Identity",
    image: "/assets/wand.webp",
    href: "/work/wand-fragrance",
  },
  {
    title: "Felke Remedies",
    tag: "Pharma & Brand",
    image: "/assets/felke.webp",
    href: "/work/felke-remedies",
  },
  {
    title: "Vioniq",
    tag: "UI/UX & Growth",
    image: "/assets/vioniq.webp",
    href: "/work/vioniq",
  },
  {
    title: "Sealwell",
    tag: "B2B Portal",
    image: "/assets/sealwell.webp",
    href: "/work/sealwell-packaging",
  },
  {
    title: "Dr. Harshil Shah",
    tag: "Healthcare SEO",
    image: "/assets/dr-harshil-shah.webp",
    href: "/work/dr-harshil-shah",
  },
];

function CyclingWord() {
  const [wordIndex, setWordIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(CYCLING_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = CYCLING_WORDS[wordIndex];
    let delay = isDeleting ? 50 : 90;

    if (!isDeleting && typedLength === currentWord.length) {
      delay = 1600;
    } else if (isDeleting && typedLength === 0) {
      delay = 200;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && typedLength < currentWord.length) {
        setTypedLength((l) => l + 1);
      } else if (!isDeleting && typedLength === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && typedLength > 0) {
        setTypedLength((l) => l - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % CYCLING_WORDS.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [typedLength, isDeleting, wordIndex]);

  const visibleText = CYCLING_WORDS[wordIndex].slice(0, typedLength);

  return (
    <span className="inline-flex items-center justify-center">
      <span className="relative inline-block px-2.5 sm:px-3 py-0.5 rounded-lg sm:rounded-xl bg-[#24180f] text-[#fbfaf6]">
        {visibleText}
      </span>
      <span
        aria-hidden="true"
        className="inline-block w-[3px] h-[0.88em] bg-[#181410] ml-1 animate-pulse"
      />
    </span>
  );
}

export default function HeroSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pausedRef = useRef(false);
  const dragRef = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    moved: 0,
    velocity: 0,
    spacing: 225,
  });

  // 3-Stage Choreography + Pointer Drag/Swipe (zero React re-renders for 60fps smoothness):
  // 1) Stacked in center briefly (0 -> 1.35s)
  // 2) Smoothly fan out into concave panoramic arc (1.35s -> 2.15s)
  // 3) Smoothly glide Right -> Left with increased spacing, drag inertia & zero vertical bobbing
  useEffect(() => {
    const N = SHOWCASE_CARDS.length;
    const startTime = performance.now();
    let phase = 0;
    let lastTime = startTime;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const fanRaw = Math.max(0, Math.min(1, (elapsed - 1.35) / 0.8));
      const fanProgress = 1 - Math.pow(1 - fanRaw, 3);

      const driftRaw = Math.max(0, Math.min(1, (elapsed - 2.05) / 0.6));
      const driftRamp = driftRaw * driftRaw * (3 - 2 * driftRaw);

      if (!dragRef.current.active) {
        if (Math.abs(dragRef.current.velocity) > 0.0005) {
          phase = (phase + dragRef.current.velocity + N) % N;
          dragRef.current.velocity *= 0.92;
        } else if (driftRamp > 0 && !pausedRef.current) {
          // Increasing phase moves rel = i - phase leftward (Right -> Left)
          phase = (phase + dt * 0.38 * driftRamp) % N;
        }
      }

      const stageWidth = stageRef.current?.clientWidth || 1280;
      const isMobile = stageWidth < 640;
      const radius = isMobile ? 275 : Math.min(440, stageWidth * 0.35);
      const zRingCenter = isMobile ? 95 : 190;
      dragRef.current.spacing = isMobile ? 140 : 210;

      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let rel = (i - phase) % N;
        if (rel > N / 2) rel -= N;
        if (rel < -N / 2) rel += N;

        // Angle around the circular gallery (viewer sits inside the ring)
        const theta = (rel / N) * Math.PI * 2;
        const absDeg = Math.abs((theta * 180) / Math.PI);

        // True circular coordinates:
        // At theta = 0 (directly ahead), z = zRingCenter - radius (farthest)
        // Towards sides (|theta| -> 75°), z comes closer to viewer -> naturally larger!
        const targetX = radius * Math.sin(theta);
        const targetZ = zRingCenter - radius * Math.cos(theta);
        const targetRotateY = -((theta * 180) / Math.PI);

        const x = targetX * fanProgress;
        const z = -220 + (targetZ + 220) * fanProgress;
        const rotateY = targetRotateY * fanProgress;
        const scale = 0.88 + 0.12 * fanProgress;

        // Smoothly fade out cards passing beyond ±68°..86° (behind viewer's peripheral vision)
        const peripheralFade =
          absDeg <= 66 ? 1 : absDeg >= 86 ? 0 : 1 - (absDeg - 66) / 20;
        const stackOpacity = i === 3 ? 1 : fanProgress;
        const opacity = peripheralFade * stackOpacity;

        const zIndex =
          fanProgress < 0.2
            ? i === 3
              ? 30
              : 10
            : Math.round(absDeg) + 10;

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(
          2
        )}px), -50%, ${z.toFixed(2)}px) rotateY(${rotateY.toFixed(
          2
        )}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.2 ? "auto" : "none";
      }

      rafId = requestAnimationFrame(tick);
    };

    const handlePointerMoveWindow = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.lastX;
      dragRef.current.lastX = e.clientX;
      dragRef.current.moved += Math.abs(dx);
      const deltaPhase = -dx / dragRef.current.spacing;
      phase = (phase + deltaPhase + N) % N;
      dragRef.current.velocity = deltaPhase * 0.65;
    };

    const handlePointerUpWindow = () => {
      dragRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMoveWindow);
    window.addEventListener("pointerup", handlePointerUpWindow);
    window.addEventListener("pointercancel", handlePointerUpWindow);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMoveWindow);
      window.removeEventListener("pointerup", handlePointerUpWindow);
      window.removeEventListener("pointercancel", handlePointerUpWindow);
    };
  }, []);

  return (
    <section
      id="hero"
      className="hero-ambient-bg relative min-h-[100svh] lg:h-[100svh] pt-18 sm:pt-21 pb-5 sm:pb-6 flex flex-col justify-center overflow-hidden border-b border-[#e6dfd3]"
    >
      {/* Centered 2-Line Headline */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="text-[clamp(22px,2.7vw,36px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#181410]">
            <span className="block">WE CREATE</span>
            <span className="block mt-0.5">
              SCROLL-STOPPING <CyclingWord />
            </span>
          </h1>
        </motion.div>
      </div>

      {/* 3D Floating Panoramic Portfolio Carousel */}
      <div
        ref={stageRef}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onPointerDown={(e) => {
          dragRef.current.active = true;
          dragRef.current.startX = e.clientX;
          dragRef.current.lastX = e.clientX;
          dragRef.current.moved = 0;
          dragRef.current.velocity = 0;
        }}
        className="relative w-full h-[265px] sm:h-[310px] my-3 sm:my-4 overflow-hidden select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: "900px", transformStyle: "preserve-3d" }}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#fbfaf6] to-transparent z-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#fbfaf6] to-transparent z-40" />

        {SHOWCASE_CARDS.map((card, i) => (
          <Link
            key={card.title}
            href={card.href}
            draggable={false}
            onClick={(e) => {
              if (dragRef.current.moved > 6) {
                e.preventDefault();
              }
            }}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="group absolute top-1/2 left-1/2 w-[156px] sm:w-[196px] will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="relative w-full h-[185px] sm:h-[225px] rounded-2xl overflow-hidden bg-white border border-[#e6dfd3] group-hover:border-[#c29438] shadow-[0_18px_44px_-14px_rgba(36,24,15,0.18)]">
              <Image
                src={card.image}
                alt={`${card.title} – ${card.tag}`}
                fill
                draggable={false}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={i < 5}
              />
            </div>

            <div className="mt-2.5 text-center px-1">
              <p className="text-[11px] font-extrabold text-[#c29438] tracking-wider">
                #{String(i + 1).padStart(2, "0")}
              </p>
              <p className="text-xs sm:text-[13px] font-bold text-[#181410] leading-tight truncate mt-0.5">
                {card.title} • <span className="text-[#5e5245] font-medium">{card.tag}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Centered Subline + CTAs + Rating Badge (Fits cleanly in 1st viewport) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="max-w-2xl mx-auto px-5 sm:px-9 text-center space-y-3 relative z-10"
      >
        <p className="text-sm sm:text-base leading-relaxed text-[#5e5245] font-medium">
          {HERO_DATA.subline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contact"
            className="bg-[#c29438] hover:bg-[#ad8027] text-[#181410] font-extrabold text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 transition-all duration-200 shadow-[0_10px_24px_-8px_rgba(194,148,56,0.5)] hover:-translate-y-0.5"
          >
            {HERO_DATA.primaryCta}
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <a
            href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${encodeURIComponent(
              "Hi White Ink! I would like to discuss a project for my brand."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-[#fdfaf3] text-[#181410] border border-[#e6dfd3] hover:border-[#c29438] font-bold text-sm px-5 py-3 rounded-full inline-flex items-center gap-2 transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4 text-[#c29438]" />
            {HERO_DATA.secondaryCta}
          </a>
        </div>

        <div className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold text-[#181410]">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, idx) => (
              <Star
                key={idx}
                className="w-3.5 h-3.5 fill-[#c29438] text-[#c29438]"
              />
            ))}
          </div>
          <span>{HERO_DATA.ratingBadge}</span>
          <span className="text-[#5e5245] font-normal">
            • Ahmedabad &amp; London
          </span>
        </div>
      </motion.div>
    </section>
  );
}
