import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { SKILL_CATEGORIES } from "../data/portfolio";

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative z-10 border-t border-slate-800/60 bg-[#071C2C]/25 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="02 / Skills"
          title="Technical toolkit."
          description="Languages, frameworks, databases, and engineering tools I use to build backend services and AI-powered applications."
        />

        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="group border-t border-slate-800/90 pt-5 transition-colors duration-200 hover:border-cyan-400/50"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-100">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-slate-500 transition-colors duration-200 group-hover:text-cyan-400">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-slate-800/90 bg-[#071C2C]/75 px-3 py-1.5 font-mono text-xs font-medium text-slate-300 transition-all duration-200 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
