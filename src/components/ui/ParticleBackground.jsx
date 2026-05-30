import { useMemo } from "react";
import { motion } from "framer-motion";

function Particle({ style, delay, duration }) {
  return (
    <motion.span
      className="absolute h-1 w-1 rounded-full bg-blue-400/40"
      style={style}
      animate={{
        y: [0, -30, 0],
        opacity: [0.2, 0.8, 0.2],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default function ParticleBackground({ count = 40 }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: Math.random() * 5,
        duration: 4 + Math.random() * 6,
        size: Math.random() > 0.7 ? "h-1.5 w-1.5" : "h-1 w-1",
        opacity: 0.2 + Math.random() * 0.5,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {particles.map((p) => (
        <Particle
          key={p.id}
          style={{
            left: p.left,
            top: p.top,
            opacity: p.opacity,
          }}
          delay={p.delay}
          duration={p.duration}
        />
      ))}
    </div>
  );
}
