import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import profileImage from "../assets/Profile.png";
import { PROFILE } from "../data/portfolio";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-1rem)] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Soft ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-[380px] w-[380px] rounded-full bg-teal-400/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Intro & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-6 bg-cyan-400/80" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.26em] text-cyan-400">
                Hello, I&apos;m
              </p>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-cyan-300 via-teal-300 to-sky-400 bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
              {PROFILE.role}
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300/90 sm:text-lg sm:leading-8">
              {PROFILE.heroSummary}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#031525] shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-all duration-200 hover:bg-cyan-300 hover:shadow-[0_0_32px_rgba(34,211,238,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Contact Me
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#071C2C]/70 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all duration-200 hover:border-cyan-400/50 hover:bg-[#071C2C] hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                View Projects
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            {/* Social links & Location */}
            <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-6">
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#071C2C]/80 text-slate-300 transition-colors duration-200 hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <LinkedInIcon size={18} />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#071C2C]/80 text-slate-300 transition-colors duration-200 hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <GitHubIcon size={18} />
                </a>

                <a
                  href={PROFILE.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#071C2C]/80 text-slate-300 transition-colors duration-200 hover:border-cyan-400/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Mail size={18} />
                </a>
              </div>

              <span className="hidden h-5 w-px bg-slate-800 sm:inline-block" />

              <div className="inline-flex items-center gap-2 text-sm text-slate-400">
                <MapPin size={15} className="text-cyan-400" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right column: Portrait */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.95 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="relative mx-auto flex items-center justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex items-center justify-center">
              {/* Soft radial glow */}
              <div
                aria-hidden="true"
                className="absolute h-72 w-72 rounded-full bg-gradient-to-tr from-cyan-400/20 via-teal-400/15 to-sky-500/20 blur-3xl sm:h-88 sm:w-88"
              />

              {/* Subtle outer accent ring */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.025, 1], opacity: [0.45, 0.7, 0.45] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-3 rounded-full border border-cyan-400/25"
              />

              {/* Portrait frame */}
              <div className="relative h-64 w-64 overflow-hidden rounded-full border-2 border-cyan-400/50 bg-[#071C2C] p-1.5 shadow-[0_0_50px_rgba(34,211,238,0.14)] sm:h-80 sm:w-80 lg:h-[340px] lg:w-[340px]">
                <div className="h-full w-full overflow-hidden rounded-full bg-[#031525]">
                  <img
                    src={profileImage}
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
