export type EngineeringTrack =
  | "all"
  | "flutter"
  | "cloud-linux"
  | "ai-data";

export interface EngineeringProject {
  id: string;
  title: string;
  subtitle: string;
  tracks: Exclude<EngineeringTrack, "all">[];
  roleTags: string[];
  summary: string;
  impactMetric: string;
  stack: string[];
  architectureSnippet: string;
  architectureLabel: string;
  highlights: string[];
  repoUrl?: string;
  docUrl?: string;
}

export const ENGINEERING_PROJECTS: EngineeringProject[] = [
  {
    id: "rigcraft",
    title: "RigCraft — 3D PC Builder",
    subtitle: "Cross-Platform Flutter Hardware Configurator",
    tracks: ["flutter", "ai-data"],
    roleTags: ["Flutter Developer", "AI Engineer"],
    summary:
      "Cross-platform Flutter application combining interactive 3D hardware visualization with an AI-assisted compatibility validation engine for CPU, motherboard, PSU wattage, and chassis clearance.",
    impactMetric: "Real-time 3D Viewport + Socket/Wattage Rule Engine",
    stack: ["Flutter", "Dart", "3D Rendering", "REST APIs", "Compatibility Graph"],
    architectureLabel: "Flutter State & Compatibility Pipeline",
    architectureSnippet: `// RigCraft Compatibility & Wattage Evaluator
class BuildValidator {
  ValidationResult evaluate(PcBuild build) {
    final socketMatch = build.cpu.socket == build.motherboard.socket;
    final ramMatch = build.ram.ddrGen == build.motherboard.ddrGen;
    final requiredWatts = (build.cpu.tdp + build.gpu.tdp + 120) * 1.25;
    final psuOk = build.psu.wattage >= requiredWatts;
    return ValidationResult(
      isCompatible: socketMatch && ramMatch && psuOk,
      headroomWatts: build.psu.wattage - requiredWatts.round(),
    );
  }
}`,
    highlights: [
      "Interactive 3D hardware inspection with responsive mobile & desktop layouts.",
      "Automated bottleneck and TDP wattage headroom checks before checkout/export.",
      "Clean provider-driven state architecture separating UI widgets from rule evaluation.",
    ],
    repoUrl: "https://github.com/abindevassyt/rigcraft-3d",
  },
  {
    id: "odsis",
    title: "ODSIS — Online Date Sheet & Invigilation System",
    subtitle: "Django REST + React + PostgreSQL + Docker Monorepo",
    tracks: ["cloud-linux", "flutter"],
    roleTags: ["Cloud Engineer", "Full-Stack"],
    summary:
      "Full-stack examination scheduling monorepo separating Django REST Framework APIs from a React client, featuring automated exam conflict detection, faculty duty balancing, role-based portals, and PDF Hall Ticket generation.",
    impactMetric: "Zero-Conflict Scheduling + Automated PDF Hall Tickets",
    stack: ["Django REST", "React", "PostgreSQL", "Docker Compose", "ReportLab / WeasyPrint"],
    architectureLabel: "Monorepo Topology (from ODSIS/README)",
    architectureSnippet: `ODSIS/
├── backend/
│   ├── odsis_project/        # Django Root Settings & URLs
│   ├── exam_mgmt/            # Users, Courses, Rooms, DateSheet, FacultyInvigilation
│   │   ├── views.py          # DateSheetGeneration_API & InvigilationAssignment_API
│   │   └── serializers.py    # JSON API transformation
│   └── pdf_generator/        # Hall Tickets & Attendance Sheets (FR-403, FR-404)
├── frontend/
│   └── src/pages/            # AdminDashboard, StudentPortal, FacultyPortal
└── config/
    └── docker-compose.yml    # Orchestrated frontend, backend & PostgreSQL`,
    highlights: [
      "Automated student & room clash detection inside DateSheetGeneration_API.",
      "Fair faculty invigilation duty balancing via InvigilationAssignment_API.",
      "Containerized 3-tier deployment (React, DRF, PostgreSQL) via Docker Compose.",
    ],
    docUrl: "https://drive.google.com/drive/folders/1J1c2DXUB1VWftXfaTB-8-EIUwNbhpxPG",
  },
  {
    id: "forestquery",
    title: "ForestQuery — Global Deforestation Analytics (1990–2016)",
    subtitle: "PostgreSQL CTE & Window-Function Pipeline",
    tracks: ["ai-data"],
    roleTags: ["AI & Data Engineer"],
    summary:
      "Comprehensive PostgreSQL analytical pipeline evaluating 26 years of World Bank forest_area, land_area, and regions datasets across 7 global regions — surfacing 1,324,284.90 sq km net global loss (3.21%) and quartile preservation rankings.",
    impactMetric: "26-Year World Bank Dataset • 7 Regions • 205+ Nations",
    stack: ["PostgreSQL", "SQL Views & CTEs", "Window Functions", "Data Storytelling"],
    architectureLabel: "Production SQL View & CTE (ForestQuery)",
    architectureSnippet: `CREATE OR REPLACE VIEW forestation AS
SELECT
    f.country_code, f.country_name, f.year,
    f.forest_area_sqkm, l.land_area_sqmi, r.region, r.income_group,
    (l.land_area_sqmi * 2.59) AS land_area_sqkm,
    (f.forest_area_sqkm / (l.land_area_sqmi * 2.59)) * 100.0 AS percent_forest_area
FROM forest_area f
JOIN land_area l ON f.country_code = l.country_code AND f.year = l.year
JOIN regions r ON f.country_code = r.country_code;`,
    highlights: [
      "Identified Brazil (-541,510 sq km) & Indonesia (-282,200 sq km) as top absolute loss hotspots.",
      "Flagged Togo (-75.45%) & Nigeria (-61.86%) as highest proportional canopy collapse.",
      "Segmented 205 nations into 4 forestation quartiles to guide conservation strategy.",
    ],
    docUrl: "https://drive.google.com/drive/folders/1qrHjC2jdrvUTBktHsqVl-CHDyiYS0U2-",
  },
];

