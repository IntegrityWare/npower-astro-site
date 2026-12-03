import { VIZ_NAME, VIZ_DESCRIPTION } from "@/lib/vizBranding";
// UNIQUE_MARKER_ABC123
import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from '@/lib/link';
import { ArrowRight, Play, ChevronDown, ChevronLeft, ChevronRight, BadgeCheck, Hexagon, Cpu, Globe2, Boxes } from "lucide-react";
import { PRODUCTS, WORKFLOWS, CAPABILITIES } from "@/lib/siteData";
import ProductCard from "@/components/shared/ProductCard";
import CTASection from "@/components/shared/CTASection";
import Reveal from "@/components/shared/Reveal";
import PageTitle from "@/components/shared/PageTitle";
import HomeFaq from "@/components/home/HomeFaq";
import { HOME_CONTENT } from "@/seo-content/home";

/* ------------------------------------------------------------------ */
/*  Living hexagonal mesh — self-drawing + traveling energy wave       */
/* ------------------------------------------------------------------ */
function HexMeshBackdrop() {
  const hexPoints = (cx, cy, r) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 3 * i - Math.PI / 6;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

  const cells = [];
  const r = 46;
  const w = r * Math.sqrt(3);
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 16; col++) {
      const cx = col * w + (row % 2 ? w / 2 : 0);
      const cy = row * r * 1.5;
      cells.push({ cx, cy, key: `${row}-${col}`, d: (row * 7 + col * 3) % 10 * 0.35, wave: (row + col) * 0.22 });
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="anim-grid-drift absolute -inset-[6%]">
        <svg className="w-full h-full opacity-[0.17]" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMid slice">
          {cells.map((c) =>
          <polygon
            key={c.key}
            points={hexPoints(c.cx, c.cy, r - 3)}
            fill="none"
            stroke="rgba(226,232,240,0.5)"
            strokeWidth="1"
            className="anim-draw"
            style={{ animationDelay: `${c.d}s` }} />

          )}
          {/* traveling red energy wave */}
          {cells.map((c) =>
          <polygon
            key={`w-${c.key}`}
            points={hexPoints(c.cx, c.cy, r - 3)}
            fill="none"
            strokeWidth="1.4"
            className="hex-wave"
            style={{ animationDelay: `${c.wave}s` }} />

          )}
          {cells.filter((_, i) => i % 9 === 0).map((c) =>
          <circle key={`n-${c.key}`} cx={c.cx} cy={c.cy - (r - 3)} r="3"
          fill="rgb(225,29,46)" className="anim-pulse-dot" style={{ animationDelay: `${c.d}s` }} />
          )}
        </svg>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(225,29,46,0.16),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(225,29,46,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
    </div>);

}

/* Self-running company facts ticker */
const COMPANY_FACTS = [
{ icon: Cpu, text: "Powered by IntegrityWare's Solids# geometry kernel" },
{ icon: Boxes, text: "6 specialized products — reverse engineering, design, or visualization" },
{ icon: Hexagon, text: "Organic Sub-D freedom with true NURBS / CAD precision" },
{ icon: Globe2, text: "Trusted by industrial designers and reverse engineers worldwide" }];

function CompanyFactTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % COMPANY_FACTS.length), 3400);
    return () => clearInterval(t);
  }, []);
  const Icon = COMPANY_FACTS[i].icon;
  return (
    <div key={i} className="fact-swap inline-flex items-center gap-2.5 text-sm text-slate-300 bg-white/5 border border-white/10 rounded-full px-4 py-2 backdrop-blur-sm">
      <Icon className="w-4 h-4 text-red-500 shrink-0" />
      {COMPANY_FACTS[i].text}
    </div>);

}

/* Rotating headline word — cycles on its own */
const HERO_WORDS = ["Reverse Engineering", "CAD Design", "Sub-D Modeling", "Class A Surfacing", "Scan-To-CAD", "CAD Visualization"];
function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % HERO_WORDS.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span key={i} className="word-swap text-red-500 [text-shadow:0_0_28px_rgba(225,29,46,0.45)]">{HERO_WORDS[i]}</span>);

}

