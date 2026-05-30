import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { HiCheck } from "react-icons/hi";
import { projects } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import Button from "../ui/Button";

function ProjectVisual({ project }) {
  const initials = project.title
    .split(/[\s—-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`relative flex h-48 items-center justify-center overflow-hidden rounded-t-2xl bg-gradient-to-br ${project.gradient}`}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 30% 50%, ${project.accent}40, transparent 50%)`,
        }}
      />
      <span
        className="relative text-5xl font-black tracking-tighter opacity-90"
        style={{ color: project.accent }}
      >
        {initials}
      </span>
      <span className="absolute top-4 right-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 font-mono text-xs text-slate-300 backdrop-blur-sm">
        {project.year}
      </span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          label="Projects"
          title="Featured Work"
          subtitle="End-to-end applications spanning 3D web platforms, RAG systems, computer vision, and machine learning"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard hover className="overflow-hidden" style={{ transformStyle: "preserve-3d" }}>
                <ProjectVisual project={project} />
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-slate-400"
                      >
                        <HiCheck className="mt-0.5 shrink-0 text-blue-400" size={16} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-800/60 px-2.5 py-1 font-mono text-xs text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                      className="!px-4 !py-2 text-xs"
                    >
                      <FaGithub size={16} />
                      GitHub
                    </Button>
                    <Button
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      className="!px-4 !py-2 text-xs"
                    >
                      <FaExternalLinkAlt size={14} />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
