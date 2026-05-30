import { motion } from "framer-motion";

export default function ProfileAvatar() {
  return (
    <div className="relative">
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 blur-2xl"
        animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="relative"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="glass-card glow-blue relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-2 border-blue-500/20 sm:h-80 sm:w-80">
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#1e1b4b]"
            aria-hidden
          />
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-gradient text-6xl font-extrabold tracking-tight sm:text-7xl">
              KK
            </span>
            <span className="mt-2 font-mono text-xs tracking-widest text-slate-500 uppercase">
              CSE · ITM Gwalior
            </span>
          </div>
          <div
            className="absolute inset-0 rounded-full opacity-30"
            style={{
              background:
                "conic-gradient(from 0deg, transparent, rgba(59,130,246,0.4), transparent, rgba(168,85,247,0.3), transparent)",
            }}
          />
        </div>
        <motion.div
          className="absolute -right-2 -bottom-2 rounded-xl border border-blue-500/30 bg-[#0a0e1a]/90 px-4 py-2 font-mono text-xs text-blue-400 backdrop-blur-sm"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8 }}
        >
          Open to Internships
        </motion.div>
      </motion.div>
    </div>
  );
}
