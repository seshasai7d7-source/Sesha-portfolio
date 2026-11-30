import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../components/Icons";
import SectionHeader from "../components/SectionHeader";
import { PROFILE } from "../data/portfolio";

const socialLinks = [
  {
    name: "LinkedIn",
    handle: "linkedin.com/in/sesha-sai-kolla",
    href: PROFILE.linkedin,
    icon: LinkedInIcon,
  },
  {
    name: "GitHub",
    handle: "github.com/seshasai7d7-source",
    href: PROFILE.github,
    icon: GitHubIcon,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-slate-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="07 / Contact"
          title="Let's connect."
          description="I'm open to software engineering, backend, and AI developer opportunities. If you'd like to discuss a role or collaborate on a project, feel free to reach out."
        />

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-12 grid gap-10 border-t border-slate-800/80 pt-10 lg:grid-cols-12 lg:items-center"
        >
          {/* Left: Email Actions */}
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-bold text-slate-50 sm:text-3xl">
              Ready to contribute &amp; build.
            </h3>

            <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400 sm:text-base">
              Send a message directly via Gmail or copy my email address below.
              I typically respond promptly to recruiters and fellow developers.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#031525] shadow-[0_0_24px_rgba(34,211,238,0.2)] transition-all duration-200 hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Mail size={16} />
                Email Me
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#071C2C]/70 px-5 py-3 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                {copied ? (
                  <>
                    <Check size={16} className="text-teal-400" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy size={16} />
                    Copy Email
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 inline-flex items-center gap-2.5 break-all font-mono text-xs text-slate-400 sm:text-sm">
              <Mail size={15} className="shrink-0 text-cyan-400" />
              <span>{PROFILE.email}</span>
            </div>
          </div>

          {/* Right: Social Profiles */}
          <div className="divide-y divide-slate-800/80 border-y border-slate-800/80 lg:col-span-5">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 hover:bg-[#071C2C]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:px-3"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#071C2C] text-slate-300 transition-colors duration-200 group-hover:border-cyan-400/40 group-hover:text-cyan-300">
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-100">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {item.handle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-slate-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-400"
                  />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
