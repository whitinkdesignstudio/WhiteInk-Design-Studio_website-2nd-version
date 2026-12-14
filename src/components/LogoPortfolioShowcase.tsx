"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "@/components/Image";
import Link from "next/link";
import * as THREE from "three";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { withBasePath } from "@/lib/base-path";

interface PortfolioWorkItem {
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  href: string;
}

const PORTFOLIO_ITEMS: PortfolioWorkItem[] = [
  {
    title: "House of Pushpam",
    category: "Luxury Jewellery",
    year: "2026",
    description:
      "Bespoke crest monogram, heritage typography, and luxury packaging system crafted for fine jewellery.",
    image: "/assets/pushpam.webp",
    href: "/work/house-of-pushpam",
  },
  {
    title: "WellScience",
    category: "Healthcare & Ayurveda",
    year: "2026",
    description:
      "Clinical wellness identity, colour architecture, and high-converting D2C flagship storefront.",
    image: "/assets/wellscience.webp",
    href: "/work/wellscience",
  },
  {
    title: "Felke Remedies",
    category: "Pharma & Brand",
    year: "2025",
    description:
      "Unified brand identity and compliant multi-SKU packaging system built for medical trust.",
    image: "/assets/felke.webp",
    href: "/work/felke-remedies",
  },
  {
    title: "Wand Fragrance",
    category: "D2C Luxury",
    year: "2026",
    description:
      "Minimalist wordmark, embossed box design, and sensory editorial art direction.",
    image: "/assets/wand.webp",
    href: "/work",
  },
  {
    title: "PM Aura Jewels",
    category: "Jewellery & E-commerce",
    year: "2025",
    description:
      "Refined monogram emblem, gold-foil stationery, and digital storefront identity.",
    image: "/assets/pmaurajewels.webp",
    href: "/work",
  },
  {
    title: "Gut Too Good",
    category: "D2C Food & Health",
    year: "2026",
    description:
      "Playful yet credible D2C identity, custom iconography, and shelf-ready pouch packaging.",
    image: "/assets/guttoogood.webp",
    href: "/work",
  },
  {
    title: "Devikrupa",
    category: "Apparel & Retail",
    year: "2025",
    description:
      "Complete brand refresh with scalable emblem, hangtags, and e-commerce visual system.",
    image: "/assets/devikrupa.webp",
    href: "/work",
  },
  {
    title: "Vioniq",
    category: "Tech & UI/UX",
    year: "2026",
    description:
      "Geometric brand mark, design tokens, and product interface language.",
    image: "/assets/vioniq.webp",
    href: "/work",
  },
  {
    title: "Sealwell Packaging",
    category: "Industrial B2B",
    year: "2025",
    description:
      "Modernised corporate identity, technical catalogue grid, and B2B digital presence.",
    image: "/assets/sealwell.webp",
    href: "/work",
  },
  {
    title: "Dr. Harshil Shah",
    category: "Healthcare & Clinic",
    year: "2025",
    description:
      "Trust-first clinical identity, patient-friendly typography, and local SEO brand presence.",
    image: "/assets/dr-harshil-shah.webp",
    href: "/work",
  },
  {
    title: "Brand Book System",
    category: "Identity & Guidelines",
    year: "2026",
    description:
      "Full grid rules, colour specs, typography pairings, and real-world brand mockups.",
    image: "/assets/hero-3d-mockup.webp",
    href: "/work",
  },
  {
    title: "Studio Identity Kit",
    category: "Stationery & Print",
    year: "2026",
    description:
      "Tactile print collateral, embossed business cards, and cohesive brand launch kit.",
    image: "/assets/pushpam.webp",
    href: "/work",
  },
];

const GRID_COUNT = 6;

