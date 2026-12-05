"use client";

import { useState } from "react";
import { Check, Copy, FileDown, FileCheck2 } from "lucide-react";
import {
  ROLE_RESUMES,
  SHARED_EDUCATION,
  SHARED_RESUME_HEADER,
  type TargetRoleId,
} from "@/data/resumes";
import {
  downloadAtsResumePdf,
  generatePlainTextResume,
} from "@/utils/generateAtsPdf";

const ROLE_ORDER: TargetRoleId[] = [
  "flutter-developer",
  "linux-datacenter-manager",
  "cloud-engineer",
  "ai-engineer",
];

export function AtsResumeCenter() {
  const [selectedRole, setSelectedRole] = useState<TargetRoleId>("flutter-developer");
  const [copied, setCopied] = useState(false);

  const profile = ROLE_RESUMES[selectedRole];

  const handleCopyPlainText = async () => {
    const text = generatePlainTextResume(profile);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="ats-resume"
      className="border-b border-white/10 bg-[#0B101B] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              // Role-Targeted ATS Resume Engine
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Instant Pure-Text ATS PDF Downloads
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Select a target role below to preview and download a 100% machine-readable,
              single-column Helvetica PDF engineered for Workday, Greenhouse, and Lever.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => downloadAtsResumePdf(profile)}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 cursor-pointer"
            >
              <FileDown className="h-4 w-4" />
              Download ATS PDF
            </button>
            <button
              onClick={handleCopyPlainText}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Copied Plain-Text!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Plain-Text ATS Version
                </>
              )}
            </button>
          </div>
        </div>

        {/* Role Selector Tabs */}
        <div
          role="tablist"
          aria-label="Target Role Resumes"
          className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {ROLE_ORDER.map((roleId) => {
            const r = ROLE_RESUMES[roleId];
            const active = roleId === selectedRole;
            return (
              <button
                key={roleId}
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedRole(roleId)}
                className={`rounded-xl border px-4 py-3 text-left transition cursor-pointer ${
                  active
                    ? "border-emerald-400/60 bg-emerald-500/15 text-white"
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Target Track
                </p>
                <p className="mt-0.5 text-sm font-semibold">{r.label}</p>
              </button>
            );
          })}
        </div>

        {/* Live Single-Column ATS Paper Preview */}
        <div className="mt-6 rounded-2xl border border-slate-700/80 bg-white p-6 text-slate-900 shadow-2xl sm:p-10">
          <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <FileCheck2 className="h-4 w-4 text-emerald-600" />
              {profile.fileName}
            </span>
            <span className="font-mono">Single-Column • 0.6in Margins • Pure Text Layer</span>
          </div>

          <div className="space-y-5 font-sans text-sm leading-relaxed">
            {/* Header */}
            <div>
              <h3 className="text-xl font-bold tracking-tight text-slate-950">
                {SHARED_RESUME_HEADER.name}
              </h3>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
                {profile.targetHeadline}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {SHARED_RESUME_HEADER.location} | {SHARED_RESUME_HEADER.email} |{" "}
                {SHARED_RESUME_HEADER.phone}
              </p>
              <p className="text-xs text-slate-600">
                GitHub: {SHARED_RESUME_HEADER.github} | LinkedIn:{" "}
                {SHARED_RESUME_HEADER.linkedin}
              </p>
            </div>

            {/* SUMMARY */}
            <div>
              <h4 className="border-b border-slate-400 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                SUMMARY
              </h4>
              <p className="mt-2 text-xs text-slate-800">{profile.summary}</p>
            </div>

            {/* TECHNICAL SKILLS */}
            <div>
              <h4 className="border-b border-slate-400 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                TECHNICAL SKILLS
              </h4>
              <div className="mt-2 space-y-1 text-xs text-slate-800">
                {profile.skillGroups.map((g) => (
                  <p key={g.group}>
                    <span className="font-semibold">{g.group}:</span>{" "}
                    {g.items.join(", ")}
                  </p>
                ))}
              </div>
            </div>

            {/* EXPERIENCE */}
            <div>
              <h4 className="border-b border-slate-400 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                EXPERIENCE
              </h4>
              <div className="mt-2 space-y-3">
                {profile.experience.map((exp) => (
                  <div key={`${exp.role}-${exp.organization}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-900">
                        {exp.role} — {exp.organization}
                      </span>
                      <span className="text-slate-600">
                        {exp.period} | {exp.location}
                      </span>
                    </div>
                    <ul className="mt-1 list-disc pl-5 text-xs text-slate-800 space-y-0.5">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* PROJECTS */}
            <div>
              <h4 className="border-b border-slate-400 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                PROJECTS
              </h4>
              <div className="mt-2 space-y-2.5">
                {profile.projects.map((proj) => (
                  <div key={proj.name}>
                    <p className="text-xs font-bold text-slate-900">
                      {proj.name}{" "}
                      <span className="font-normal text-slate-600">
                        ({proj.tech})
                      </span>
                    </p>
                    <ul className="mt-0.5 list-disc pl-5 text-xs text-slate-800">
                      {proj.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* EDUCATION */}
            <div>
              <h4 className="border-b border-slate-400 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                EDUCATION
              </h4>
              <div className="mt-2 space-y-2">
                {SHARED_EDUCATION.map((edu) => (
                  <div key={edu.degree} className="text-xs">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="font-bold text-slate-900">{edu.degree}</span>
                      <span className="text-slate-600">{edu.period}</span>
                    </div>
                    <p className="text-slate-700">
                      {edu.institution} — {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CERTIFICATIONS */}
            <div>
              <h4 className="border-b border-slate-400 pb-0.5 text-xs font-bold uppercase tracking-wider text-slate-900">
                CERTIFICATIONS
              </h4>
              <ul className="mt-2 list-disc pl-5 text-xs text-slate-800 space-y-0.5">
                {profile.certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
