import { motion } from "framer-motion";
import {
  FaAward,
  FaCertificate,
  FaUsers,
  FaCode,
} from "react-icons/fa";
import { achievements } from "../../data/portfolioData";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";

const typeConfig = {
  award: { icon: FaAward, color: "text-amber-400", bg: "from-amber-500/20" },
  certification: {
    icon: FaCertificate,
    color: "text-blue-400",
    bg: "from-blue-500/20",
  },
  participation: {
    icon: FaCode,
    color: "text-purple-400",
    bg: "from-purple-500/20",
  },
  volunteer: {
    icon: FaUsers,
    color: "text-emerald-400",
    bg: "from-emerald-500/20",
  },
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          label="Achievements"
          title="Certifications & Honors"
          subtitle="Hackathon awards, bootcamps, certifications, and community contributions"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => {
            const config = typeConfig[item.type] || typeConfig.certification;
            const Icon = config.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <GlassCard className="group h-full p-6">
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${config.bg} to-transparent ${config.color}`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-semibold text-white group-hover:text-blue-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.issuer}
                  </p>
                  {item.year && (
                    <p className="mt-3 font-mono text-xs text-slate-600">
                      {item.year}
                    </p>
                  )}
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
