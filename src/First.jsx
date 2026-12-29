import { useState } from "react";

// Put bg.png and my.png in your project's public/ folder.
const navLinks = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];

const skills = [
  { name: "React", url: "https://react.dev" },
  { name: "Node.js", url: "https://nodejs.org" },
  { name: "Python", url: "https://www.python.org" },
  { name: "Tailwind", url: "https://tailwindcss.com" },
  { name: "TypeScript", url: "https://www.typescriptlang.org" },
];

// Welcome animation
const welcomeStyles = `
  @keyframes welcome {
    from { opacity: 0; transform: translateX(24px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .welcome {
    animation: welcome 0.8s ease-out backwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .welcome { animation: none; }
  }
`;

export default function Portfolio() {
  const [open, setOpen] = useState(false);

  return (
    <div id="home" className=" text-white">
      <style>{welcomeStyles}</style>

      <header className="welcome sticky top-0 z-10  flex max-w-6xl items-center justify-between px-6 py-5 md:px-12">
        <a
          href="#home"
          className="text-4xl  font-semibold italic tracking-tighter"
        >
          SJ
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          className="h-11 w-11 rounded-full border border-white/20 text-2xl md:hidden"
        >
          {open ? "✕" : "≡"}
        </button>

        <nav
          className={`${open ? "flex" : "hidden"} absolute left-6 right-6 top-20 z-10 flex-col gap-4 rounded-2xl border border-white/20 bg-[#181833] p-5 md:static md:flex md:flex-row md:gap-16 md:border-0 md:bg-transparent md:p-0`}
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="border-b-2 border-transparent pb-1  text-sm hover:border-violet-400"
            >
              {link}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto items-center pb-24 grid max-w-full min-h-fit md:grid-cols-2 md:px-12">
        <section
          className="welcome md:col-start-1 md:row-start-1 md:self-end"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Full Stack Developer
          </span>
          <h1 className="mt-5 text-5xl font-bold leading-tight lg:text-6xl">
            Building
            <br />
            the Web
            <br />
            <span className="text-violet-500">Beyond</span> Limits
          </h1>
          <p className="mt-4 max-w-md leading-7 text-slate-300">
            Crafting innovative, scalable and modern web solutions with Python,
            React and more.
          </p>
        </section>

        <div
          className="welcome relative mt-6 self-end md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0"
          style={{ animationDelay: "0.4s" }}
        >
          <img
            src="/my.png"
            alt="Portrait of me"
            className="mx-auto block w-full max-w-md [mask-image:linear-gradient(to_bottom,black_70%,transparent)] md:max-w-2xl"
          />
          {/* blur layer over the bottom 30% */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] backdrop-blur-sm [mask-image:linear-gradient(to_bottom,transparent,black_60%)]" />
        </div>

        <section
          className="welcome md:col-start-1 md:row-start-2"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="mt-6 flex gap-3">
            <a
              href="https://github.com/sankhadipjana"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full bg-gradient-to-r from-violet-700 to-indigo-500 px-6 py-3 text-center text-sm font-semibold md:flex-none"
            >
              Explore My Work →
            </a>
            {/* Replace with your intro video link */}
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full border border-white/30 px-6 py-3 text-center text-sm font-semibold md:flex-none"
            >
              ▶ Watch Intro
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <a
                key={skill.name}
                href={skill.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/20 px-3 py-2 text-xs hover:border-violet-400"
              >
                {skill.name}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
