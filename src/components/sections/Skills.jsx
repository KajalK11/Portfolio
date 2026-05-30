import { motion } from "framer-motion";
import {
  HiCode,
  HiDatabase,
  HiCog,
  HiChartBar,
  HiDesktopComputer,
  HiServer,
} from "react-icons/hi";
import { skillCategories } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";

const iconMap = {
  code: HiCode,
  layout: HiDesktopComputer,
  server: HiServer,
  brain: HiChartBar,
  database: HiDatabase,
  tools: HiCog,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          label="Skills"
          title="Technical Expertise"
          subtitle="Technologies and tools I use to build scalable applications and intelligent systems"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon] || HiCode;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <GlassCard className="group h-full p-6 transition-all duration-300 hover:border-blue-500/20 hover:shadow-lg hover:shadow-blue-500/5">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/25 to-purple-600/25 text-blue-400 transition-transform group-hover:scale-110">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-700/50 bg-slate-800/40 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors group-hover:border-blue-500/20 group-hover:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
