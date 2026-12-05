export type TargetRoleId =
  | "flutter-developer"
  | "linux-datacenter-manager"
  | "cloud-engineer"
  | "ai-engineer";

export interface ResumeExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ResumeProjectItem {
  name: string;
  tech: string;
  bullets: string[];
}

export interface RoleResumeProfile {
  id: TargetRoleId;
  label: string;
  fileName: string;
  targetHeadline: string;
  summary: string;
  skillGroups: { group: string; items: string[] }[];
  experience: ResumeExperienceItem[];
  projects: ResumeProjectItem[];
  certifications: string[];
}

export const SHARED_RESUME_HEADER = {
  name: "ABIN DEVASSY THARAYIL",
  location: "Thrissur / Bengaluru, India",
  email: "abindevassyt@gmail.com",
  phone: "+91 8590557414",
  github: "github.com/abindevassyt",
  linkedin: "linkedin.com/in/abin-devassy-tharayil-ba7510385",
} as const;

export const SHARED_EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Indira Gandhi National Open University (IGNOU)",
    period: "2025 – Present",
    details: "Graduate studies in Distributed Systems, Cloud Computing, and Software Engineering.",
  },
  {
    degree: "B.Sc. Computer Science — First Class with Distinction",
    institution: "St. Thomas College (Autonomous), Thrissur",
    period: "2022 – 2025",
    details: "Core focus on Data Structures, Operating Systems, DBMS, and Full-Stack Development.",
  },
] as const;

