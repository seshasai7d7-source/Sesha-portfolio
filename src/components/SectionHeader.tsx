import { motion, useReducedMotion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="max-w-2xl"
    >
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-cyan-400/70" />
        <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-cyan-400">
          {eyebrow}
        </p>
      </div>

      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
          {description}
        </p>
      )}
    </motion.div>
  );
}
