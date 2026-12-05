"use client";

import { useState } from "react";
import { Code2, Cpu, ExternalLink, GitBranch, Layers, Server, Smartphone, X } from "lucide-react";
import {
  ENGINEERING_PROJECTS,
  LATEST_GITHUB_REPOS,
  STACK_PILLARS,
  type EngineeringProject,
  type EngineeringTrack,
} from "@/data/projects";

const TRACK_FILTERS: { id: EngineeringTrack; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "flutter", label: "Flutter & Mobile" },
  { id: "cloud-linux", label: "Cloud & Linux Infra" },
  { id: "ai-data", label: "AI & Data Systems" },
];

const PILLAR_ICONS = {
  "pillar-flutter": Smartphone,
  "pillar-linux": Server,
  "pillar-cloud": Layers,
  "pillar-ai": Cpu,
} as const;

export function EngineeringSection({ highlighted }: { highlighted: boolean }) {
  const [activeTrack, setActiveTrack] = useState<EngineeringTrack>("all");
  const [selectedProject, setSelectedProject] = useState<EngineeringProject | null>(null);

  const visibleProjects =
    activeTrack === "all"
      ? ENGINEERING_PROJECTS
      : ENGINEERING_PROJECTS.filter((p) => p.tracks.includes(activeTrack));

  return (
    <section
      id="projects"
      className={`border-b border-white/10 bg-[#090D16] py-20 transition-opacity duration-300 ${
        highlighted ? "opacity-100" : "opacity-85"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              // Engineering & Infrastructure Wing
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production Systems & Role-Tagged Case Studies
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Click any project card to inspect its architecture diagram, SQL/code
              pipeline, and measurable impact across Flutter, Linux, Cloud, and AI.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {TRACK_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveTrack(f.id)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition cursor-pointer ${
                  activeTrack === f.id
                    ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                    : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 text-left transition hover:border-cyan-500/50 hover:bg-slate-900/90 cursor-pointer"
            >
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {project.roleTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-4 text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-4">
                <p className="font-mono text-[11px] text-emerald-400">
                  {project.impactMetric}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400">
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Inspect Architecture & Code →</span>
                  </span>
                  {(project.repoUrl || project.docUrl) && (
                    <a
                      href={project.repoUrl ?? project.docUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200 hover:bg-cyan-500/20"
                    >
                      <span>{project.repoUrl ? "GitHub Repo" : "Drive Specs"}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 4-Pillar Technical Stack Matrix */}
        <div className="mt-20">
          <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            // 4-Pillar Technical Matrix
          </span>
          <h3 className="mt-2 text-2xl font-bold text-white">
            Core Stack Mapped to Target Engineering Roles
          </h3>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {STACK_PILLARS.map((pillar) => {
              const Icon =
                PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Cpu;
              return (
                <div
                  key={pillar.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-5"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h4 className="font-semibold text-white">{pillar.role}</h4>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pillar.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-5 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
                    {pillar.proof}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Latest 6 GitHub Repositories (@abindevassyt) */}
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                // Latest from GitHub (@abindevassyt)
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white">
                Recent Repositories & Open-Source Builds
              </h3>
            </div>
            <a
              href="https://github.com/abindevassyt?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400 hover:text-cyan-300"
            >
              View All on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LATEST_GITHUB_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/40 p-5 transition hover:border-cyan-500/50 hover:bg-slate-900/80"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                      <GitBranch className="h-3.5 w-3.5" />
                      {repo.name}
                    </span>
                    <span className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {repo.language}
                    </span>
                  </div>
                  <h4 className="mt-3 text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {repo.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {repo.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-800/80 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {repo.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span>Updated {repo.updatedAt}</span>
                    <span className="inline-flex items-center gap-1 text-cyan-400">
                      Repo <ExternalLink className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Architecture & Impact Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-cyan-500/30 bg-[#0B111E] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.roleTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <p className="font-mono text-xs text-slate-400">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="rounded-lg border border-slate-700 p-2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedProject.summary}
            </p>

            {(selectedProject.repoUrl || selectedProject.docUrl) && (
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 hover:bg-cyan-400"
                  >
                    <span>Open GitHub Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.docUrl && (
                  <a
                    href={selectedProject.docUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20"
                  >
                    <span>Open Google Drive Folder</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}

            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-400">
                  {selectedProject.architectureLabel}
                </span>
                <span className="font-mono text-[11px] text-emerald-400">
                  {selectedProject.impactMetric}
                </span>
              </div>
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
                <code>{selectedProject.architectureSnippet}</code>
              </pre>
            </div>

            <div className="mt-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Key Engineering Outcomes
              </h4>
              <ul className="mt-2 space-y-2">
                {selectedProject.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
