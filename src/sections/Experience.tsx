import { motion, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { EXPERIENCE } from "../data/portfolio";

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-slate-800/60 bg-[#071C2C]/25 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="04 / Experience"
          title="Professional experience."
          description="Backend engineering, API testing, code quality, and applied AI prototyping."
        />

        <div className="relative mt-12">
          {/* Timeline vertical line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-2 w-px bg-gradient-to-b from-cyan-400/70 via-teal-400/30 to-transparent sm:left-5"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="relative pl-12 sm:pl-16"
          >
            {/* Timeline node */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/40 bg-[#031525] text-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.2)] sm:h-10 sm:w-10"
            >
              <BriefcaseBusiness size={17} />
            </div>

            {/* Header Row */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-2xl font-bold text-slate-50 sm:text-3xl">
                  {EXPERIENCE.company}
                </h3>
                <p className="mt-1 text-base font-medium text-cyan-300">
                  {EXPERIENCE.role}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-400">
                  <MapPin size={14} className="text-slate-500" />
                  {EXPERIENCE.location}
                </p>
              </div>

              <span className="inline-flex w-fit items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 font-mono text-xs font-medium text-cyan-300">
                {EXPERIENCE.duration}
              </span>
            </div>

            {/* Supported Metrics Strip */}
            <div className="grid grid-cols-2 gap-6 border-b border-slate-800/80 py-6 sm:grid-cols-4">
              {EXPERIENCE.metrics.map((metric) => (
                <div key={metric.label} className="border-l border-slate-800/90 pl-4 first:border-l-0 first:pl-0">
                  <p className="font-display text-2xl font-bold text-slate-50 sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Responsibilities */}
            <ul className="mt-6 space-y-3">
              {EXPERIENCE.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-300 sm:text-[0.9375rem]"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tech stack used */}
            <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-800/80 pt-5">
              {EXPERIENCE.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-800 bg-[#031525]/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
