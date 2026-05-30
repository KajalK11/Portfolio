import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  hover = true,
  ...props
}) {
  const Component = hover ? motion.div : "div";
  const motionProps = hover
    ? {
        whileHover: { y: -4, scale: 1.01 },
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }
    : {};

  return (
    <Component
      className={`glass-card rounded-2xl ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
}