export const ROLE_RESUMES: Record<TargetRoleId, RoleResumeProfile> = {
  "flutter-developer": {
    id: "flutter-developer",
    label: "Flutter Developer",
    fileName: "Abin_Devassy_Tharayil_Flutter_Developer_Resume.pdf",
    targetHeadline: "FLUTTER DEVELOPER | CROSS-PLATFORM MOBILE & UI/UX ENGINEER",
    summary:
      "B.Sc. Computer Science (First Class with Distinction) graduate and MCA candidate specializing in cross-platform Flutter & Dart application development, responsive React/TypeScript web interfaces, and REST API integration. Proven track record shipping 3D hardware configurators (RigCraft), full-stack examination portals (ODSIS), and high-engagement UI/UX systems (+30% user engagement).",
    skillGroups: [
      {
        group: "Mobile & Frontend",
        items: ["Dart", "Flutter", "React", "TypeScript", "JavaScript", "HTML5/CSS3", "Tailwind CSS"],
      },
      {
        group: "Architecture & APIs",
        items: ["RESTful APIs", "State Management", "Django REST Framework", "JSON", "PostgreSQL"],
      },
      {
        group: "UI/UX & 3D Tooling",
        items: ["UI/UX Prototyping", "Usability Testing", "Adobe Creative Suite", "Modo 3D", "Git/GitHub"],
      },
    ],
    experience: [
      {
        role: "Full Stack Developer Intern",
        organization: "SmartInternz",
        period: "Nov 2025 – Dec 2025",
        location: "Thrissur, India",
        bullets: [
          "Built and maintained responsive web applications using modern front-end and back-end technologies.",
          "Resolved UI/state defects and optimized REST API integration to elevate overall user experience.",
        ],
      },
      {
        role: "UI/UX Developer Intern",
        organization: "Coding Samurai",
        period: "Oct 2025 – Nov 2025",
        location: "Thrissur, India",
        bullets: [
          "Designed intuitive interactive prototypes and mobile-first interfaces to streamline stakeholder approvals.",
          "Conducted usability testing cycles and refined component ergonomics to improve user satisfaction.",
        ],
      },
      {
        role: "Santhome Innovators Program (SIP) Intern",
        organization: "St. Thomas College (Autonomous)",
        period: "Dec 2025 – Present",
        location: "Thrissur, India",
        bullets: [
          "Led college website and digital media modernization, driving measurable improvements in student engagement.",
          "Coordinated technical and alumni initiatives with cross-functional student teams.",
        ],
      },
      {
        role: "Technical Overseer & Coordinator",
        organization: "Srishti 2.4 & 2.5 (CS Department Fest)",
        period: "Nov 2023 – Mar 2025",
        location: "Thrissur, India",
        bullets: [
          "Redesigned and updated the Srishti 2.4 web platform, increasing student engagement metrics by 30%.",
        ],
      },
    ],
    projects: [
      {
        name: "RigCraft — 3D PC Builder (Flutter)",
        tech: "Flutter, Dart, 3D Visualization, REST APIs",
        bullets: [
          "Engineered a cross-platform Flutter configurator with interactive 3D hardware inspection and real-time socket/wattage compatibility checks.",
        ],
      },
      {
        name: "ODSIS — Online Date Sheet & Invigilation System",
        tech: "React, Django REST, PostgreSQL, Docker",
        bullets: [
          "Built role-based React portals (Admin, Faculty, Student) integrated with Django REST APIs and automated PDF Hall Ticket generation.",
        ],
      },
    ],
    certifications: [
      "Agile with Atlassian Jira — Coursera",
      "Problem Solving, Python Programming & Video Games — University of Alberta (Coursera)",
      "NCC 'B' Certificate ('A' Grade) — 23 (K) Bn, Ernakulam Group",
      "Career Essentials in Generative AI — Microsoft & LinkedIn Learning",
    ],
  },

  "linux-datacenter-manager": {
    id: "linux-datacenter-manager",
    label: "Linux Datacenter Manager",
    fileName: "Abin_Devassy_Tharayil_Linux_Datacenter_Manager_Resume.pdf",
    targetHeadline: "LINUX DATACENTER MANAGER | SYSTEMS ADMINISTRATION & INFRASTRUCTURE AUTOMATION",
    summary:
      "B.Sc. Computer Science (First Class with Distinction) graduate and MCA candidate focused on Linux (RHEL) systems administration, Windows Server & Active Directory operations, containerized infrastructure (Docker), and PowerShell 7 / Bash automation. Demonstrated ability to cut manual operational overhead by 50%+ through scripted pipelines and disciplined NCC leadership.",
    skillGroups: [
      {
        group: "Operating Systems & Identity",
        items: ["RHEL Administration", "Linux CLI", "Windows Server", "Active Directory", "User/Group Policy"],
      },
      {
        group: "Automation & Containers",
        items: ["PowerShell 7", "Bash Scripting", "Python Automation", "Docker", "Docker Compose", "n8n / Zapier"],
      },
      {
        group: "Networking & Monitoring",
        items: ["TCP/IP & DNS", "Server Monitoring", "PostgreSQL Administration", "GitHub Actions", "Jira"],
      },
    ],
    experience: [
      {
        role: "Santhome Innovators Program (SIP) Intern",
        organization: "St. Thomas College (Autonomous)",
        period: "Dec 2025 – Present",
        location: "Thrissur, India",
        bullets: [
          "Streamlined institutional digital workflows, web infrastructure updates, and cross-department operational coordination.",
        ],
      },
      {
        role: "Full Stack Developer Intern",
        organization: "SmartInternz",
        period: "Nov 2025 – Dec 2025",
        location: "Thrissur, India",
        bullets: [
          "Deployed and maintained backend/frontend services, debugging environment and API reliability issues.",
        ],
      },
      {
        role: "Technical Overseer & Coordinator",
        organization: "Srishti 2.4 & 2.5 (CS Department Fest)",
        period: "Nov 2023 – Mar 2025",
        location: "Thrissur, India",
        bullets: [
          "Directed technical operations, lab readiness, and digital infrastructure for multi-day departmental computing events.",
        ],
      },
      {
        role: "NCC Cadet (23 (K) Bn, Ernakulam Group)",
        organization: "National Cadet Corps",
        period: "Sep 2022 – Mar 2025",
        location: "Thrissur, India",
        bullets: [
          "Earned NCC 'B' Certificate with 'A' Grade; demonstrated operational discipline, team coordination, and reliability under pressure.",
        ],
      },
    ],
    projects: [
      {
        name: "CopperTag (MDMS) — Zero-JS Server-Rendered Platform",
        tech: "Django 5, PostgreSQL 16, Redis 7, Pure CSS3",
        bullets: [
          "Engineered a strictly zero-JavaScript server-rendered platform enforcing Content-Security-Policy script-src 'none' and atomic select_for_update() row locking.",
        ],
      },
      {
        name: "ODSIS — Containerized Multi-Service Monorepo",
        tech: "Docker Compose, PostgreSQL, Django REST, React",
        bullets: [
          "Orchestrated database, API, and frontend containers with environment templating and automated conflict-free scheduling.",
        ],
      },
    ],
    certifications: [
      "NCC 'B' Certificate ('A' Grade) — 23 (K) Bn, Ernakulam Group",
      "Microsoft Azure Fundamentals (AZ-900) & Admin Prep — Microsoft Learn",
      "Agile with Atlassian Jira — Coursera",
      "Young Innovators Programme (YIP 2022 & 2023) — Government of Kerala",
    ],
  },

  "cloud-engineer": {
    id: "cloud-engineer",
    label: "Cloud Engineer",
    fileName: "Abin_Devassy_Tharayil_Cloud_Engineer_Resume.pdf",
    targetHeadline: "CLOUD ENGINEER | AWS • MICROSOFT AZURE • GCP • DOCKER & IaC",
    summary:
      "B.Sc. Computer Science (First Class with Distinction) graduate and MCA candidate skilled in multi-cloud architectures across AWS, Microsoft Azure (AZ-900 & Admin), and Google Cloud Platform (Associate Cloud Engineer & ML Prep). Experienced in Infrastructure-as-Code (JSON ARM Templates), Docker containerization, CI/CD with GitHub Actions, and full-stack cloud-ready monorepos.",
    skillGroups: [
      {
        group: "Cloud Platforms",
        items: ["AWS", "Microsoft Azure (AZ-900 & Admin)", "Google Cloud Platform (ACE Prep)", "Cloud Networking"],
      },
      {
        group: "IaC, Containers & CI/CD",
        items: ["Docker", "Docker Compose", "JSON ARM Templates", "GitHub Actions", "GitHub Foundations"],
      },
      {
        group: "Backend & Data Tier",
        items: ["Django REST Framework", "PostgreSQL", "Python", "Linux (RHEL)", "PowerShell 7", "Bash"],
      },
    ],
    experience: [
      {
        role: "Full Stack Developer Intern",
        organization: "SmartInternz",
        period: "Nov 2025 – Dec 2025",
        location: "Thrissur, India",
        bullets: [
          "Built and maintained full-stack web applications with clean separation between API services and client layers.",
        ],
      },
      {
        role: "Santhome Innovators Program (SIP) Intern",
        organization: "St. Thomas College (Autonomous)",
        period: "Dec 2025 – Present",
        location: "Thrissur, India",
        bullets: [
          "Managed institutional web platform updates and automated media/operational workflows across campus teams.",
        ],
      },
      {
        role: "Technical Overseer & Coordinator",
        organization: "Srishti 2.4 & 2.5",
        period: "Nov 2023 – Mar 2025",
        location: "Thrissur, India",
        bullets: [
          "Oversaw technical infrastructure and web platform updates, boosting student engagement by 30%.",
        ],
      },
    ],
    projects: [
      {
        name: "ODSIS — Cloud-Ready Examination Monorepo",
        tech: "Docker Compose, Django REST, React, PostgreSQL",
        bullets: [
          "Architected a 3-tier containerized monorepo featuring automated exam conflict detection, faculty duty balancing, and PDF Hall Ticket generation.",
        ],
      },
      {
        name: "Obsidian Tactical AI — Containerized Full-Stack Infra",
        tech: "Python, Docker Compose, Backend / Frontend / Infra",
        bullets: [
          "Structured a full-stack AI platform with isolated backend, frontend, and infra services orchestrated via Docker Compose.",
        ],
      },
    ],
    certifications: [
      "Microsoft Azure Fundamentals (AZ-900) & Azure Administrator Prep — Microsoft Learn",
      "Google Cloud Associate Cloud Engineer (ACE) & ML Prep",
      "GitHub Foundations & Agile with Atlassian Jira — Coursera",
      "NCC 'B' Certificate ('A' Grade) — 23 (K) Bn, Ernakulam Group",
    ],
  },

  "ai-engineer": {
    id: "ai-engineer",
    label: "AI Engineer",
    fileName: "Abin_Devassy_Tharayil_AI_Engineer_Resume.pdf",
    targetHeadline: "AI ENGINEER | MACHINE LEARNING • GENERATIVE AI • VECTOR DATABASES & SQL ANALYTICS",
    summary:
      "B.Sc. Computer Science (First Class with Distinction) graduate and MCA candidate with hands-on internship experience across Generative AI, Machine Learning, and Data Science. Proficient in Python, LLM workflows, Vector Databases (Redis + AI), Apache Spark/Hadoop, Power BI, and advanced PostgreSQL analytics (ForestQuery 1990–2016).",
    skillGroups: [
      {
        group: "AI, ML & GenAI",
        items: ["Python", "Machine Learning", "Generative AI & LLMs", "Vector Databases (Redis + AI)", "Prompt Engineering"],
      },
      {
        group: "Data Engineering & BI",
        items: ["PostgreSQL (CTEs & Window Functions)", "Apache Spark", "Hadoop", "Power BI", "Data Preprocessing"],
      },
      {
        group: "App & Deployment Stack",
        items: ["Django REST", "Flutter / Dart", "Docker", "GCP ML Prep", "Git/GitHub"],
      },
    ],
    experience: [
      {
        role: "Generative AI Intern",
        organization: "SmartInternz",
        period: "Oct 2025 – Nov 2025",
        location: "Thrissur, India",
        bullets: [
          "Applied Python and ML tooling to analyze datasets, build predictive models, and uncover trends via refined preprocessing pipelines.",
        ],
      },
      {
        role: "Machine Learning Intern",
        organization: "SmartInternz",
        period: "Nov 2025 – Dec 2025",
        location: "Thrissur, India",
        bullets: [
          "Preprocessed structured datasets to train, test, and optimize machine learning models for real-world inference.",
        ],
      },
      {
        role: "Data Science Intern",
        organization: "Coding Samurai",
        period: "Nov 2025 – Dec 2025",
        location: "Thrissur, India",
        bullets: [
          "Cleaned and analyzed large datasets to extract actionable insights and support predictive analytics models.",
        ],
      },
      {
        role: "Data Analyst Intern",
        organization: "SmartInternz",
        period: "Sep 2025 – Oct 2025",
        location: "Thrissur, India",
        bullets: [
          "Built Power BI dashboards and streamlined data reporting pipelines to improve executive decision-making.",
        ],
      },
    ],
    projects: [
      {
        name: "NexusScale Compliance Engine",
        tech: "Python 3.11+, FastAPI, Pydantic v2, SQLAlchemy 2.0",
        bullets: [
          "Built a production-grade multi-agent financial compliance engine with strict schema validation and modular API architecture.",
        ],
      },
      {
        name: "ForestQuery — Global Deforestation Analytics (1990–2016)",
        tech: "PostgreSQL, SQL Views, CTEs, Window Functions",
        bullets: [
          "Analyzed 26 years of World Bank datasets across 7 global regions, surfacing 1,324,284.90 sq km net global loss (3.21%) and quartile canopy rankings.",
        ],
      },
    ],
    certifications: [
      "AI For Everyone — DeepLearning.AI (Coursera)",
      "Career Essentials in Generative AI — Microsoft & LinkedIn Learning",
      "Introduction to Data Science — SkillUP (Simplilearn)",
      "Problem Solving, Python Programming & Video Games — University of Alberta (Coursera)",
    ],
  },
};
