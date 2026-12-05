"use client";

import { useState } from "react";
import type { LensMode } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { SplitHero } from "@/components/SplitHero";
import { EngineeringSection } from "@/components/EngineeringSection";
import { CreativeStudio } from "@/components/CreativeStudio";
import { AtsResumeCenter } from "@/components/AtsResumeCenter";
import { ExperienceAndCredentials } from "@/components/ExperienceAndCredentials";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [lens, setLens] = useState<LensMode>("dual");

  return (
    <div className="min-h-screen flex flex-col bg-[#090D16] text-slate-100">
      <Navbar lens={lens} onChangeLens={setLens} />
      <main className="flex-1">
        <SplitHero lens={lens} onChangeLens={setLens} />
        {lens === "creative" ? (
          <>
            <CreativeStudio highlighted />
            <EngineeringSection highlighted={false} />
          </>
        ) : (
          <>
            <EngineeringSection highlighted />
            <CreativeStudio highlighted={lens === "dual"} />
          </>
        )}
        <ExperienceAndCredentials />
        <AtsResumeCenter />
      </main>
      <Footer />
    </div>
  );
}
