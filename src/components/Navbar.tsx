"use client";

import { FileDown, Palette, SplitSquareHorizontal, Terminal } from "lucide-react";
import { PROFILE, type LensMode } from "@/data/profile";

interface NavbarProps {
  lens: LensMode;
  onChangeLens: (lens: LensMode) => void;
}

const LENS_OPTIONS: {
  id: LensMode;
  label: string;
  shortLabel: string;
  icon: typeof Terminal;
}[] = [
  { id: "engineering", label: "Engineering & Infra", shortLabel: "Engineering", icon: Terminal },
  { id: "dual", label: "Dual Split View", shortLabel: "Dual View", icon: SplitSquareHorizontal },
  { id: "creative", label: "Creative Studio", shortLabel: "Creative", icon: Palette },
];

export function Navbar({ lens, onChangeLens }: NavbarProps) {
  const accentBorder =
    lens === "creative"
      ? "border-amber-500/25"
      : lens === "engineering"
        ? "border-cyan-500/25"
        : "border-white/10";

  return (
    <header
      className={`sticky top-0 z-50 border-b ${accentBorder} bg-[#090D16]/80 backdrop-blur-xl transition-colors duration-300`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Left: Monogram + Availability Pulse */}
        <a href="#top" className="flex items-center gap-3 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-amber-500/20 font-mono text-sm font-bold tracking-wider text-white">
            {PROFILE.monogram}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-semibold tracking-wide text-slate-100">
              {PROFILE.name}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </span>
          </div>
        </a>

        {/* Center: 3-state Dual-Lens Pill Switcher + Quick Anchors */}
        <div className="flex items-center gap-4">
          <div
            role="tablist"
            aria-label="Dual-Lens Mode Switcher"
            className="flex items-center rounded-full border border-white/10 bg-slate-900/90 p-1 shadow-inner"
          >
            {LENS_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = lens === opt.id;
              const activeClasses =
                opt.id === "engineering"
                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/40"
                  : opt.id === "creative"
                    ? "bg-amber-500/20 text-amber-300 border-amber-400/40"
                    : "bg-white/15 text-white border-white/25";

              return (
                <button
                  key={opt.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeLens(opt.id)}
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? activeClasses
                      : "border-transparent text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">{opt.label}</span>
                  <span className="md:hidden">{opt.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <nav className="hidden xl:flex items-center gap-5 text-xs font-medium text-slate-300">
            <a href="#projects" className="hover:text-cyan-300 transition-colors">
              Projects
            </a>
            <a href="#creative-lab" className="hover:text-amber-300 transition-colors">
              Creative Lab
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a href="#ats-resume" className="hover:text-emerald-300 transition-colors">
              ATS Resume
            </a>
          </nav>
        </div>

        {/* Right: Primary ATS Resume CTA */}
        <a
          href="#ats-resume"
          className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
            lens === "creative"
              ? "bg-amber-500 text-stone-950 hover:bg-amber-400"
              : "bg-cyan-500 text-slate-950 hover:bg-cyan-400"
          }`}
        >
          <FileDown className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Download ATS Resume</span>
          <span className="sm:hidden">Resume</span>
        </a>
      </div>
    </header>
  );
}
