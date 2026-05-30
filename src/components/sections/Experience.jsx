import { motion } from "framer-motion";
import { experiences } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          label="Experience"
          title="Professional Journey"
          subtitle="Internships, leadership, and hands-on industry experience"
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            className="absolute top-0 left-6 h-full w-px bg-gradient-to-b from-blue-500/60 via-purple-500/40 to-transparent md:left-1/2 md:-translate-x-px"
            aria-hidden
          />

          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                className={`relative mb-12 flex flex-col md:mb-16 md:flex-row ${
                  isLeft ? "md:flex-row-reverse" : ""
                }`}
                initial={{ opacity: 0, x: isLeft ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="hidden w-1/2 md:block" />
                <div
                  className={`w-full pl-14 md:w-1/2 md:pl-0 ${
                    isLeft ? "md:pr-12 md:text-right" : "md:pl-12"
                  }`}
                >
                  <div className="glass-card rounded-2xl p-6 transition-all hover:border-blue-500/20">
                    <span className="inline-block rounded-full bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-400">
                      {exp.type}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-white">{exp.role}</h3>
                    <p className="mt-1 text-sm font-medium text-purple-400">
                      {exp.company}
                    </p>
                    <p className="mt-1 font-mono text-xs text-slate-500">
                      {exp.period}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {exp.description}
                    </p>
                    <div
                      className={`mt-4 flex flex-wrap gap-2 ${
                        isLeft ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-slate-700/50 px-2 py-1 text-xs text-slate-500"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className="absolute top-6 left-6 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-blue-500 bg-[#030508] md:left-1/2"
                  aria-hidden
                >
                  <div className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-400 to-purple-500" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