export interface StackPillar {
  id: string;
  role: string;
  accent: string;
  skills: string[];
  proof: string;
}

export const STACK_PILLARS: StackPillar[] = [
  {
    id: "pillar-flutter",
    role: "Flutter & App Dev",
    accent: "cyan",
    skills: [
      "Dart",
      "Flutter",
      "React",
      "JavaScript / TypeScript",
      "REST APIs",
      "UI/UX Prototyping",
    ],
    proof: "RigCraft 3D PC Builder • Srishti 2.4 Web (+30% engagement)",
  },
  {
    id: "pillar-linux",
    role: "Linux & Datacenter Ops",
    accent: "emerald",
    skills: [
      "RHEL Administration",
      "Windows Server & Active Directory",
      "PowerShell 7 Automation",
      "Bash / CLI",
      "Docker",
      "Networking & Server Monitoring",
    ],
    proof: "Containerized ODSIS Stack • CopperTag MDMS (Django + PostgreSQL + Redis)",
  },
  {
    id: "pillar-cloud",
    role: "Cloud Engineering",
    accent: "sky",
    skills: [
      "AWS",
      "Microsoft Azure (AZ-900 & Admin)",
      "Google Cloud Platform (ACE & ML Prep)",
      "Infrastructure-as-Code (JSON ARM Templates)",
      "GitHub Actions",
    ],
    proof: "ODSIS Monorepo & Docker • Multi-Cloud Lab Architecture",
  },
  {
    id: "pillar-ai",
    role: "AI & Data Engineering",
    accent: "violet",
    skills: [
      "Python",
      "Machine Learning",
      "Generative AI & LLMs",
      "Vector Databases (Redis + AI)",
      "Apache Spark / Hadoop",
      "Power BI",
      "SQL / PostgreSQL",
    ],
    proof: "NexusScale Compliance Engine • ForestQuery 1990–2016 Analytics",
  },
];

export interface GitHubRepoCard {
  name: string;
  title: string;
  language: string;
  url: string;
  updatedAt: string;
  summary: string;
  stack: string[];
}

export const LATEST_GITHUB_REPOS: GitHubRepoCard[] = [
  {
    name: "coppertag-mdms",
    title: "CopperTag (MDMS)",
    language: "Python",
    url: "https://github.com/abindevassyt/coppertag-mdms",
    updatedAt: "Dec 2026",
    summary:
      "Strictly Zero-JavaScript, server-rendered Merchant Deal Management System enforcing Content-Security-Policy script-src 'none' and atomic select_for_update() voucher claiming.",
    stack: ["Django 5", "PostgreSQL 16", "Redis 7", "Pure CSS3"],
  },
  {
    name: "artist-io",
    title: "Artist.io — Art Gallery & Marketplace",
    language: "TypeScript",
    url: "https://github.com/abindevassyt/artist-io",
    updatedAt: "Dec 2026",
    summary:
      "Dual-sided art marketplace monorepo connecting independent artists and collectors with automated commission splits and faceted search.",
    stack: ["Next.js", "NestJS", "PostgreSQL 16", "Meilisearch", "Docker"],
  },
  {
    name: "obsidian-tactical-ai",
    title: "Obsidian Tactical AI",
    language: "Python",
    url: "https://github.com/abindevassyt/obsidian-tactical-ai",
    updatedAt: "Dec 2026",
    summary:
      "Full-stack AI system organized with dedicated backend, frontend, infra, and Docker Compose orchestration.",
    stack: ["Python", "Docker Compose", "Full-Stack", "Infra"],
  },
  {
    name: "Essay-Feedback-Tool",
    title: "Essay Feedback Tool",
    language: "Python",
    url: "https://github.com/abindevassyt/Essay-Feedback-Tool",
    updatedAt: "Dec 2026",
    summary:
      "Python-based automated essay evaluation and AI feedback utility (feedback_tool.py & ai-demo.py).",
    stack: ["Python", "AI Evaluation", "CLI / Scripting"],
  },
  {
    name: "Stadia",
    title: "Stadia OS v2.5 — Venue Command",
    language: "TypeScript",
    url: "https://github.com/abindevassyt/Stadia",
    updatedAt: "Dec 2026",
    summary:
      "Enterprise high-density stadium & venue management software with zero-trust role-based portals for attendees, ground staff, and executives.",
    stack: ["React", "Vite", "Tailwind CSS", "Express", "Firebase"],
  },
  {
    name: "nexusscale-compliance-core",
    title: "NexusScale Compliance Engine",
    language: "Python",
    url: "https://github.com/abindevassyt/nexusscale-compliance-core",
    updatedAt: "Dec 2026",
    summary:
      "Production-grade multi-agent financial compliance engine built on FastAPI, Pydantic v2, and SQLAlchemy 2.0.",
    stack: ["Python 3.11+", "FastAPI", "Pydantic v2", "SQLAlchemy 2.0"],
  },
];
