"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer className="bg-[#060910] py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-slate-900/40 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
              Open to Opportunities: Flutter Developer • Linux Datacenter Manager • Cloud Engineer • AI Engineer
            </span>
            <h2 className="mt-4 text-2xl font-bold text-white">
              Ready to build resilient systems or direct visual stories?
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              {PROFILE.locations} • Direct hiring & collaboration inquiries welcome.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-cyan-400 cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied {PROFILE.email}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Email
                </>
              )}
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-500"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-500"
            >
              <Phone className="h-4 w-4" />
              {PROFILE.phone}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {PROFILE.name}. Built with Next.js, Tailwind CSS, Framer Motion & pure-text jsPDF.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-amber-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              @abindevassyt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
