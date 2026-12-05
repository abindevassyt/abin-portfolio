"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles, Terminal } from "lucide-react";
import { PROFILE, type LensMode } from "@/data/profile";
import { PORTRAIT_ASSETS } from "@/data/mediaManifest";

interface SplitHeroProps {
  lens: LensMode;
  onChangeLens: (lens: LensMode) => void;
}

export function SplitHero({ lens, onChangeLens }: SplitHeroProps) {
  const [hoveredPane, setHoveredPane] = useState<"left" | "right" | null>(null);
  const [mobileTab, setMobileTab] = useState<"left" | "right">("left");
  const prefersReducedMotion = useReducedMotion();

  const getDesktopWidth = (pane: "left" | "right") => {
    if (lens === "engineering") return pane === "left" ? "100%" : "0%";
    if (lens === "creative") return pane === "right" ? "100%" : "0%";
    if (hoveredPane === pane) return "58%";
    if (hoveredPane && hoveredPane !== pane) return "42%";
    return "50%";
  };

  const springTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 220, damping: 28 };

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10">
      {/* Identity & Portrait Floating Centerpiece (Desktop) */}
      <div className="pointer-events-none relative z-20 mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-6">
        <div className="pointer-events-auto mx-auto flex w-fit items-center gap-3 rounded-full border border-white/15 bg-slate-950/85 px-3 py-1.5 shadow-2xl backdrop-blur-md">
          <img
            src={PORTRAIT_ASSETS.hero}
            alt={PROFILE.name}
            className="h-9 w-9 rounded-full object-cover ring-2 ring-cyan-400/40"
          />
          <div className="pr-2">
            <p className="text-xs font-semibold text-white">{PROFILE.name}</p>
            <p className="flex items-center gap-1 text-[11px] text-slate-400">
              <MapPin className="h-3 w-3 text-cyan-400" />
              {PROFILE.locations}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex gap-2 px-4 pt-4 lg:hidden">
        <button
          onClick={() => setMobileTab("left")}
          className={`flex-1 rounded-lg border py-2 text-xs font-mono font-semibold transition ${
            mobileTab === "left"
              ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-300"
              : "border-white/10 bg-slate-900 text-slate-400"
          }`}
        >
          ⚡ Engineer & Infra
        </button>
        <button
          onClick={() => setMobileTab("right")}
          className={`flex-1 rounded-lg border py-2 text-xs font-serif font-semibold transition ${
            mobileTab === "right"
              ? "border-amber-400/50 bg-amber-500/15 text-amber-300"
              : "border-white/10 bg-stone-900 text-slate-400"
          }`}
        >
          🎨 Creative Studio
        </button>
      </div>

      {/* Desktop Split-Reality Container */}
      <div className="hidden lg:flex min-h-[600px] w-full">
        {/* Left Pane: Engineering & Infrastructure */}
        <motion.div
          animate={{
            width: getDesktopWidth("left"),
            opacity: lens === "creative" ? 0 : 1,
          }}
          transition={springTransition}
          onMouseEnter={() => setHoveredPane("left")}
          onMouseLeave={() => setHoveredPane(null)}
          className={`relative flex flex-col justify-between overflow-hidden bg-[#090D16] ${
            lens === "creative" ? "pointer-events-none" : "p-12 pt-28"
          }`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(6,182,212,0.16),transparent_55%)]"
          />
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] tracking-widest text-cyan-300">
              <Terminal className="h-3.5 w-3.5" />
              {PROFILE.hero.engineering.tag}
            </span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-white xl:text-4xl leading-tight">
              {PROFILE.hero.engineering.headline}
            </h1>
            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.hero.engineering.proofPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 font-mono text-xs text-slate-300"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-10 flex items-center gap-4">
            <a
              href="#projects"
              onClick={() => onChangeLens("engineering")}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              {PROFILE.hero.engineering.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <span className="font-mono text-xs text-slate-500">
              4 Target Tracks • RHEL / Azure / GCP / Flutter
            </span>
          </div>
        </motion.div>

        {/* Right Pane: Creative Director & Visual Storyteller */}
        <motion.div
          animate={{
            width: getDesktopWidth("right"),
            opacity: lens === "engineering" ? 0 : 1,
          }}
          transition={springTransition}
          onMouseEnter={() => setHoveredPane("right")}
          onMouseLeave={() => setHoveredPane(null)}
          className={`relative flex flex-col justify-between overflow-hidden border-l border-white/10 bg-[#12100E] ${
            lens === "engineering" ? "pointer-events-none" : "p-12 pt-28"
          }`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_25%,rgba(245,158,11,0.16),transparent_55%)]"
          />
          <div className="relative z-10 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] tracking-widest text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              {PROFILE.hero.creative.tag}
            </span>
            <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-amber-50 xl:text-4xl leading-tight">
              {PROFILE.hero.creative.headline}
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.hero.creative.proofPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-amber-500/20 bg-stone-900/90 px-3 py-1 text-xs text-amber-100/90"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 mt-10 flex items-center gap-4">
            <a
              href="#creative-lab"
              onClick={() => onChangeLens("creative")}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
            >
              {PROFILE.hero.creative.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <span className="text-xs text-stone-400">
              Real Drive Posters • Motion Reels • Brand Marks
            </span>
          </div>
        </motion.div>
      </div>

      {/* Mobile Stacked Hero */}
      <div className="px-4 py-6 lg:hidden">
        {mobileTab === "left" ? (
          <div className="rounded-2xl border border-cyan-500/25 bg-[#090D16] p-6">
            <span className="inline-flex items-center gap-2 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-cyan-300">
              {PROFILE.hero.engineering.tag}
            </span>
            <h1 className="mt-4 text-2xl font-bold text-white">
              {PROFILE.hero.engineering.headline}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROFILE.hero.engineering.proofPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                >
                  {pill}
                </span>
              ))}
            </div>
            <a
              href="#projects"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950"
            >
              {PROFILE.hero.engineering.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="rounded-2xl border border-amber-500/25 bg-[#12100E] p-6">
            <span className="inline-flex items-center gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-amber-300">
              {PROFILE.hero.creative.tag}
            </span>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-amber-50">
              {PROFILE.hero.creative.headline}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROFILE.hero.creative.proofPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-amber-500/20 bg-stone-900 px-2.5 py-1 text-[11px] text-amber-100"
                >
                  {pill}
                </span>
              ))}
            </div>
            <a
              href="#creative-lab"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-stone-950"
            >
              {PROFILE.hero.creative.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
