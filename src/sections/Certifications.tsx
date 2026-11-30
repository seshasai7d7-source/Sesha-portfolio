import { motion, useReducedMotion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { CERTIFICATIONS } from "../data/portfolio";

export default function Certifications() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="relative z-10 border-t border-slate-800/60 bg-[#071C2C]/25 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="06 / Certifications"
          title="Credentials."
        />

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, index) => {
            const Icon = index === 0 ? ShieldCheck : Award;

            return (
              <motion.div
                key={cert.title}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex items-start gap-4 border-l-2 border-slate-800 pl-5 transition-colors duration-200 hover:border-cyan-400"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 transition-colors duration-200 group-hover:border-cyan-400/50">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-100 transition-colors duration-200 group-hover:text-cyan-200 sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-400">{cert.issuer}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
