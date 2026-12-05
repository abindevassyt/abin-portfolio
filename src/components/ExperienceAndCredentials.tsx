import { Award, Briefcase, GraduationCap, Shield } from "lucide-react";

const TIMELINE_ITEMS = [
  {
    title: "Santhome Innovators Program (SIP) Intern",
    org: "St. Thomas College (Autonomous), Thrissur",
    period: "Dec 2025 – Present",
    type: "Internship",
    detail:
      "Led college website and social media modernization, coordinated PR & alumni initiatives, and produced institutional media campaigns.",
  },
  {
    title: "Full Stack, ML, GenAI, UI/UX & Data Internships",
    org: "SmartInternz & Coding Samurai",
    period: "Sep 2025 – Dec 2025",
    type: "Internships",
    detail:
      "Completed multi-track engineering internships across Full Stack Web, Machine Learning, Generative AI, UI/UX Prototyping, Data Science, and Power BI Analytics.",
  },
  {
    title: "Technical Overseer & Coordinator",
    org: "Srishti 2.4 & 2.5 (Annual CS Dept Fest)",
    period: "Nov 2023 – Mar 2025",
    type: "Leadership",
    detail:
      "Directed fest visual identity, event brochures, and web platform updates — boosting student engagement metrics by 30%.",
  },
  {
    title: "NCC Cadet — NCC 'B' Certificate ('A' Grade)",
    org: "23 (K) Bn, Ernakulam Group",
    period: "Sep 2022 – Mar 2025",
    type: "Discipline",
    detail:
      "Trained in leadership, camp operations, and disciplined execution under pressure; earned 'A' Grade in NCC 'B' Certificate.",
  },
  {
    title: "Young Innovators Programme (YIP 2022 & 2023)",
    org: "Kerala Government Innovation Challenge",
    period: "2022 – 2023",
    type: "Innovation",
    detail:
      "Proposed an innovative technical solution for a state-level public challenge identified under the Government of Kerala YIP.",
  },
];

export function ExperienceAndCredentials() {
  return (
    <section id="experience" className="border-b border-white/10 bg-[#090D16] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
          // Experience, Academics & Leadership
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Verified Timeline & Credentials
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {/* Timeline */}
          <div className="space-y-4 lg:col-span-2">
            {TIMELINE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-slate-700"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-400">
                    <Briefcase className="h-3.5 w-3.5" />
                    {item.type}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-slate-300">{item.org}</p>
                <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Education & Honors Sidebar */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
              <div className="flex items-center gap-2 text-cyan-400">
                <GraduationCap className="h-5 w-5" />
                <h3 className="font-semibold text-white">Academic Degrees</h3>
              </div>
              <div className="mt-4 space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-white">
                    Master of Computer Applications (MCA)
                  </p>
                  <p className="text-xs text-slate-400">
                    IGNOU • 2025 – Present
                  </p>
                </div>
                <div className="border-t border-slate-800 pt-3">
                  <p className="font-semibold text-white">
                    B.Sc. Computer Science
                  </p>
                  <p className="text-xs text-emerald-400 font-mono">
                    First Class with Distinction
                  </p>
                  <p className="text-xs text-slate-400">
                    St. Thomas College (Autonomous), Thrissur • 2022 – 2025
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
              <div className="flex items-center gap-2 text-amber-400">
                <Shield className="h-5 w-5" />
                <h3 className="font-semibold text-white">Key Certifications</h3>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <Award className="h-3.5 w-3.5 shrink-0 text-amber-400 mt-0.5" />
                  <span>NCC &apos;B&apos; Certificate (&apos;A&apos; Grade) — 23 (K) Bn</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-3.5 w-3.5 shrink-0 text-cyan-400 mt-0.5" />
                  <span>AI For Everyone — DeepLearning.AI (Coursera)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-3.5 w-3.5 shrink-0 text-cyan-400 mt-0.5" />
                  <span>Career Essentials in Generative AI — Microsoft & LinkedIn</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-3.5 w-3.5 shrink-0 text-cyan-400 mt-0.5" />
                  <span>Agile with Atlassian Jira — Coursera</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="h-3.5 w-3.5 shrink-0 text-cyan-400 mt-0.5" />
                  <span>Python Programming & Video Games — Univ. of Alberta</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
