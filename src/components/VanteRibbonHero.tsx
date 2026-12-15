"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { CASE_STUDIES, CaseStudyDetail } from "@/data/work";
import { withBasePath } from "@/lib/base-path";

// All projects from CASE_STUDIES are shown in the ribbon -> grid showcase

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const out = (t: number) => 1 - (1 - t) ** 3;
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

interface CardMeshItem {
  i: number;
  geo: THREE.PlaneGeometry;
  mat: THREE.ShaderMaterial;
  mesh: THREE.Mesh;
  project: CaseStudyDetail;
  rect: {
    x: number;
    y: number;
    w: number;
    h: number;
    vw: number;
    vh: number;
    c: number;
    r: number;
  } | null;
}

export default function VanteRibbonHero() {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const introRef = useRef<HTMLDivElement | null>(null);
  const l1Ref = useRef<HTMLDivElement | null>(null);
  const l1SpanRef = useRef<HTMLSpanElement | null>(null);
  const l2Ref = useRef<HTMLDivElement | null>(null);
  const l2SpanRef = useRef<HTMLSpanElement | null>(null);
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLDivElement | null>(null);

  const [isGridReady, setIsGridReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!canvas || !track || !stage) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

    const scene = new THREE.Scene();
    const FOV = 35;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

    // ---------- ribbon path ----------
    let path: THREE.CatmullRomCurve3;
    let PATH_L = 1;
    const SAMPLES = 1200;
    const pathP: THREE.Vector3[] = [];
    const pathT: THREE.Vector3[] = [];
    const PH0 = -1.5;
    const PH1 = Math.PI * 2 + 1.35;

    function buildPath() {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 160; i++) {
        const t = i / 160;
        const ph = mix(PH0, PH1, t);
        const cs = Math.cos(ph);
        const u = 2 * t - 1;
        const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
        const edge =
          0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
        pts.push(
          new THREE.Vector3(
            edge * Math.sin(ph) * depth * 0.561,
            0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63,
            -depth
          )
        );
      }
      path = new THREE.CatmullRomCurve3(pts, false, "centripetal");
      path.arcLengthDivisions = 1500;
      PATH_L = path.getLength();
      pathP.length = 0;
      pathT.length = 0;
      for (let i = 0; i <= SAMPLES; i++) {
        const u = i / SAMPLES;
        pathP.push(path.getPointAt(u));
        pathT.push(path.getTangentAt(u));
      }
    }

    const at = (s: number, op: THREE.Vector3, ot: THREE.Vector3) => {
      const f = clamp(s / PATH_L) * SAMPLES;
      const i = Math.min(SAMPLES - 1, Math.floor(f));
      const k = f - i;
      op.lerpVectors(pathP[i], pathP[i + 1], k);
      ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
    };

    // ---------- Preload all unique project textures once ----------
    const CARD_W = 2.1;
    const CARD_H = 1.32;
    const GAP = 0.03;
    const STEP = CARD_W + GAP;
    const NX = 28;
    const NY = 3;

    const vs = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
    const fs = `uniform sampler2D map;uniform vec2 cover;uniform float aspect,ready,radius;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
  vec3 placeholder=vec3(0.95,0.93,0.89);
  vec3 c=mix(placeholder,texture2D(map,(uv-.5)*cover+.5).rgb,ready);
  float edge=smoothstep(-.014-px,-.014,d);
  vec3 borderCol=vec3(0.76,0.58,0.22);
  gl_FragColor=vec4(mix(c,borderCol,edge*.35),a);
}`;

    const loader = new THREE.TextureLoader();
    const texCache = new Map<
      string,
      { tex: THREE.Texture; cover: THREE.Vector2; ready: number }
    >();

    CASE_STUDIES.forEach((proj) => {
      const entry = {
        tex: new THREE.Texture(),
        cover: new THREE.Vector2(1, 1),
        ready: 0,
      };
      const loaded = loader.load(withBasePath(proj.image), (t) => {
        t.colorSpace = THREE.NoColorSpace;
        t.minFilter = THREE.LinearFilter;
        t.magFilter = THREE.LinearFilter;
        t.generateMipmaps = false;
        const img = t.image as HTMLImageElement | undefined;
        if (img && img.width && img.height) {
          const va = img.width / img.height;
          const ca = CARD_W / CARD_H;
          entry.cover.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca);
        }
        entry.tex = t;
        entry.ready = 1;
      });
      entry.tex = loaded;
      texCache.set(proj.slug, entry);
    });

    // Card meshes for all projects in CASE_STUDIES
    const cards: CardMeshItem[] = Array.from(
      { length: CASE_STUDIES.length },
      (_, i) => {
        const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
        const mat = new THREE.ShaderMaterial({
          vertexShader: vs,
          fragmentShader: fs,
          transparent: true,
          side: THREE.DoubleSide,
          uniforms: {
            map: { value: new THREE.Texture() },
            cover: { value: new THREE.Vector2(1, 1) },
            aspect: { value: CARD_W / CARD_H },
            ready: { value: 0 },
            radius: { value: 0.022 },
          },
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.frustumCulled = false;
        mesh.visible = false;
        scene.add(mesh);

        return {
          i,
          geo,
          mat,
          mesh,
          project: CASE_STUDIES[i],
          rect: null,
        };
      }
    );

    function syncCardTextures() {
      cards.forEach((c, i) => {
        const proj = CASE_STUDIES[i];
        c.project = proj;
        const cached = texCache.get(proj.slug);
        if (cached) {
          c.mat.uniforms.map.value = cached.tex;
          c.mat.uniforms.cover.value.copy(cached.cover);
          c.mat.uniforms.ready.value = cached.ready;
        }
      });
    }

    // ---------- layout ----------
    const GZ = 8;
    let W = 1;
    let H = 1;
    let asp = 1;
    let cols = 3;
    let rows = Math.ceil(CASE_STUDIES.length / 3);
    let tanH = 0.3153;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      asp = W / H;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(W, H, false);
      camera.aspect = asp;
      camera.fov =
        asp < 16 / 9
          ? (Math.atan(0.561 / asp) * 360) / Math.PI
          : FOV;
      camera.updateProjectionMatrix();
      tanH = Math.tan((camera.fov * Math.PI) / 360);
      cols = asp < 0.9 ? 2 : 3;
      rows = Math.ceil(CASE_STUDIES.length / cols);
    }

    window.addEventListener("resize", resize);
    resize();
    buildPath();

    function grid(i: number, gridScrollY = 0) {
      const vh = 2 * GZ * tanH;
      const vw = vh * asp;
      const gw = vw * (cols === 3 ? 0.74 : 0.88);
      const gap = gw * 0.017;
      const cw = (gw - gap * (cols - 1)) / cols;
      const ch = cw / (CARD_W / CARD_H);
      const rowStep = ch + gap * 1.6;
      const twoRowH = ch * 2 + gap * 1.6;
      const maxScroll = Math.max(0, (rows - 2) * rowStep);

      const c = i % cols;
      const r = Math.floor(i / cols);
      return {
        x: -gw / 2 + cw / 2 + c * (cw + gap),
        y: twoRowH / 2 - ch / 2 - r * rowStep + gridScrollY * maxScroll,
        w: cw,
        h: ch,
        vw,
        vh,
        c,
        r,
      };
    }

    // ---------- scroll ----------
    let target = 0;
    let p = 0;

    const readScroll = () => {
      const denom = Math.max(1, track.offsetHeight - window.innerHeight);
      target = clamp(window.scrollY / denom);
    };
    window.addEventListener("scroll", readScroll, { passive: true });
    readScroll();

    // ---------- pose ----------
    const op = new THREE.Vector3();
    const ot = new THREE.Vector3();
    const up = new THREE.Vector3();
    const Y = new THREE.Vector3(0, 1, 0);
    const vp = new THREE.Vector3();

    function poseRibbon(c: CardMeshItem, head: number) {
      const pos = c.geo.attributes.position as THREE.BufferAttribute;
      const centre = head - c.i * STEP;
      for (let iy = 0; iy <= NY; iy++) {
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix;
          const lu = ix / NX - 0.5;
          const lv = 0.5 - iy / NY;
          at(centre + lu * CARD_W, op, ot);
          up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
          vp.copy(op).addScaledVector(up, lv * CARD_H);
          pos.setXYZ(k, vp.x, vp.y, vp.z);
        }
      }
      pos.needsUpdate = true;
    }

    function poseGrid(c: CardMeshItem, q: number, gridScrollY = 0) {
      const g = grid(c.i, gridScrollY);
      const pos = c.geo.attributes.position as THREE.BufferAttribute;
      const dx = (g.c - (cols - 1) / 2) * 1.2;
      const dy = g.r < rows / 2 ? 1 : -1;
      const ox = dx * g.vw * 0.62 * (1 - q);
      const oy =
        dy *
        g.vh *
        (Math.abs(g.c - (cols - 1) / 2) < 0.6 ? 0.95 : 0.34) *
        (1 - q);
      const tilt = (1 - q) * 0.22 * (g.c - (cols - 1) / 2 || 0.5) * dy;
      const cs = Math.cos(tilt);
      const sn = Math.sin(tilt);

      for (let iy = 0; iy <= NY; iy++) {
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix;
          const x = (ix / NX - 0.5) * g.w;
          const y = (0.5 - iy / NY) * g.h;
          pos.setXYZ(
            k,
            g.x + ox + x * cs - y * sn,
            g.y + oy + x * sn + y * cs,
            -GZ - (1 - q) * 0.6 * Math.sin((ix / NX) * Math.PI)
          );
        }
      }
      pos.needsUpdate = true;
      c.rect = g;
    }

    const INTRO_END = 0.12;
    let gridInteractive = false;
    let lastGridReady = false;

    function renderFrame() {
      const pp = p;

      // 1. Intro Screen ("OUR WORK IN MOTION" centered at p = 0, slides apart on scroll)
      if (introRef.current) {
        const introExit = span(pp, 0, INTRO_END);
        introRef.current.style.opacity = String(1 - ease(introExit));
        introRef.current.style.transform = `translate3d(0, ${
          -introExit * 18
        }vh, 0) scale(${1 - introExit * 0.05})`;
        introRef.current.style.pointerEvents = introExit < 0.8 ? "auto" : "none";
      }

      if (pp < INTRO_END * 0.85) {
        if (lastGridReady) {
          lastGridReady = false;
          setIsGridReady(false);
        }
        if (l1Ref.current) l1Ref.current.style.opacity = "0";
        if (l2Ref.current) l2Ref.current.style.opacity = "0";
        if (ruleRef.current) ruleRef.current.style.transform = "scaleX(0)";
        for (const c of cards) {
          c.mesh.visible = false;
          c.rect = null;
        }
        gridInteractive = false;
        renderer.render(scene, camera);
        return;
      }

      // 2. Single Ribbon -> Grid Showcase Progress cp in [0, 1]
      const cp = clamp((pp - INTRO_END) / (1 - INTRO_END));

      syncCardTextures();

      // Headline opposite slide across screen once
      const hlRun = mix(-62, 72, span(cp, 0, 0.48));
      const hlOpacity =
        span(cp, 0, 0.07) * (1 - span(cp, 0.4, 0.5));

      if (l1Ref.current) {
        l1Ref.current.style.opacity = String(hlOpacity);
        l1Ref.current.style.transform = `translate3d(${hlRun}vw, 0, 0)`;
      }
      if (l2Ref.current) {
        l2Ref.current.style.opacity = String(hlOpacity);
        l2Ref.current.style.transform = `translate3d(${-hlRun}vw, 0, 0)`;
      }

      // Grid divider rule draws in for initial 3x2 landing, then fades out as grid scrolls
      const ruleIn = ease(span(cp, 0.48, 0.6));
      const ruleOut = 1 - ease(span(cp, 0.64, 0.7));
      if (ruleRef.current) {
        ruleRef.current.style.transform = `scaleX(${ruleIn * ruleOut})`;
      }

      // Ribbon -> Settled 3-column Grid -> Vertical scroll through all rows
      const RIB_A = 0.05;
      const RIB_B = 0.48;
      const pr = span(cp, RIB_A, RIB_B);
      const head = mix(0, PATH_L + cards.length * STEP, pr);
      const gridScrollY = ease(span(cp, 0.64, 0.98));

      gridInteractive = cp > 0.56;
      if (lastGridReady !== gridInteractive) {
        lastGridReady = gridInteractive;
        setIsGridReady(gridInteractive);
      }

      for (const c of cards) {
        const s = head - c.i * STEP;
        const end = PATH_L - CARD_W;

        if (s < end) {
          c.mesh.visible = s > CARD_W;
          c.rect = null;
          if (c.mesh.visible) poseRibbon(c, head);
        } else if (c.i < cols * rows) {
          const st = mix(
            RIB_A,
            RIB_B,
            (end + c.i * STEP) / (PATH_L + cards.length * STEP)
          );
          const q = out(span(cp, st, st + 0.14));
          c.mesh.visible = q > 0.005;
          if (c.mesh.visible) poseGrid(c, q, gridScrollY);
          else c.rect = null;
        } else {
          c.mesh.visible = false;
          c.rect = null;
        }
      }

      renderer.render(scene, camera);
    }

    // ---------- hover & click ----------
    const hitTest = (clientX: number, clientY: number) => {
      if (!gridInteractive) return null;
      const nx = clientX / W - 0.5;
      const ny = 0.5 - clientY / H;
      for (const c of cards) {
        const g = c.rect;
        if (!g) continue;
        const x = nx * g.vw;
        const y = ny * g.vh;
        if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) {
          return c;
        }
      }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const nameEl = nameRef.current;
      if (!nameEl) return;
      const hit = hitTest(e.clientX, e.clientY);
      stage.style.cursor = hit ? "pointer" : "default";
      nameEl.style.opacity = hit ? "1" : "0";
      if (hit) {
        nameEl.textContent = `${hit.project.client} — ${hit.project.industry} →`;
        nameEl.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`;
      }
    };

    const onClick = (e: MouseEvent) => {
      const hit = hitTest(e.clientX, e.clientY);
      if (hit) {
        router.push(`/work/${hit.project.slug}`);
      }
    };

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("click", onClick);

    // ---------- loop ----------
    let rafId = 0;
    let disposed = false;

    function loop() {
      if (disposed) return;
      p += (target - p) * 0.09;
      if (Math.abs(target - p) < 0.00005) p = target;
      renderFrame();
      rafId = requestAnimationFrame(loop);
    }
    loop();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", readScroll);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("click", onClick);
      texCache.forEach((entry) => entry.tex.dispose());
      for (const c of cards) {
        c.geo.dispose();
        c.mat.dispose();
      }
      renderer.dispose();
    };
  }, [router]);

  return (
    <div
      id="whiteink-work-track"
      ref={trackRef}
      className="relative h-[450vh] bg-[#fbfaf6]"
    >
      <section
        ref={stageRef}
        className="sticky top-0 h-[100svh] overflow-hidden hero-ambient-bg text-[#181410] select-none border-b border-[#e6dfd3]"
      >
        {/* 1. Initial Centered Intro Screen (Visible Immediately at Top of /work) */}
        <div
          ref={introRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 z-20"
        >
          <h1 className="text-[clamp(42px,6.4vw,108px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#181410]">
            OUR WORK
            <span className="block text-[#c29438] mt-1">IN MOTION</span>
          </h1>
          <p className="mt-6 text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-[#5e5245] animate-pulse">
            Scroll to dive into our motion ↓
          </p>
        </div>

        {/* 2. Category Opposite-Sliding Headlines ("OUR WORK IN" / "[CATEGORY]") */}
        <div
          ref={l1Ref}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="absolute left-0 right-0 top-[calc(50%-0.98em)] font-extrabold text-[clamp(38px,6.2vw,116px)] leading-none tracking-[-0.045em] whitespace-nowrap text-center will-change-transform text-[#181410] pointer-events-none"
        >
          <span ref={l1SpanRef} className="inline-block mr-[14vw]">
            OUR WORK IN
          </span>
        </div>
        <div
          ref={l2Ref}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="absolute left-0 right-0 top-[calc(50%+0.03em)] font-extrabold text-[clamp(38px,6.2vw,116px)] leading-none tracking-[-0.045em] whitespace-nowrap text-center will-change-transform text-[#c29438] pointer-events-none"
        >
          <span ref={l2SpanRef} className="inline-block ml-[14vw]">
            PORTFOLIO
          </span>
        </div>

        {/* Center Horizontal Divider Rule for 3x2 Grid */}
        <div
          ref={ruleRef}
          className="absolute left-[3.5vw] right-[3.5vw] top-1/2 h-px bg-[#e6dfd3] origin-left scale-x-0 pointer-events-none"
        />

        {/* Three.js 3D Ribbon Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block pointer-events-none z-10"
        />

        {/* Bottom Status Bar */}
        <div className="absolute left-4 right-4 sm:left-8 sm:right-8 bottom-6 flex flex-wrap items-center justify-between gap-4 z-20 pointer-events-none">
          <div className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border bg-[#24180f] text-[#c29438] border-[#24180f] shadow-sm">
            All Projects ({CASE_STUDIES.length})
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#24180f]">
            <span>
              {isGridReady
                ? "Click any card for case study"
                : "Scroll to explore ↓"}
            </span>
            <span className="w-[22px] h-px bg-[#c29438]" />
          </div>
        </div>

        {/* Cursor-Following Project Pill */}
        <div
          ref={nameRef}
          className="fixed left-0 top-0 px-3.5 py-1.5 bg-[#24180f] text-[#c29438] border border-[#c29438]/40 rounded-full text-xs font-bold tracking-[0.03em] pointer-events-none opacity-0 transition-opacity duration-150 whitespace-nowrap z-30 shadow-lg"
        />
      </section>
    </div>
  );
}
