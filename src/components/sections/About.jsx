import { motion } from "framer-motion";
import { HiAcademicCap, HiFlag, HiUser } from "react-icons/hi";
import { aboutContent } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";

const cards = [
  {
    icon: HiUser,
    title: "About Me",
    content: aboutContent.introduction,
  },
  {
    icon: HiAcademicCap,
    title: "Education",
    content: `${aboutContent.education.degree} at ${aboutContent.education.institution} (${aboutContent.education.period})`,
  },
  {
    icon: HiFlag,
    title: "Career Goals",
    content: aboutContent.careerGoals,
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          label="About"
          title="Who I Am"
          subtitle="Passionate about software engineering, full-stack development, and applied AI"
        />

        <motion.div
          className="glass-card glow-blue mb-10 rounded-2xl p-6 sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="mb-3 text-sm font-semibold tracking-wider text-blue-400 uppercase">
            Professional Summary
          </h3>
          <p className="text-base leading-relaxed text-slate-300">
            {aboutContent.summary}
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 text-blue-400">
                  <card.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {card.content}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
