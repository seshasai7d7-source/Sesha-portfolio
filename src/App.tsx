
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
  BrainCircuit,
  Server,
  Sparkles,
} from "lucide-react";

const technologies = ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"];

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090b] text-white">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-[10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[130px]" />
        <div className="absolute bottom-[-10%] right-[-5%] h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 md:px-12">
        <a href="#" className="text-xl font-bold tracking-tight">
          <span className="text-violet-400">&lt;</span>
          Sai
          <span className="text-violet-400">/&gt;</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <a href="#about" className="transition hover:text-white">About</a>
          <a href="#projects" className="transition hover:text-white">Projects</a>
          <a href="#skills" className="transition hover:text-white">Skills</a>
          <a href="#contact" className="transition hover:text-white">Contact</a>
        </div>

        <a
          href="#contact"
          className="rounded-full border border-white/10 px-5 py-2 text-sm transition hover:border-violet-400 hover:bg-violet-400/10"
        >
          Let's connect <ArrowUpRight size={15} className="ml-1 inline" />
        </a>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid min-h-[85vh] max-w-7xl items-center gap-16 px-6 pb-24 pt-12 md:grid-cols-2 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/5 px-4 py-2 text-sm text-violet-300">
            <Sparkles size={15} />
            <span>Computer Science · Artificial Intelligence</span>
          </div>

          <p className="mb-4 text-lg text-zinc-400">Hello, I'm</p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Kolla
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-blue-400 bg-clip-text text-transparent">
              Sesha Sai.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-medium text-zinc-300 md:text-2xl">
            AI & Software Developer
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-zinc-400">
            I build practical software applications, backend systems and
            AI-powered solutions. I enjoy turning ideas into functional
            products through code, experimentation and continuous learning.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:bg-violet-200"
            >
              Explore my work
              <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-3 text-white transition hover:border-violet-400/50 hover:bg-white/5"
            >
              <Mail size={18} />
              Contact me
            </a>
          </div>

          <div className="mt-9 flex items-center gap-5">
            <a
              href="https://github.com/seshasai7d7-source"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-400 transition hover:text-white"
            >
              <span className="text-lg font-bold">GH</span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-400 transition hover:text-white"
            >
              <span className="text-lg font-bold">in</span>
            </a>

            <span className="h-5 w-px bg-white/10" />

            <span className="text-sm text-zinc-500">
              Building · Learning · Improving
            </span>
          </div>
        </motion.div>

        {/* Profile / visual card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-violet-600/20 to-blue-600/20 blur-2xl" />

          <div className="relative rounded-[2rem] border border-white/10 bg-[#111114]/90 p-6 shadow-2xl backdrop-blur-xl md:p-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-5">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
              </div>
              <span className="ml-auto text-xs text-zinc-500">
                developer.profile
              </span>
            </div>

            <div className="py-8">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/20 to-blue-500/20">
                <Code2 size={38} className="text-violet-300" />
              </div>

              <p className="font-mono text-sm text-violet-400">
                const developer = {"{"}
              </p>

              <div className="space-y-4 pl-5 pt-5 font-mono text-sm">
                <p>
                  <span className="text-zinc-500">name:</span>{" "}
                  <span className="text-green-300">"Sesha Sai"</span>
                </p>
                <p>
                  <span className="text-zinc-500">focus:</span>{" "}
                  <span className="text-green-300">"AI & Software"</span>
                </p>
                <p>
                  <span className="text-zinc-500">mindset:</span>{" "}
                  <span className="text-green-300">"Build & learn"</span>
                </p>
                <p>
                  <span className="text-zinc-500">status:</span>{" "}
                  <span className="text-green-300">"Open to opportunities"</span>
                </p>
              </div>

              <p className="mt-5 font-mono text-sm text-violet-400">{"}"}</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                <BrainCircuit className="mb-3 text-violet-300" size={22} />
                <p className="text-xs text-zinc-400">Artificial</p>
                <p className="text-sm font-medium">Intelligence</p>
              </div>

              <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                <Server className="mb-3 text-blue-300" size={22} />
                <p className="text-xs text-zinc-400">Backend</p>
                <p className="text-sm font-medium">Engineering</p>
              </div>

              <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                <Code2 className="mb-3 text-green-300" size={22} />
                <p className="text-xs text-zinc-400">Software</p>
                <p className="text-sm font-medium">Development</p>
              </div>
            </div>
          </div>

          {/* Floating technology badge */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-10 hidden rounded-2xl border border-white/10 bg-[#18181b] p-4 shadow-xl sm:block"
          >
            <span className="text-sm font-medium text-violet-300">
              Python <span className="text-white">●</span>
            </span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/10 bg-[#18181b] p-4 shadow-xl sm:block"
          >
            <span className="text-sm font-medium text-blue-300">
              FastAPI <span className="text-white">●</span>
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* Technology strip */}
      <section className="relative z-10 border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-5 px-6 py-8 md:gap-12 md:px-12">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="text-sm font-medium tracking-wide text-zinc-500 transition hover:text-white md:text-base"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Temporary section anchors */}
      <section id="about" className="relative z-10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400">
            01 / About
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            More than just code.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
            I am passionate about software engineering, artificial intelligence
            and building applications that solve real-world problems. This
            portfolio will showcase my projects, skills and professional journey.
          </p>
        </div>
      </section>

      <section id="projects" className="relative z-10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400">
            02 / Projects
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Things I've built.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
            From backend platforms to machine learning applications, my projects
            reflect my interest in solving practical problems with technology.
          </p>
        </div>
      </section>

      <section id="skills" className="relative z-10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400">
            03 / Skills
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            My toolkit.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
            Technologies I use to build, experiment, develop and improve
            applications.
          </p>
        </div>
      </section>

      <section id="contact" className="relative z-10 px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm uppercase tracking-[0.2em] text-violet-400">
            04 / Contact
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Let's connect.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-zinc-400">
            I'm interested in opportunities where I can contribute, learn and
            grow as a software developer.
          </p>
          <a
            href="https://github.com/seshasai7d7-source"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-violet-300 transition hover:text-white"
          >
            Visit my GitHub <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Kolla Sesha Sai</p>
          <p>Designed & built with React and TypeScript.</p>
          <a href="#" className="flex items-center gap-2 transition hover:text-white">
            Back to top <ArrowDown size={14} className="rotate-180" />
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
