import { useEffect, useRef, useState } from "react";

// Change YOUR_USERNAME and the repo names to match your GitHub
const GITHUB = "https://github.com/YOUR_USERNAME";

// Images go in public/image/
const projects = [
  {
    title: "jobNext",
    date: "oct 2026 – running",
    text: "A scalable music streaming platform.",
    image: "/project1.png",
    repo: `${GITHUB}/spotify-clone`,
  },
  {
    title: "Portfolio Website",
    date: "jan 2026 – feb2026",
    text: "A modern portfolio website.",
    image: "/project2.png",
    repo: `https://github.com/sankhadipjana/portfolio_2`,
  },
  {
    title: "Spotify Clone",
    date: "oct  2025 – dec 2025",
    text: "Generate code using Gemini API.",
    image: "/project3.png",
    repo: `https://github.com/sankhadipjana/spotify_clone`,
  },
  {
    title: "AI Code Generator",
    date: "jun 2025 – aug 2025",
    text: "Search and apply for jobs easily.",
    image: "/project4.png",
    repo: `https://github.com/sankhadipjana/Ai-code-generator`,
  },
  {
    title: "house price prediction",
    date: "jun 2024 – aug 2024",
    text: "Predict house prices based on various factors.",
    image: "/project5.png",
    repo: `https://github.com/sankhadipjana/you-tube_clone`,
  },
];

export default function Project() {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  // Starts the welcome animation when the section scrolls into view
  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`pj ${show ? "pj-show" : ""}`}>
      <style>{css}</style>

      <header className="pj-head">
        <h2>
          Projects <em>Journey</em>
        </h2>
        <p>A timeline of my key projects and development journey.</p>
      </header>

      <ol className="pj-list">
        {projects.map((p, i) => (
          <li
            key={p.title}
            className={i % 2 ? "pj-right" : "pj-left"}
            style={{ "--i": i, "--row": i + 1 }}
          >
            <article className="pj-card">
              <div className="pj-thumb">
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                />
              </div>
              <div className="pj-body">
                <time>{p.date}</time>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${p.title} on GitHub`}
                >
                  View on GitHub
                </a>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

const css = `
.pj { container-type: inline-size; width: 100%; max-width: 1080px; margin: 0 auto; padding: 96px 24px; box-sizing: border-box; background: transparent; color: #fff; font-family: Inter, system-ui, sans-serif; }
.pj *, .pj *::before { box-sizing: border-box; }

.pj-head { text-align: center; margin-bottom: 72px; }
.pj-badge { display: inline-block; padding: 5px 16px; border: 1px solid #38d6ff; border-radius: 99px; color: #7fe4ff; font-size: 14px; }
.pj-head h2 { margin: 14px 0 8px; font-size: clamp(28px, 6vw, 46px); line-height: 1.15; color: inherit; }
.pj-head em { font-style: normal; color: #38d6ff; }
.pj-head p { margin: 0; color: #c5cbe0; }

.pj-list { position: relative; display: grid; grid-template-columns: 1fr 1fr; column-gap: 96px; list-style: none; margin: 0; padding: 0; }
.pj-list::before { content: ""; position: absolute; top: 0; bottom: 0; left: calc(50% - 1px); width: 2px; background: #38d6ff; box-shadow: 0 0 12px #38d6ff; transform: scaleY(0); transform-origin: top; transition: transform 1.4s ease; }
.pj-list li { position: relative; grid-row: var(--row) / span 2; padding: 20px 0; }
.pj-left { grid-column: 1; --x: -40px; }
.pj-right { grid-column: 2; --x: 40px; }
.pj-list li::before { content: ""; position: absolute; top: calc(50% - 8px); width: 16px; height: 16px; border-radius: 50%; background: #fff; border: 4px solid #1b8cff; box-shadow: 0 0 14px #38d6ff; }
.pj-left::before { right: -56px; }
.pj-right::before { left: -56px; }

.pj-card { height: 100%; overflow: hidden; border-radius: 16px; background: rgba(13, 20, 45, .78); border: 1px solid rgba(148, 163, 214, .18); transition: transform .25s, border-color .25s; }
.pj-card:hover { transform: translateY(-4px); border-color: #38d6ff; }
.pj-thumb { aspect-ratio: 16 / 9; background: #111a3d; }
.pj-thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.pj-body { padding: 24px; }
.pj-card time { font-size: 13px; color: #9fb0dc; }
.pj-card h3 { margin: 6px 0 10px; font-size: 21px; color: #fff; }
.pj-card p { margin: 0 0 20px; font-size: 15px; line-height: 1.65; color: #c9d0e6; }
.pj-card a { display: inline-block; padding: 9px 18px; border: 1px solid rgba(56, 214, 255, .55); border-radius: 8px; color: #8fe8ff; font-size: 14px; font-weight: 600; text-decoration: none; transition: background .2s, color .2s; }
.pj-card a:hover { background: #38d6ff; color: #06102b; }
.pj-card a:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

/* Welcome animation */
.pj-head, .pj-list li { opacity: 0; transform: translate(var(--x, 0), 24px); transition: opacity .7s ease, transform .7s ease; }
.pj-list li { transition-delay: calc(var(--i) * .25s + .3s); }
.pj-show .pj-head, .pj-show li { opacity: 1; transform: none; }
.pj-show .pj-list::before { transform: scaleY(1); }

/* Tablet: tighter spacing */
@container (max-width: 860px) {
  .pj-list { column-gap: 48px; }
  .pj-list .pj-left::before { right: -32px; }
  .pj-list .pj-right::before { left: -32px; }
  .pj-body { padding: 18px; }
}

/* Phone: single column, line on the left */
@container (max-width: 560px) {
  .pj-list { display: block; padding-left: 32px; }
  .pj-list::before { left: 7px; }
  .pj-list li { --x: 24px; }
  .pj-list li.pj-left::before, .pj-list li.pj-right::before { left: -32px; right: auto; }
}

@media (prefers-reduced-motion: reduce) {
  .pj *, .pj *::before { transition: none !important; }
}
`;
