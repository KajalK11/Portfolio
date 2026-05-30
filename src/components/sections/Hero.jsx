import { motion } from "framer-motion";
import { HiMail } from "react-icons/hi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { personalInfo } from "../../data/portfolioData";
import Button from "../ui/Button";
import TypingEffect from "../ui/TypingEffect";
import ProfileAvatar from "../ui/ProfileAvatar";
import ResumeDownloadButton from "../ui/ResumeDownloadButton";
import ExternalLink from "../ui/ExternalLink";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-20 pb-16"
    >
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="order-2 text-center lg:order-1 lg:text-left"
          >
            <motion.p
              variants={item}
              className="font-mono text-sm tracking-wider text-blue-400 uppercase"
            >
              Welcome to my portfolio
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient">{personalInfo.firstName}</span>
              <br />
              {personalInfo.lastName}
            </motion.h1>

            <motion.div variants={item} className="mt-6">
              <TypingEffect roles={personalInfo.roles} />
            </motion.div>

            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 lg:mx-0"
            >
              Computer Science Engineering student building scalable web
              applications, REST APIs, and machine learning systems with React,
              FastAPI, TensorFlow, and SQL.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <ResumeDownloadButton variant="primary" />
              <Button href="#contact" variant="secondary">
                <HiMail size={18} />
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 flex items-center justify-center gap-4 lg:justify-start"
            >
              <ExternalLink
                href={personalInfo.github}
                className="glass-card rounded-xl p-3 text-slate-400 transition-colors hover:text-blue-400"
                ariaLabel="GitHub profile — KajalK11"
              >
                <FaGithub size={20} />
              </ExternalLink>
              <ExternalLink
                href={personalInfo.linkedin}
                className="glass-card rounded-xl p-3 text-slate-400 transition-colors hover:text-blue-400"
                ariaLabel="LinkedIn profile — Kajal Katiyar"
              >
                <FaLinkedinIn size={20} />
              </ExternalLink>
              <ExternalLink
                href={`mailto:${personalInfo.email}`}
                openExternalInNewTab={false}
                className="glass-card rounded-xl p-3 text-slate-400 transition-colors hover:text-blue-400"
                ariaLabel={`Email ${personalInfo.email}`}
              >
                <HiMail size={20} />
              </ExternalLink>
            </motion.div>
          </motion.div>

          <motion.div
            className="order-1 flex justify-center lg:order-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <ProfileAvatar />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
