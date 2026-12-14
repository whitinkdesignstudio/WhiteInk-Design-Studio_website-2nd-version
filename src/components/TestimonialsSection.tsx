"use client";

import React, { useEffect, useRef } from "react";
import { Star } from "lucide-react";
import { REVIEWS, SITE_META } from "@/data/home";

// 8 cards for seamless 360-degree 3D spiral loop
const SPIRAL_REVIEWS = [...REVIEWS, ...REVIEWS];

export default function TestimonialsSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const pausedRef = useRef(false);

  useEffect(() => {
    const N = SPIRAL_REVIEWS.length;
    let phase = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current) {
        // Smooth Left -> Right continuous drift matching HeroSection
        phase = (phase - dt * 0.24 + N) % N;
      }

      const stageWidth = stageRef.current?.clientWidth || 1280;
      const isMobile = stageWidth < 640;
      const spacing = isMobile ? 270 : Math.min(345, stageWidth / 3.9);

      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let rel = (i - phase) % N;
        if (rel > N / 2) rel -= N;
        if (rel < -N / 2) rel += N;

        const absRel = Math.abs(rel);

        // Concave 3D spiral geometry matching Hero screens
        const x = rel * spacing + Math.sign(rel) * Math.pow(absRel, 1.35) * 24;
        const scale = 0.88 + Math.pow(absRel, 1.25) * 0.06;
        const rotateY = -rel * 11.5;
        const z = -45 + Math.pow(absRel, 1.3) * 30;
        const floatY = Math.sin(now * 0.0016 + i * 0.85) * 4.5;

        const opacity = absRel > 2.9 ? Math.max(0, 1 - (absRel - 2.9) * 1.3) : 1;
        const zIndex = Math.round(absRel * 10) + 10;

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(
          1
        )}px), calc(-50% + ${floatY.toFixed(1)}px), ${z.toFixed(
          1
        )}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.2 ? "auto" : "none";
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      id="reviews"
      className="relative w-full py-16 sm:py-24 bg-[#fbfaf6] border-b border-[#e6dfd3] overflow-hidden select-none"
    >
      {/* Radial Golden Dot Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(194, 148, 56, 0.25) 1.2px, transparent 1.2px)",
          backgroundSize: "26px 26px",
          maskImage:
            "linear-gradient(to right, #000 0%, transparent 34%, transparent 66%, #000 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, #000 0%, transparent 34%, transparent 66%, #000 100%)",
        }}
      />

      {/* Editorial Split Header + Google Rating Pill */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-9 mb-8 sm:mb-10">
        <div className="flex flex-wrap items-end justify-between gap-8 pb-8 sm:pb-10 border-b border-[#e6dfd3]">
          <div>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
              Straight from
              <br />
              our clients
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-7">
            <p className="max-w-[340px] text-sm leading-relaxed text-[#5e5245]">
              Real feedback from founders, doctors, and D2C teams across India and the UK.
            </p>

            {/* Official Google Rating Pill */}
            <a
              href="https://www.google.com/search?q=White+Ink+Design+Studio+Ahmedabad+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white border border-[#e6dfd3] hover:border-[#c29438]/60 shadow-[0_4px_16px_rgba(36,24,15,0.05)] transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.27 21.41 7.34 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.27 2.59 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <div>
                <div className="flex items-center gap-1.5 text-[15px] font-extrabold text-[#181410] leading-none">
                  <span>{SITE_META.googleRating}</span>
                  <span className="text-[#c29438] text-xs tracking-wider">
                    ★★★★★
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-[#5e5245] mt-1">
                  {SITE_META.googleRating} Rating on Google Reviews
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* 3D Concave Spiral Floating Carousel Stage (Matching Hero Screens) */}
      <div
        ref={stageRef}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        className="relative w-full h-[310px] sm:h-[340px] overflow-hidden"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#fbfaf6] to-transparent z-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#fbfaf6] to-transparent z-40" />

        {SPIRAL_REVIEWS.map((review, idx) => (
          <article
            key={`${review.company}-${idx}`}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute top-1/2 left-1/2 w-[285px] sm:w-[340px] min-h-[240px] sm:min-h-[255px] rounded-[24px] bg-white border border-[#e6dfd3] hover:border-[#c29438]/70 p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_40px_rgba(36,24,15,0.08)] will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating)].map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="w-3.5 h-3.5 fill-[#c29438] text-[#c29438]"
                    />
                  ))}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#fdfaf3] border border-[#e6dfd3] text-[#c29438]">
                  {review.service}
                </span>
              </div>

              <p className="text-sm sm:text-[15px] font-medium text-[#181410] leading-relaxed">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 mt-4 border-t border-[#e6dfd3]/70">
              <div className="w-9 h-9 rounded-full bg-[#24180f] text-[#c29438] text-xs font-extrabold flex items-center justify-center shrink-0">
                {review.company.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#181410] truncate">
                  {review.name}
                </p>
                <p className="text-xs text-[#5e5245] truncate">
                  {review.role}, {review.company}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
