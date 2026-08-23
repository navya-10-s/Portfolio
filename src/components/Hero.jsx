import { FiArrowRight, FiDownload } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { personal } from "../data/portfolioData";
// import Terminal from "./Terminal";

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-24 px-6">
      <div className="max-w-content mx-auto grid md:grid-cols-[1fr_auto] gap-12 items-center">
        {/* Left side — unchanged content and order */}
        <div>
          <p className="font-mono text-sm text-accent mb-4">
            {/* <span className="text-slate-400 dark:text-slate-500">$</span> whoami */}
          </p>

          <h1 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl text-ink dark:text-white leading-tight">
            {personal.name}
          </h1>

          <p className="mt-3 font-mono text-sm sm:text-base text-slate-650 dark:text-slate-400">
            {personal.degree}
          </p>

          <p className="mt-1 font-display text-xl sm:text-2xl text-accent dark:text-accent-light font-medium">
            {personal.title}
          </p>

          <p className="mt-6 max-w-2xl text-slate-650 dark:text-slate-300 leading-relaxed">
            {personal.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-accent text-white px-5 py-3 rounded-md text-sm font-medium hover:bg-accent-light transition-colors"
            >
              View My Projects <FiArrowRight />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-slate-300 dark:border-slate-600 text-ink dark:text-white px-5 py-3 rounded-md text-sm font-medium hover:border-accent hover:text-accent transition-colors"
            >
              Contact Me
            </a>
            <a
              href={personal.resumeFile}
              download
              className="inline-flex items-center gap-2 text-slate-650 dark:text-slate-300 px-2 py-3 text-sm font-medium hover:text-accent transition-colors"
            >
              <FiDownload /> Download Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5 text-xl text-slate-650 dark:text-slate-300">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-accent transition-colors"
            >
              <FaLinkedin />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-accent transition-colors"
            >
              <FaGithub />
            </a>
            {/* {personal.githubIsMalformed && (
              <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                ⚠ GitHub URL looks malformed — check portfolioData.js
              </span>
            )} */}
          </div>

          <div className="mt-8 max-w-xl border-l-2 border-accent pl-4">
            <p className="text-slate-650 dark:text-slate-300 text-base sm:text-lg leading-relaxed italic">
              Some days feel like an infinite loop and some days finally hit{" "}
              <span className="font-mono not-italic text-accent dark:text-accent-light">
                return
              </span>{" "}
              — either way, I keep pushing commits and trusting the process.
            </p>
          </div>
        </div>

        {/* Right side — profile photo, below text on mobile via grid order */}
        {personal.photo && (
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full bg-accent/25 dark:bg-accent/30 blur-2xl scale-105"
                aria-hidden="true"
              />
              <img
                src={personal.photo}
                alt={personal.name}
                className="relative w-70 h-70 sm:w-62 sm:h-62 md:w-80 md:h-80 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-lg"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
