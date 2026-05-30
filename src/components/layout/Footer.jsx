import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";
import { personalInfo } from "../../data/portfolioData";
import ExternalLink from "../ui/ExternalLink";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#030508]/90 py-10">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Computer Science Engineering · ITM University Gwalior
          </p>
        </div>

        <div className="flex items-center gap-4">
          <ExternalLink
            href={personalInfo.github}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-blue-400"
            ariaLabel="GitHub — KajalK11"
          >
            <FaGithub size={18} />
          </ExternalLink>
          <ExternalLink
            href={personalInfo.linkedin}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-blue-400"
            ariaLabel="LinkedIn — Kajal Katiyar"
          >
            <FaLinkedinIn size={18} />
          </ExternalLink>
          <ExternalLink
            href={`mailto:${personalInfo.email}`}
            openExternalInNewTab={false}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-blue-400"
            ariaLabel="Email Kajal Katiyar"
          >
            <FaEnvelope size={18} />
          </ExternalLink>
        </div>

        <p className="text-xs text-slate-600">
          © {year} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
