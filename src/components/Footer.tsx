import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { PROFILE } from "../data/portfolio";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#020E1A]/85">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-400 sm:flex-row sm:px-8 lg:px-10">
        <p className="text-center sm:text-left">
          <span className="font-medium text-slate-200">{PROFILE.name}</span>
          <span className="mx-2 text-slate-600">·</span>
          <span>© {CURRENT_YEAR}</span>
        </p>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 transition-colors hover:text-cyan-400"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 transition-colors hover:text-cyan-400"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={PROFILE.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="text-slate-400 transition-colors hover:text-cyan-400"
          >
            <Mail size={18} />
          </a>

          <span className="h-4 w-px bg-slate-800" aria-hidden="true" />

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
          >
            Top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
