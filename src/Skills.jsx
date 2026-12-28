import { useState } from "react";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiPython,
  SiNodedotjs,
  SiDjango,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiRedis,
  SiGithub,
  SiPostman,
  SiGithubcopilot,
  SiGooglegemini,
} from "react-icons/si";

// c = logo color, fg = color of logo and text on that background
const skills = {
  Frontend: [
    { name: "React", Icon: SiReact, c: "#61DAFB", fg: "#10232a" },
    { name: "JavaScript", Icon: SiJavascript, c: "#F7DF1E", fg: "#1f1c00" },
    { name: "Tailwind CSS", Icon: SiTailwindcss, c: "#06B6D4", fg: "#042a31" },
    { name: "HTML5", Icon: SiHtml5, c: "#E34F26", fg: "#ffffff" },
  ],
  Backend: [
    { name: "Python", Icon: SiPython, c: "#3776AB", fg: "#ffffff" },
    { name: "Node.js", Icon: SiNodedotjs, c: "#5FA04E", fg: "#0d1f08" },
    { name: "Django", Icon: SiDjango, c: "#44B78B", fg: "#06231a" },
    { name: "Express", Icon: SiExpress, c: "#E8E8E8", fg: "#171717" },
  ],
  Database: [
    { name: "MongoDB", Icon: SiMongodb, c: "#47A248", fg: "#081f09" },
    { name: "MySQL", Icon: SiMysql, c: "#4479A1", fg: "#ffffff" },
    { name: "PostgreSQL", Icon: SiPostgresql, c: "#4169E1", fg: "#ffffff" },
    { name: "Redis", Icon: SiRedis, c: "#FF4438", fg: "#2b0300" },
  ],
  Tools: [
    { name: "GitHub", Icon: SiGithub, c: "#F0F6FC", fg: "#0d1117" },
    { name: "Postman", Icon: SiPostman, c: "#FF6C37", fg: "#2b0d00" },
  ],
  AI: [
    {
      name: "GitHub Copilot",
      Icon: SiGithubcopilot,
      c: "#A78BFA",
      fg: "#160b33",
    },
    { name: "Gemini", Icon: SiGooglegemini, c: "#8E75B2", fg: "#ffffff" },
  ],
};

const tabs = ["All", ...Object.keys(skills)];

function SkillBox({ name, Icon, c, fg }) {
  return (
    <li
      tabIndex={0}
      style={{ "--c": c, "--fg": fg }}
      className="group flex aspect-[6/5] flex-col items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/[0.03] p-3 text-center outline-none backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--c)] hover:bg-[var(--c)] hover:shadow-[0_0_40px_-8px_var(--c)] focus-visible:border-[var(--c)] focus-visible:bg-[var(--c)] motion-reduce:transform-none"
    >
      <Icon
        aria-hidden="true"
        className="text-4xl text-[var(--c)] transition-colors duration-300 group-hover:text-[var(--fg)] group-focus-visible:text-[var(--fg)] sm:text-5xl"
      />
      <span className="text-sm font-medium group-hover:text-[var(--fg)] group-focus-visible:text-[var(--fg)] sm:text-base">
        {name}
      </span>
    </li>
  );
}

function Skills() {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? Object.keys(skills) : [active];

  return (
    <section
      id="skills"
      className="relative isolate min-h-screen overflow-hidden bg-transparent px-5 py-16 font-sans text-white sm:px-10 sm:py-24"
    >
      {/* Glows and light streaks, matching the hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-blue-700/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-violet-700/30 blur-3xl" />
        <div className="absolute -left-20 top-32 h-px w-[34rem] -rotate-45 bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent" />
        <div className="absolute -right-24 bottom-40 h-px w-[36rem] -rotate-[25deg] bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div>

      <div className="mx-auto max-w-5xl">
        <h1 className="text-center text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Skill <span className="text-[#8b5cf6]">Page</span>
        </h1>

        <nav
          aria-label="Skill categories"
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              aria-pressed={active === tab}
              className={`rounded-full border px-6 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-400 ${
                active === tab
                  ? "border-transparent bg-gradient-to-r from-violet-700 to-indigo-500"
                  : "border-white/25 hover:border-violet-400 hover:bg-white/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        {shown.map((category) => (
          <div key={category} className="mt-14">
            <h2 className="mb-6 text-xl font-semibold sm:text-2xl">
              {category}
            </h2>
            <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
              {skills[category].map((skill) => (
                <SkillBox key={skill.name} {...skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Skills;
