import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TypingEffect({ roles, typingSpeed = 80, pauseDuration = 2000 }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, typingSpeed / 2);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, roles, typingSpeed, pauseDuration]);

  return (
    <span className="inline-flex min-h-[1.5em] items-center font-mono text-lg text-blue-400 sm:text-xl">
      <AnimatePresence mode="wait">
        <motion.span key={displayText}>{displayText}</motion.span>
      </AnimatePresence>
      <motion.span
        className="ml-0.5 inline-block h-5 w-0.5 bg-blue-400"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity }}
      />
    </span>
  );
}