function VizLaunchStrip() {
  const viz = PRODUCTS.find((product) => product.id === "power-surfacing-visualize");
  const introductoryLicense = viz.pricing.options.find((option) => option.label === "Perpetual License");
  return (
    <section aria-label="Power Surfacing VIZ 1.0 launch" className="bg-red-600 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-red-100">Now available</p>
          <h2 className="mt-1 text-xl font-bold">{VIZ_NAME} 1.0</h2>
          <p className="mt-1 text-sm text-red-50">Free 30-day evaluation · Intro perpetual pricing {introductoryLicense.price} through June 2027</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/pricing/downloads/studio/#visualize" className="btn-anim inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50">
            Start free evaluation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/buy/viz/" className="btn-anim inline-flex items-center rounded-lg border border-white/60 px-5 py-3 text-sm font-semibold hover:bg-red-700">
            View intro pricing
          </Link>
        </div>
      </div>
    </section>
  );
}

function HeroSection() {
  const layerRef = useRef(null);

  /* mouse parallax on the mesh — rAF-lerped, GPU only */
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0,ty = 0,cx = 0,cy = 0,raf;
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 26;
      ty = (e.clientY / window.innerHeight - 0.5) * 18;
    };
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      layer.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {window.removeEventListener("pointermove", onMove);cancelAnimationFrame(raf);};
  }, []);

  return (
    <section className="relative bg-neutral-950 overflow-hidden min-h-[92vh] flex items-center">
      {/* scene */}
      <div className="absolute inset-0 will-change-transform">
        <div className="aurora aurora-a w-[46rem] h-[46rem] -top-56 -left-40" style={{ background: "radial-gradient(circle, rgba(225,29,46,0.30), transparent 65%)" }} />
        <div className="aurora aurora-b w-[40rem] h-[40rem] -bottom-52 right-[-8rem]" style={{ background: "radial-gradient(circle, rgba(225,29,46,0.18), rgba(148,163,184,0.07) 45%, transparent 68%)" }} />
        <div ref={layerRef} className="absolute -inset-[3%] will-change-transform">
          <HexMeshBackdrop />
        </div>
      </div>

      {/* heartbeat rings behind the headline */}
      <div className="absolute left-[2%] md:left-[8%] top-1/2 -translate-y-1/2 w-[30rem] h-[30rem] pointer-events-none" aria-hidden="true">
        <div className="pulse-ring" />
        <div className="pulse-ring" style={{ animationDelay: "1.15s" }} />
        <div className="pulse-ring" style={{ animationDelay: "2.3s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-12 items-center">
          {/* copy */}
          <div className="hero-stagger min-w-0 relative z-10">
            <h1 className="font-bold text-white tracking-tight leading-[1.1] text-3xl sm:text-5xl lg:text-[3.4rem] mt-7 mb-6">
              <span className="sr-only">{HOME_CONTENT.hero.h1}</span>
              <span aria-hidden="true" className="block">
                <span className="lg:whitespace-nowrap">Power Surfacing Software</span>
                <br />
                <span className="lg:whitespace-nowrap">
                  for <RotatingWord />
                </span>
              </span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
              Power Surfacing provides Windows-based software for reverse engineering, scan-to-CAD, CAD design, Sub-D modeling, Class A surfacing, and CAD visualization. Across the Power Surfacing product family, users can reconstruct scanned meshes, ZBrush models and STL files as editable CAD geometry, create dimension-driven sketches, feature-based solids and freeform Sub-D surfaces, or import engineering models and create product visuals. Choose from standalone applications or integrated SOLIDWORKS add-ins.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products" className="btn-anim px-8 py-3.5 text-sm font-semibold text-white bg-red-600 rounded-lg inline-flex items-center gap-2">
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="https://www.youtube.com/watch?v=AM_ST-QX4Os" target="_blank" rel="noopener noreferrer" className="btn-anim px-8 py-3.5 text-sm font-semibold text-slate-300 bg-white/5 backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:text-white rounded-lg inline-flex items-center gap-2">
                <Play className="w-4 h-4" /> Watch VIZ Overview
              </a>
              <Link to="/pricing/trials" className="btn-anim px-8 py-3.5 text-sm font-semibold text-red-400 rounded-lg inline-flex items-center gap-2">
                Download Trial <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-8">
              <CompanyFactTicker />
            </div>
          </div>

          {/* model video — loops forever, floats gently */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-[32rem] max-w-full aspect-square lg:translate-x-10">
              <div className="absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(225,29,46,0.18),transparent_65%)] blur-2xl" />
              <div className="anim-float-gentle relative w-full h-full">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  src="/assets/hero-bmw.webm"
                  className="absolute inset-0 w-full h-full object-contain will-change-transform [filter:drop-shadow(0_34px_50px_rgba(0,0,0,0.65))_drop-shadow(0_0_44px_rgba(225,29,46,0.22))]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: window.innerHeight * 0.92, behavior: "smooth" })}
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer">
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="w-5 h-5 scroll-hint text-red-500" />
      </button>
    </section>);

}

/* ------------------------------------------------------------------ */
/*  Capability circuit — one line, a red light travels through words   */
/* ------------------------------------------------------------------ */
function CapabilityCircuit() {
  return (
    <section className="relative bg-neutral-950 border-b border-white/5 py-12 overflow-hidden">
      <div className="hairline absolute top-0 inset-x-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="cap-sweep flex flex-wrap items-center justify-center gap-y-4 text-center">
          {CAPABILITIES.map((c, i) =>
          <React.Fragment key={c.name}>
              <span className="cap-word px-4 text-[0.82rem] md:text-[0.97rem] font-semibold uppercase tracking-[0.22em] whitespace-nowrap select-none">
                {c.name}
              </span>
              {i < CAPABILITIES.length - 1 &&
            <span className="w-1.5 h-1.5 rotate-45 bg-red-600/70 shrink-0" aria-hidden="true" />
            }
            </React.Fragment>
          )}
        </div>
      </div>
    </section>);

}

/* ------------------------------------------------------------------ */
/*  Showcase carousel — hex arrows, auto-advance until you take over   */
/* ------------------------------------------------------------------ */
const SHOWCASE_SLIDES = [
{ src: "/assets/subd-showcase.mp4" },
{ src: "/assets/manifold-showcase.mp4" }];


function HexArrow({ dir, onClick }) {
  const Icon = dir > 0 ? ChevronRight : ChevronLeft;
  return (
    <button
      onClick={onClick}
      aria-label={dir > 0 ? "Next video" : "Previous video"}
      className="group/arrow relative w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-sm flex items-center justify-center overflow-hidden transition-all duration-300 ease-out hover:border-red-500/70 hover:bg-red-600 hover:scale-110 hover:shadow-[0_0_26px_-4px_rgba(225,29,46,0.7)] active:scale-95 focus:outline-none">
      <Icon className={`w-5 h-5 md:w-6 md:h-6 text-slate-300 group-hover/arrow:text-white transition-all duration-300 ${dir > 0 ? "group-hover/arrow:translate-x-0.5" : "group-hover/arrow:-translate-x-0.5"}`} />
    </button>
  );
}

function SubDShowcase() {
  const [[index, direction], setSlide] = useState([0, 0]);
  const manual = useRef(false);

  const go = (dir, isManual = false) => {
    if (isManual) manual.current = true;
    setSlide(([i]) => [(i + dir + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length, dir]);
  };

  const variants = {
    enter: (d) => ({
      x: d >= 0 ? "14%" : "-14%",
      opacity: 0,
      scale: 0.96,
      clipPath: d >= 0 ? "inset(0% 0% 0% 16% round 24px)" : "inset(0% 16% 0% 0% round 24px)"
    }),
    center: { x: 0, opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" },
    exit: (d) => ({
      x: d >= 0 ? "-9%" : "9%",
      opacity: 0,
      scale: 0.97,
      clipPath: d >= 0 ? "inset(0% 10% 0% 0% round 24px)" : "inset(0% 0% 0% 10% round 24px)"
    })
  };

  return (
    <section className="relative bg-neutral-950 py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(225,29,46,0.08),transparent_55%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12">
          <p className="eyebrow-glow text-[13px] md:text-[15px] font-bold uppercase tracking-[0.4em] text-red-500 mb-4">See It In Motion</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Subdivision Surface Modeling</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 110 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 md:gap-6">
          <HexArrow dir={-1} onClick={() => go(-1, true)} />

          <div className="relative flex-1 min-w-0">
            <div className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(ellipse_at_center,rgba(225,29,46,0.16),transparent_70%)] blur-2xl" />
            <div className="relative aspect-video">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.video
                  key={index}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onEnded={(e) => {
                    if (!manual.current) {go(1);return;}
                    e.currentTarget.currentTime = 0;
                    e.currentTarget.play();
                  }}
                  src={SHOWCASE_SLIDES[index].src}
                  className="absolute inset-0 w-full h-full object-cover rounded-3xl border border-white/10 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)] will-change-transform" />
                
              </AnimatePresence>
            </div>

            {/* slide dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {SHOWCASE_SLIDES.map((_, d) =>
              <button
                key={d}
                onClick={() => {if (d !== index) go(d > index ? 1 : -1, true);}}
                aria-label={`video ${d + 1}`}
                className={`h-1.5 rounded-full transition-all duration-400 ${d === index ? "w-8 bg-red-500" : "w-2.5 bg-white/20 hover:bg-white/40"}`} />

              )}
            </div>
          </div>

          <HexArrow dir={1} onClick={() => go(1, true)} />
        </motion.div>
      </div>
    </section>);

}

function ProductFamily() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Power Surfacing Product Family</h2>
          <p className="text-lg text-slate-600">
            The Power Surfacing product line covers reverse engineering, freeform modeling, advanced surfacing, and CAD visualization and rendering — as six specialized products, available standalone or as SOLIDWORKS add-ins.
          </p>
        </Reveal>

        <Reveal className="grid md:grid-cols-2 gap-x-12 gap-y-6 max-w-4xl mx-auto mb-14 pb-10 border-b border-slate-200">
          <div>
            <h3 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-2">Standalone Applications</h3>
            <p className="text-slate-600 text-sm mb-3">Reverse engineer, design, and visualize CAD without a third-party CAD license.</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
              <Link to="/products/power-surfacing-visualize" className="text-red-600 hover:text-red-700">VIZ</Link>
              <span className="text-slate-300">|</span>
              <Link to="/products/power-surfacing-studio" className="text-red-600 hover:text-red-700">Studio</Link>
              <span className="text-slate-300">|</span>
              <Link to="/products/power-surfacing-re-studio" className="text-red-600 hover:text-red-700">RE Studio</Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-2">SOLIDWORKS Add-ins</h3>
            <p className="text-slate-600 text-sm mb-3">Extend SOLIDWORKS with Sub-D, reverse engineering, and shelling.</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
              <Link to="/products/power-surfacing-solidworks" className="text-red-600 hover:text-red-700">Sub-D</Link>
              <span className="text-slate-300">|</span>
              <Link to="/products/power-surfacing-re-solidworks" className="text-red-600 hover:text-red-700">RE</Link>
              <span className="text-slate-300">|</span>
              <Link to="/products/power-shell-solidworks" className="text-red-600 hover:text-red-700">Shell</Link>
            </div>
          </div>
        </Reveal>

        <Reveal className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-slate-900">Choose your product</h3>
          <Link to="/products/comparison" className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700">
            Compare All <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {PRODUCTS.filter((p) => p.platform === "Standalone")
            .sort((a, b) => Number(b.id === "power-surfacing-visualize") - Number(a.id === "power-surfacing-visualize"))
            .map((product, i) =>
          <Reveal key={product.id} delay={i * 110} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          )}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.filter((p) => p.platform === "SOLIDWORKS Add-in").map((product, i) =>
          <Reveal key={product.id} delay={i * 110} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          )}
        </div>
        <div className="text-center mt-8 md:hidden">
          <Link to="/products/comparison" className="inline-flex items-center gap-1 text-sm font-semibold text-red-600">
            Compare All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>);

}

function FeaturedVideo() {
  return (
    <section className="py-20 bg-neutral-950" aria-labelledby="viz-featured-film">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal direction="left">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-500 mb-3">Power Surfacing VIZ 1.0 in action</p>
            <h2 id="viz-featured-film" className="text-3xl md:text-4xl font-bold text-white mb-4">From CAD to an AI-assisted animation</h2>
            <p className="text-lg text-slate-300 mb-6">{VIZ_DESCRIPTION}</p>
            <p className="text-slate-400 mb-6">Watch an arbor press disassemble and reassemble in an animation created with six Codex prompts, including materials, camera changes, and remote rendering.</p>
            <ul className="space-y-3 mb-8">
              {[
                "Guide materials, camera framing, and movement through the AI bridge",
                "Refine the animation with direct editing and keyframe controls",
                "Render with LuxCore or Cycles; use bundled KeyShot for still images",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-300">
                  <BadgeCheck className="w-5 h-5 text-red-500 shrink-0" /> {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link to="/products/power-surfacing-visualize/" className="btn-anim inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg">
                Explore Power Surfacing VIZ <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/resources/viz-videos/" className="btn-anim inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border border-slate-600 hover:border-red-500 rounded-lg">
                Browse VIZ Video Library <Play className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal direction="right" delay={120}>
            <figure>
              <video
                src="/assets/viz-ai-arbor-press.mp4"
                poster="/assets/viz-ai-arbor-press.jpg"
                controls
                playsInline
                preload="none"
                aria-label="AI-assisted arbor press disassembly and reassembly animation in Power Surfacing VIZ"
                className="aspect-video w-full rounded-xl border border-slate-700 bg-neutral-900"
              />
              <figcaption className="mt-3 text-sm text-slate-400">An arbor press animation created in Power Surfacing VIZ with AI assistance and direct editing.</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function KeyWorkflows() {
  const featured = WORKFLOWS.filter((w) =>
  ["scan-to-cad", "freeform-sub-d", "industrial-design-solidworks", "cad-visualization"].includes(w.id)
  );
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Key Workflows</h2>
            <p className="text-lg text-slate-600">Start with the path that matches your work — scan-to-CAD, freeform Sub-D, SOLIDWORKS industrial design, or CAD visualization.</p>
          </div>
          <Link to="/workflows" className="hidden md:inline-flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700">
            All Workflows <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((wf, i) =>
          <Reveal key={wf.id} delay={i * 100} className="h-full">
              <Link to={wf.path} className="group flex flex-col h-full">
                <div className="img-shadow-frame aspect-video bg-white border border-slate-200 mb-4 overflow-hidden">
                  <img src={wf.image} alt={wf.name} loading="lazy" className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-700" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-red-600 transition-colors">{wf.name}</h3>
                <p className="text-sm text-slate-500 line-clamp-3 mb-3">{wf.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-red-600 mt-auto">
                  Explore workflow <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            </Reveal>
          )}
        </div>
        <div className="text-center mt-10 md:hidden">
          <Link to="/workflows" className="inline-flex items-center gap-1 text-sm font-semibold text-red-600">All Workflows <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </section>);

}

export default function Home() {
  return (
    <div>
      <PageTitle
        title={HOME_CONTENT.meta.title}
        description={HOME_CONTENT.meta.description}
        canonicalPath={HOME_CONTENT.meta.canonicalPath}
      />
      <VizLaunchStrip />
      <HeroSection />
      <FeaturedVideo />
      <CapabilityCircuit />
      <SubDShowcase />
      <ProductFamily />
      <KeyWorkflows />
      <HomeFaq />
      <CTASection
        title="Ready to Transform Your Workflow?"
        subtitle="Choose a product for reverse engineering, design, or CAD visualization — watch demos, or download a free trial."
        actions={[
        { label: "Explore Products", path: "/products" },
        { label: "Watch Demos", path: "/resources/demos" },
        { label: "Download Trial", path: "/pricing/trials" }]
        } />

    </div>);

}
