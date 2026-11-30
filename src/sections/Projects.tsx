import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { GitHubIcon } from "../components/Icons";
import SectionHeader from "../components/SectionHeader";
import { PROJECTS } from "../data/portfolio";

const MEDIFLOW_ROLES = [
  {
    role: "Customer",
    scope: "Prescription upload & order tracking",
  },
  {
    role: "Pharmacist",
    scope: "Prescription review & fulfilment",
  },
  {
    role: "Admin",
    scope: "Catalogue, inventory & user management",
  },
];

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const featuredProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const otherProjects = PROJECTS.filter((p) => p.id !== featuredProject.id);

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-slate-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="03 / Projects"
          title="Selected work."
          description="Applications and machine learning projects focused on backend engineering, workflow automation, and practical AI."
        />

        {/* Featured Project Showcase */}
        <motion.article
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="relative mt-12 overflow-hidden rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-[#071C2C]/90 via-[#051828] to-[#031525] p-6 shadow-[0_20px_60px_rgba(2,14,26,0.6)] sm:p-9"
        >
          {/* Subtle top-right glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left Info */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-widest text-cyan-400">
                  <Layers size={14} />
                  {featuredProject.number} · Featured
                </span>
                {featuredProject.status && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-0.5 font-mono text-[11px] font-medium text-teal-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                    {featuredProject.status}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                {featuredProject.title}
              </h3>

              <p className="mt-1.5 text-sm font-medium text-cyan-300/90">
                {featuredProject.subtitle}
              </p>

              <p className="mt-4 text-base leading-7 text-slate-300">
                {featuredProject.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {featuredProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-700/80 bg-[#031525]/80 px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href={featuredProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition-all duration-200 hover:border-cyan-400 hover:bg-cyan-400/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <GitHubIcon size={16} />
                  View on GitHub
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>

            {/* Right Workflow Architecture Panel */}
            <div className="space-y-5 rounded-xl border border-slate-800/90 bg-[#031525]/75 p-5 backdrop-blur-sm sm:p-6 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                  Role Workflows
                </p>
                <div className="mt-3 grid gap-2.5">
                  {MEDIFLOW_ROLES.map((item) => (
                    <div
                      key={item.role}
                      className="flex items-center justify-between gap-3 rounded-lg border border-slate-800/80 bg-[#071C2C]/60 px-3.5 py-2.5"
                    >
                      <span className="font-mono text-xs font-semibold text-cyan-300">
                        {item.role}
                      </span>
                      <span className="text-right text-xs text-slate-300">
                        {item.scope}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                  Core Capabilities
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {featuredProject.features.slice(0, 5).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 text-xs text-slate-300 sm:text-sm"
                    >
                      <CheckCircle2
                        size={14}
                        className="shrink-0 text-cyan-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Secondary Projects: Clean Editorial List */}
        <div className="mt-14 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {otherProjects.map((project, index) => {
            const accentBar =
              project.accent === "teal"
                ? "bg-teal-400"
                : project.accent === "blue"
                  ? "bg-sky-400"
                  : "bg-cyan-400";

            return (
              <motion.article
                key={project.id}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative py-8 transition-colors duration-200 hover:bg-[#071C2C]/25 sm:px-4 sm:py-9"
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
                  {/* Left: Number, Subtitle, Title, Link */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2 w-2 rounded-full ${accentBar}`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-slate-500">
                        {project.number}
                      </span>
                      <span className="text-slate-700">/</span>
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-400/90">
                        {project.subtitle}
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold text-slate-50 transition-colors duration-200 group-hover:text-cyan-200 sm:text-2xl">
                        {project.title}
                      </h3>
                      {project.highlightMetric && (
                        <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                          {project.highlightMetric}
                        </span>
                      )}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors duration-200 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      <GitHubIcon size={15} />
                      View on GitHub
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>

                  {/* Right: Description, Features, Tech */}
                  <div className="lg:col-span-7">
                    <p className="text-sm leading-7 text-slate-300 sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                      {project.features.map((feature) => (
                        <span
                          key={feature}
                          className="inline-flex items-center gap-2 text-xs text-slate-400 sm:text-sm"
                        >
                          <span className="h-1 w-1 shrink-0 rounded-full bg-cyan-400/80" />
                          {feature}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-800 bg-[#071C2C]/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
