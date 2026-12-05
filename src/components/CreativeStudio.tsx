"use client";

import { useState } from "react";
import { Film, Image as ImageIcon, Maximize2, Play, X } from "lucide-react";
import {
  CREATIVE_HIGHLIGHTS,
  filterCreativeAssets,
  type CreativeFilter,
} from "@/data/creative";
import type { MediaAsset } from "@/data/mediaManifest";

const CREATIVE_FILTERS: { id: CreativeFilter; label: string }[] = [
  { id: "all", label: "All Media" },
  { id: "videos", label: "Videos & Motion" },
  { id: "posters", label: "Posters & Campaigns" },
  { id: "logos", label: "Logos & Brand Identity" },
  { id: "ui-3d", label: "3D & UI/UX" },
];

export function CreativeStudio({ highlighted }: { highlighted: boolean }) {
  const [filter, setFilter] = useState<CreativeFilter>("all");
  const [showAll, setShowAll] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<MediaAsset | null>(null);

  const filtered = filterCreativeAssets(filter);
  const visibleItems = showAll ? filtered : filtered.slice(0, 12);

  return (
    <section
      id="creative-lab"
      className={`border-b border-amber-500/15 bg-[#12100E] py-20 transition-opacity duration-300 ${
        highlighted ? "opacity-100" : "opacity-85"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
              // Creative & Visual Studio
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-amber-50 sm:text-4xl">
              Posters, Brand Marks, 3D & Motion Reels
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-400">
              Every visual below is ingested directly from my Google Drive production
              archives — spanning Srishti 2.4 & 2.5, InAmigos Foundation, SIP
              Internship, and 23 (K) Bn NCC.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CREATIVE_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setFilter(f.id);
                  setShowAll(false);
                }}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  filter === f.id
                    ? "border-amber-400 bg-amber-500/20 text-amber-200"
                    : "border-stone-800 bg-stone-900/80 text-stone-400 hover:border-stone-700 hover:text-stone-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Creative Pillars */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CREATIVE_HIGHLIGHTS.map((hl) => (
            <div
              key={hl.id}
              className="rounded-2xl border border-amber-500/15 bg-stone-900/60 p-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                {hl.category}
              </span>
              <h3 className="mt-2 font-serif text-lg font-semibold text-amber-50">
                {hl.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-stone-400">
                {hl.description}
              </p>
              <p className="mt-3 font-mono text-[11px] text-amber-300">
                {hl.metric}
              </p>
            </div>
          ))}
        </div>

        {/* Masonry Media Gallery */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {visibleItems.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => setLightboxItem(asset)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-stone-800 bg-stone-950 text-left transition hover:border-amber-500/50 cursor-pointer"
            >
              {asset.type === "video" ? (
                <div className="relative aspect-video w-full overflow-hidden bg-stone-900">
                  {asset.poster ? (
                    <img
                      src={asset.poster}
                      alt={asset.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <video
                      src={asset.src}
                      muted
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition group-hover:bg-black/25">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-stone-950 shadow-lg">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative overflow-hidden bg-stone-900">
                  <img
                    src={asset.src}
                    alt={asset.title}
                    loading="lazy"
                    className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-amber-300 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </div>
                </div>
              )}

              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-amber-400">
                    {asset.type === "video" ? (
                      <Film className="h-3 w-3" />
                    ) : (
                      <ImageIcon className="h-3 w-3" />
                    )}
                    {asset.sourceFolder}
                  </span>
                </div>
                <h4 className="mt-1.5 text-sm font-semibold text-amber-50">
                  {asset.title}
                </h4>
                <p className="mt-1 font-mono text-[11px] text-stone-400">
                  {asset.toolTag}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filtered.length > 12 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-5 py-2.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20 cursor-pointer"
            >
              {showAll
                ? "Show Compact Gallery (12)"
                : `Load All ${filtered.length} Drive Assets`}
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Media Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-amber-500/30 bg-[#14110F] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-800 px-5 py-3.5">
              <div>
                <h3 className="font-serif text-lg font-semibold text-amber-50">
                  {lightboxItem.title}
                </h3>
                <p className="font-mono text-xs text-stone-400">
                  {lightboxItem.sourceFolder} • {lightboxItem.toolTag}
                </p>
              </div>
              <button
                onClick={() => setLightboxItem(null)}
                aria-label="Close media lightbox"
                className="rounded-lg border border-stone-700 p-2 text-stone-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex max-h-[78vh] items-center justify-center bg-black p-4">
              {lightboxItem.type === "video" ? (
                <video
                  src={lightboxItem.src}
                  poster={lightboxItem.poster}
                  controls
                  autoPlay
                  className="max-h-[72vh] w-full rounded-lg"
                />
              ) : (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  className="max-h-[72vh] w-auto rounded-lg object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
