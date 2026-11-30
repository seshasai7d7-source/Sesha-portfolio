import { technologies } from "../data/technologies";

function TechStack() {
  return (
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
  );
}

export default TechStack;