export default function LogoPortfolioShowcase({
  heading = "Our logo design portfolio",
}: {
  heading?: string;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gridSlotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const progressRef = useRef(0);
  const [scrollPhase, setScrollPhase] = useState<"heading" | "sphere" | "grid">("heading");
  const [hoveredItem, setHoveredItem] = useState<PortfolioWorkItem | null>(null);
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null);
  const [cursorMode, setCursorMode] = useState<"default" | "grab" | "grabbing" | "pointer">("grab");
  const [lightboxItem, setLightboxItem] = useState<PortfolioWorkItem | null>(null);

  const zoomedRef = useRef<number | null>(null);
  useEffect(() => {
    zoomedRef.current = zoomedIndex;
  }, [zoomedIndex]);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    progressRef.current = latest;
    if (latest < 0.2) {
      setScrollPhase("heading");
    } else if (latest < 0.82) {
      setScrollPhase("sphere");
    } else {
      setScrollPhase("grid");
    }
  });

  // 1. Giant Heading Zoom-Out (0 -> 0.23)
  const headingScale = useTransform(scrollYProgress, [0, 0.22], [1, 14]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.16, 0.23], [1, 1, 0]);

  // 2. WebGL Canvas (visible from 0.16 through distribution into grid at 0.88)
  const canvasOpacity = useTransform(
    scrollYProgress,
    [0.16, 0.23, 0.84, 0.90],
    [0, 1, 1, 0]
  );

  // 3. Crisp HTML Grid Headline + Frosted Chips + Captions (fade in as cards land)
  const gridChromeOpacity = useTransform(scrollYProgress, [0.78, 0.88], [0, 1]);
  const gridChromeY = useTransform(scrollYProgress, [0.78, 0.88], [16, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = stageRef.current;
    if (!canvas || !container) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const FOV = 56;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const group = new THREE.Group();
    scene.add(group);

    const N = PORTFOLIO_ITEMS.length;
    const loader = new THREE.TextureLoader();

    const sphereTargets: THREE.Vector3[] = [];
    for (let i = 0; i < N; i++) {
      const y = (i * 2) / N - 1 + 1 / N;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const angle = Math.PI * (3 - Math.sqrt(5)) * i;
      sphereTargets.push(
        new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r)
      );
    }

    interface PlaneNode {
      mesh: THREE.Mesh;
      mat: THREE.MeshBasicMaterial;
      sphereDir: THREE.Vector3;
      ringAngle: number;
      expand: number;
    }

    const nodes: PlaneNode[] = PORTFOLIO_ITEMS.map((item, i) => {
      const geo = new THREE.PlaneGeometry(1, 1);
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      loader.load(withBasePath(item.image), (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        mat.map = tex;
        mat.needsUpdate = true;
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData = { index: i };
      group.add(mesh);

      return {
        mesh,
        mat,
        sphereDir: sphereTargets[i],
        ringAngle: -Math.PI / 2 + (i / N) * Math.PI * 2,
        expand: 0,
      };
    });

    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let velX = 0;
    let velY = 0;
    let autoSpin = true;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let downX = 0;
    let downY = 0;
    let totalMove = 0;

    const pointerNdc = new THREE.Vector2(-99, -99);
    const raycaster = new THREE.Raycaster();
    let hoveredIdx: number | null = null;

    const onPointerDown = (e: PointerEvent) => {
      if (progressRef.current < 0.2 || progressRef.current > 0.65) return;
      dragging = true;
      autoSpin = false;
      lastX = e.clientX;
      lastY = e.clientY;
      downX = e.clientX;
      downY = e.clientY;
      totalMove = 0;
      setCursorMode("grabbing");
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      totalMove += Math.hypot(dx, dy);
      velX += dx * 0.0012;
      velY += dy * 0.0012;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);

      if (dist < 6 && totalMove < 10) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(nodes.map((n) => n.mesh));
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.index as number;
          if (zoomedRef.current === hitIdx) {
            setLightboxItem(PORTFOLIO_ITEMS[hitIdx]);
          } else {
            setZoomedIndex(hitIdx);
          }
        } else if (zoomedRef.current !== null) {
          setZoomedIndex(null);
        }
      }
      setCursorMode(hoveredIdx !== null ? "pointer" : "grab");
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    let rafId = 0;
    const worldY = new THREE.Vector3(0, 1, 0);
    const worldX = new THREE.Vector3(1, 0, 0);
    const qYaw = new THREE.Quaternion();
    const qPitch = new THREE.Quaternion();
    const invQ = new THREE.Quaternion();
    const startTime = performance.now();

    const tick = (now: number) => {
      const tSec = (now - startTime) / 1000;
      const p = progressRef.current;
      const stageRect = container.getBoundingClientRect();
      const w = stageRect.width || window.innerWidth;
      const h = stageRect.height || window.innerHeight;
      const isMobile = w < 640;

      // Scroll-driven stages:
      // 0.16 -> 0.30: Ring appear & spin
      // 0.30 -> 0.40: Collapse to center
      // 0.40 -> 0.56: Explode into 3D Fibonacci sphere
      // 0.60 -> 0.84: Cards physically fly from sphere into exact 3x2 grid slots!
      const ringAppear = Math.max(0, Math.min(1, (p - 0.16) / 0.1));
      const collapseT = Math.max(0, Math.min(1, (p - 0.30) / 0.09));
      const collapseEase =
        collapseT < 0.5
          ? 2 * collapseT * collapseT
          : 1 - Math.pow(-2 * collapseT + 2, 2) / 2;
      const explodeT = Math.max(0, Math.min(1, (p - 0.40) / 0.15));
      const explodeEase = 1 - Math.pow(1 - explodeT, 3);

      const distRaw = Math.max(0, Math.min(1, (p - 0.60) / 0.24));
      const distEase = 1 - Math.pow(1 - distRaw, 3);

      if (explodeT > 0.15) {
        if (autoSpin && zoomedRef.current === null && distRaw < 0.05) {
          velX = 0.0022;
          velY = 0.0005;
        } else {
          velX *= 0.94;
          velY *= 0.94;
        }
        qYaw.setFromAxisAngle(worldY, velX);
        qPitch.setFromAxisAngle(worldX, velY);
        group.quaternion.premultiply(qYaw).premultiply(qPitch);
      }

      invQ.copy(group.quaternion).invert();

      const sphereRadius = isMobile ? 2.75 : 3.9;
      const basePlaneW = isMobile ? 1.4 : 1.95;
      const ringRadius = isMobile ? 2.4 : 3.4;

      const worldH = 2 * 12 * Math.tan((FOV * Math.PI) / 360);
      const worldW = worldH * (w / h);

      const curZoom = zoomedRef.current;

      if (explodeT >= 0.95 && distRaw < 0.05 && !dragging) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(nodes.map((n) => n.mesh));
        const nextHover =
          hits.length > 0 ? (hits[0].object.userData.index as number) : null;
        if (nextHover !== hoveredIdx) {
          hoveredIdx = nextHover;
          setHoveredItem(nextHover !== null ? PORTFOLIO_ITEMS[nextHover] : null);
          setCursorMode(nextHover !== null ? "pointer" : "grab");
        }
      }

      const ringSpin = tSec * 0.45 + p * 6.5;

      nodes.forEach((n, i) => {
        const isZoomed = curZoom === i && distRaw < 0.05;
        n.expand += ((isZoomed ? 1 : 0) - n.expand) * 0.11;

        const ang = n.ringAngle + ringSpin;
        const ringPos = new THREE.Vector3(
          Math.cos(ang) * ringRadius * (1 - collapseEase),
          Math.sin(ang) * ringRadius * (1 - collapseEase),
          (i - N / 2) * 0.04 * collapseEase
        );

        const overshoot = 1 + 0.12 * Math.sin(Math.PI * explodeT);
        const pushOut = curZoom !== null && !isZoomed && distRaw < 0.05 ? 1.55 : 1;
        const spherePos = n.sphereDir
          .clone()
          .multiplyScalar(sphereRadius * explodeEase * overshoot * pushOut);

        let pos = ringPos.lerp(spherePos, explodeT > 0 ? 1 : 0);

        if (n.expand > 0.005) {
          const centerLocal = new THREE.Vector3(0, 0, 5.2).applyQuaternion(invQ);
          pos.lerp(centerLocal, n.expand);
        }

        const ringScale = 0.9 * ringAppear * (1 - collapseEase * 0.25);
        const sphereScale = basePlaneW * explodeEase;
        const baseW = explodeT > 0 ? sphereScale : ringScale;
        const zoomedW = isMobile ? 4.4 : 5.6;
        let wScale = baseW + (zoomedW - baseW) * n.expand;
        let aspect = 16 / 10;

        let targetOpacity =
          curZoom !== null && distRaw < 0.05
            ? isZoomed
              ? 1
              : 0.14
            : explodeT > 0
            ? 1
            : ringAppear;

        // Stage 3 Distribution: Morph top GRID_COUNT cards from sphere -> exact HTML grid slots!
        if (distRaw > 0.001) {
          if (i < GRID_COUNT && gridSlotRefs.current[i]) {
            const slotRect = gridSlotRefs.current[i]!.getBoundingClientRect();
            const cx = slotRect.left + slotRect.width / 2 - stageRect.left;
            const cy = slotRect.top + slotRect.height / 2 - stageRect.top;
            const nx = (cx / w) * 2 - 1;
            const ny = -(cy / h) * 2 + 1;

            const gridWorldPos = new THREE.Vector3(
              nx * (worldW / 2),
              ny * (worldH / 2),
              0
            ).applyQuaternion(invQ);

            const gridWorldW = (slotRect.width / w) * worldW;
            const slotDist = Math.max(
              0,
              Math.min(1, (distRaw - i * 0.04) / (1 - GRID_COUNT * 0.04))
            );
            const slotEase = 1 - Math.pow(1 - slotDist, 3);

            pos = pos.lerp(gridWorldPos, slotEase);
            wScale = wScale + (gridWorldW - wScale) * slotEase;
            aspect = 16 / 10 + (16 / 9 - 16 / 10) * slotEase;
          } else {
            // Extra cards fade away smoothly as grid cards fly to slots
            targetOpacity = Math.max(0, 1 - distEase * 1.4);
          }
        }

        n.mesh.position.copy(pos);
        n.mesh.quaternion.copy(invQ);
        n.mesh.scale.set(wScale, wScale / aspect, 1);
        n.mat.opacity += (targetOpacity - n.mat.opacity) * 0.18;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      nodes.forEach((n) => {
        n.mesh.geometry.dispose();
        n.mat.dispose();
      });
      renderer.dispose();
    };
  }, []);

  const activeZoomed = zoomedIndex !== null ? PORTFOLIO_ITEMS[zoomedIndex] : null;

  return (
    <section
      ref={trackRef}
      className="relative bg-[#fbfaf6] border-b border-[#e6dfd3]"
    >
      {/* ── MOBILE (< md): Normal Static Portfolio Grid (No 3D/Scroll Animation) ── */}
      <div className="md:hidden px-5 py-14 space-y-7">
        <div className="text-center space-y-2">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#c29438]">
            Recent work
          </span>
          <h2 className="text-[28px] font-extrabold text-[#181410] leading-[1.1] tracking-[-0.025em]">
            {heading}
          </h2>
          <p className="text-xs font-medium text-[#5e5245]">
            A Curated Selection of{" "}
            <span className="italic font-serif text-[#c29438] font-semibold">
              Brand &amp; Logo Identities
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          {PORTFOLIO_ITEMS.slice(0, GRID_COUNT).map((item, idx) => (
            <div
              key={`mob-work-${item.title}`}
              onClick={() => setLightboxItem(item)}
              className="cursor-pointer space-y-2"
            >
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-white border border-[#e6dfd3]">
                <Image
                  src={item.image}
                  alt={`logo design-${item.title}-white-ink`}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/85 backdrop-blur-md border border-white/60 text-[10px] font-bold text-[#181410]">
                  {String(idx + 1).padStart(2, "0")} &nbsp;{item.category}
                </span>
              </div>
              <div className="flex items-center justify-between px-0.5">
                <div>
                  <h4 className="text-sm font-extrabold text-[#181410]">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#5e5245]">
                    {item.category}, {item.year}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#c29438]">
                  Inspect
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── DESKTOP / TABLET (md+): Original 3D Sphere & Sticky Showcase ── */}
      <div className="hidden md:block relative h-[440vh]">
      {/* Full-Viewport Sticky Stage */}
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center"
      >
        {/* Stage 1: Giant Zoom-Out Heading */}
        <motion.div
          style={{ scale: headingScale, opacity: headingOpacity }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-5 z-20 will-change-transform"
        >
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#c29438] mb-3">
            Recent work
          </span>
          <h2 className="text-[clamp(34px,5.2vw,68px)] font-extrabold text-[#181410] leading-[1.06] tracking-[-0.03em] max-w-3xl">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm font-medium text-[#5e5245] mt-3">
            Scroll to explore our 3D showcase &amp; brand index
          </p>
        </motion.div>

        {/* Stage 2 -> 3: WebGL Sphere & Flying Grid Distribution */}
        <motion.div
          style={{ opacity: canvasOpacity }}
          className={`absolute inset-0 z-10 ${
            scrollPhase === "sphere" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <span className="pointer-events-none hidden md:block absolute left-8 top-1/2 -translate-y-1/2 text-xs font-bold tracking-wider uppercase text-[#5e5245]/75">
            White Ink
          </span>
          <span className="pointer-events-none hidden md:block absolute right-8 top-1/2 -translate-y-1/2 text-xs font-bold tracking-wider uppercase text-[#5e5245]/75">
            Brand &amp; Identity
          </span>

          <canvas
            ref={canvasRef}
            style={{ cursor: cursorMode }}
            className="w-full h-full block"
          />

          {/* Bottom Hover Caption or Drag Hint */}
          {!activeZoomed && scrollPhase === "sphere" && (
            <div className="pointer-events-none absolute bottom-10 left-0 right-0 flex justify-center px-4">
              {hoveredItem ? (
                <div className="px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#e6dfd3] shadow-sm flex items-center gap-2 text-xs">
                  <span className="font-extrabold text-[#181410]">
                    {hoveredItem.title}
                  </span>
                  <span className="text-[#c29438]">•</span>
                  <span className="text-[#5e5245] font-medium">
                    {hoveredItem.category}
                  </span>
                </div>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#5e5245]/70">
                  Drag to spin • Click any card to inspect • Keep scrolling to distribute
                </span>
              )}
            </div>
          )}

          {/* Zoomed Card Overview Bar */}
          <AnimatePresence>
            {activeZoomed && scrollPhase === "sphere" && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-10 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-[560px] rounded-2xl bg-white/95 backdrop-blur-md border border-[#e6dfd3] p-4 sm:p-5 shadow-[0_20px_50px_-20px_rgba(36,24,15,0.22)] z-20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-extrabold text-[#181410]">
                        {activeZoomed.title}
                      </span>
                      <span className="text-[#5e5245]">
                        {activeZoomed.category}, {activeZoomed.year}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#5e5245] mt-1.5 leading-relaxed">
                      {activeZoomed.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setZoomedIndex(null)}
                    className="shrink-0 px-3 py-1 rounded-full bg-[#fbfaf6] border border-[#e6dfd3] hover:border-[#c29438] text-[11px] font-bold text-[#181410] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#f0ebe1]">
                  <span className="text-[11px] font-bold text-[#c29438]">
                    White Ink Brand Archive
                  </span>
                  <Link
                    href={activeZoomed.href}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#181410] hover:text-[#c29438]"
                  >
                    See case study
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#c29438]" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Stage 3: Tight Full-Bleed 3-Col Grid (Matching Reference Image in White Ink Theme) */}
        <div
          className={`relative z-20 w-full px-3 sm:px-5 pt-16 sm:pt-20 pb-6 flex flex-col justify-center ${
            scrollPhase === "grid" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* Centered Minimal Headline (Matching Reference Image) */}
          <motion.div
            style={{ opacity: gridChromeOpacity, y: gridChromeY }}
            className="text-center mb-6 sm:mb-8"
          >
            <p className="text-sm sm:text-base font-medium text-[#181410]">
              A Curated Selection of{" "}
              <span className="italic font-serif text-[#c29438] font-semibold">
                Brand &amp; Logo Identities
              </span>
            </p>
          </motion.div>

          {/* 3-Column Edge-to-Edge 16:9 Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-2.5 gap-y-5 max-w-[1440px] w-full mx-auto">
            {PORTFOLIO_ITEMS.slice(0, GRID_COUNT).map((item, idx) => (
              <div
                key={item.title}
                onClick={() => setLightboxItem(item)}
                className="group cursor-pointer space-y-1.5"
              >
                {/* Exact Slot Anchor for 3D Sphere Cards to Land On */}
                <div
                  ref={(el) => {
                    gridSlotRefs.current[idx] = el;
                  }}
                  className="relative aspect-[16/9] w-full rounded-md overflow-hidden"
                >
                  <motion.div
                    style={{ opacity: gridChromeOpacity }}
                    className="w-full h-full relative bg-white border border-[#e6dfd3] group-hover:border-[#c29438] transition-colors"
                  >
                    <Image
                      src={item.image}
                      alt={`logo design-${item.title}-white-ink`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Frosted Top-Left Index Chip */}
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-white/75 backdrop-blur-md border border-white/60 text-[10px] font-bold text-[#181410]">
                      {String(idx + 1).padStart(2, "0")} &nbsp;{item.category}
                    </span>
                  </motion.div>
                </div>

                {/* Minimal Caption Underneath (Matching Reference Image) */}
                <motion.div
                  style={{ opacity: gridChromeOpacity }}
                  className="flex items-center justify-between px-0.5"
                >
                  <div>
                    <h4 className="text-xs font-extrabold text-[#181410] group-hover:text-[#c29438] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#5e5245]">
                      {item.category}, {item.year}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#181410]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-3xl bg-white border border-[#e6dfd3] overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full bg-[#fbfaf6]">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close lightbox"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-[#e6dfd3] flex items-center justify-center text-[#181410] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-extrabold text-[#181410]">
                      {lightboxItem.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#c29438]">
                      {lightboxItem.category}, {lightboxItem.year}
                    </span>
                  </div>
                  <p className="text-sm text-[#5e5245]">{lightboxItem.description}</p>
                </div>
                <Link
                  href={lightboxItem.href}
                  className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#24180f] text-white text-xs font-bold hover:bg-[#160e08]"
                >
                  See case study
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#c29438]" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
