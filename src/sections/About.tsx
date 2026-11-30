import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";

const focusAreas = [
  {
    title: "Backend & API Development",
    detail:
      "Designing structured REST APIs with FastAPI, Flask, Pydantic validation, and clean service boundaries.",
  },
  {
    title: "AI & Generative AI",
    detail:
      "Building retrieval-augmented generation (RAG) workflows, embeddings pipelines, and LLM-assisted applications.",
  },
  {
    title: "Database Engineering",
    detail:
      "Modeling relational schemas in PostgreSQL and MySQL alongside vector search with pgvector and ChromaDB.",
  },
  {
    title: "Software Engineering & Problem Solving",
    detail:
      "Writing tested, maintainable code with Pytest, SonarQube quality checks, and thoughtful debugging.",
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 border-t border-slate-800/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="01 / About"
          title="Building practical systems with clean backend engineering and applied AI."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-5 text-base leading-7 text-slate-400 sm:text-[1.0625rem] sm:leading-8 lg:col-span-7"
          >
            <p className="text-lg leading-8 text-slate-200 sm:text-xl sm:leading-8">
              I&apos;m <span className="font-semibold text-white">Kolla Sesha Sai</span>,
              an AI and software developer based in Bengaluru. My work sits at the
              intersection of backend engineering and applied machine learning —
              turning ideas into dependable APIs, data pipelines, and intelligent
              applications.
            </p>

            <p>
              During my experience at{" "}
              <span className="font-medium text-slate-200">Indegene</span>, I worked on
              an enterprise AI-enabled application, developing FastAPI services,
              integrating PostgreSQL with SQLAlchemy, building document ingestion
              workflows, and prototyping RAG systems with ChromaDB and pgvector.
            </p>

            <p>
              I care deeply about software fundamentals: clear API contracts,
              automated testing, database design, and solving real-world problems
              without unnecessary complexity.
            </p>
          </motion.div>

          {/* Editorial Focus List */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="divide-y divide-slate-800/70 lg:col-span-5"
          >
            {focusAreas.map((area, index) => (
              <div
                key={area.title}
                className={`group relative border-l-2 border-slate-800 pl-5 transition-colors duration-200 hover:border-cyan-400 ${
                  index === 0 ? "pb-5" : index === focusAreas.length - 1 ? "pt-5" : "py-5"
                }`}
              >
                <h3 className="text-base font-semibold text-slate-100 transition-colors duration-200 group-hover:text-cyan-300">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-400">
                  {area.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
