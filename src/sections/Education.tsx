import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { EDUCATION } from "../data/portfolio";

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative z-10 border-t border-slate-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="05 / Education"
          title="Academic foundation."
        />

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-12 border-y border-slate-800/80 py-8 sm:py-10"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                <GraduationCap size={24} />
              </div>

              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-cyan-400">
                  {EDUCATION.duration}
                </span>

                <h3 className="mt-1.5 text-xl font-bold text-slate-50 sm:text-2xl">
                  {EDUCATION.degree}
                </h3>

                <p className="mt-2 text-base font-medium text-slate-300">
                  {EDUCATION.institution}
                </p>

                <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-slate-400">
                  <MapPin size={14} className="text-slate-500" />
                  {EDUCATION.location}
                </p>
              </div>
            </div>

            <div className="w-fit shrink-0 border-l-2 border-cyan-400/60 pl-4 sm:text-right sm:border-l-0 sm:border-r-2 sm:pl-0 sm:pr-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                CGPA
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-cyan-300 sm:text-3xl">
                {EDUCATION.cgpa}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-slate-800/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
              <BookOpen size={15} className="text-cyan-400" />
              Relevant Coursework
            </div>

            <div className="flex flex-wrap gap-2">
              {EDUCATION.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-md border border-slate-800 bg-[#071C2C]/60 px-3 py-1.5 text-xs font-medium text-slate-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
