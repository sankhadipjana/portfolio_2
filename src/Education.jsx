const education = [
  {
    title: "BCA",
    place: "Mackout University",
    date: "2023 – 2026",
    where: "India",
    color: "#c855ff",
    text: "Completed Bachelor of Computer Applications with a focus on modern technologies.",
  },
  {
    title: "Higher Secondary (12th)",
    place: "West Bengal Board",
    date: "2021 – 2023",
    where: "India",
    color: "#38bdf8",
    text: "Completed higher secondary education in Science stream.",
  },
  {
    title: "Secondary (10th)",
    place: "West Bengal Board",
    date: "2019 – 2021",
    where: "India",
    color: "#2dfbd8",
    dot: "#b57bff",
    text: "Completed secondary education with distinction.",
  },
];

const experience = [
  {
    title: "Full Stack Developer",
    place: "Personal Projects",
    date: "2024 – Present",
    color: "#22e4ff",
    text: "Developed modern web applications using MERN stack, React, and Python.",
  },
  {
    title: "Internship",
    place: "Clinchstack Solutions",
    date: "1 Month",
    where: "Remote / Bangalore",
    noPin: true,
    color: "#1fffe0",
    dot: "#22e4ff",
    text: "Worked on real-world development projects and gained industry experience.",
  },
];

const css = `
.ee-page{background:transparent}
.ee-grad{background:linear-gradient(90deg,#14c8ff,#6d7cff 50%,#c617ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.ee-in{animation:ee-up .8s cubic-bezier(.2,.8,.2,1) both}
.ee-pop{animation:ee-pop .7s cubic-bezier(.3,1.5,.5,1) both}
.ee-line{animation:ee-grow 1.2s ease .9s both;transform-origin:top}
.ee-float{animation:ee-float 5s ease-in-out infinite}
.ee-card{transition:transform .3s,box-shadow .3s}
.ee-card:hover{transform:translateY(-4px)}
@keyframes ee-up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes ee-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes ee-grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes ee-float{50%{transform:translateY(-12px)}}
@media (prefers-reduced-motion:reduce){.ee-page *{animation:none!important;transition:none!important}}
`;

const delay = (s) => ({ animationDelay: `${s}s` });

const Icon = ({ d, className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`${className} shrink-0`}
    aria-hidden="true"
  >
    <path fillRule="evenodd" d={d} />
  </svg>
);
const CAL = "M7 2h2v2h6V2h2v2h3v18H4V4h3V2zM6 10v10h12V10H6zm2 2h3v3H8v-3z";
const PIN =
  "M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7zm0 4.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z";
const CAP =
  "M12 3L1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2v4L12 21l7-3.8v-4L12 17l-7-3.8z";
const BAG =
  "M9 3h6a1 1 0 011 1v3h5a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V8a1 1 0 011-1h5V4a1 1 0 011-1zm1 2v2h4V5h-4zm2 7a2 2 0 100 4 2 2 0 000-4z";

function Card({ title, subtitle, icon, accent, items, start }) {
  return (
    <section className="ee-in h-full" style={delay(start)}>
      <div
        className="ee-card h-full rounded-3xl border p-5 sm:p-8 lg:p-10"
        style={{
          borderColor: `${accent}99`,
          background: `linear-gradient(160deg,${accent}1f,#07062acc 55%)`,
          boxShadow: `0 0 30px ${accent}26`,
        }}
      >
        <header className="flex items-center gap-4 sm:gap-8 pb-6 border-b border-white border-opacity-20">
          <div
            className="ee-pop w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border flex items-center justify-center"
            style={{
              ...delay(start + 0.3),
              borderColor: accent,
              background: `${accent}33`,
              color: accent === "#22d3ee" ? "#00f5ff" : "#fff",
            }}
          >
            <Icon d={icon} className="w-9 h-9 sm:w-12 sm:h-12" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
            <p className="mt-1 text-xs sm:text-sm text-indigo-200">
              {subtitle}
            </p>
          </div>
        </header>

        <ol className="mt-6">
          {items.map((it, i) => (
            <li
              key={it.title}
              className="ee-in relative pl-10 sm:pl-16 pb-7 last:pb-0"
              style={delay(start + 0.45 + i * 0.2)}
            >
              {/* timeline line and dot */}
              <span
                className="ee-line absolute w-px bg-indigo-300 bg-opacity-60 top-3 bottom-0"
                style={{ left: 9 }}
              />
              <span
                className="absolute left-0 top-1 w-5 h-5 rounded-full border-4"
                style={{
                  background: it.dot || it.color,
                  borderColor: "#24146b",
                  boxShadow: `0 0 12px ${it.dot || it.color}`,
                }}
              />
              <h3 className="text-base sm:text-lg font-bold">{it.title}</h3>
              <p
                className="mt-1 text-sm sm:text-base font-semibold"
                style={{ color: it.color }}
              >
                {it.place}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-indigo-100">
                <span className="flex items-center gap-2">
                  <Icon d={CAL} />
                  {it.date}
                </span>
                {it.where && (
                  <>
                    <span className="opacity-40" aria-hidden="true">
                      |
                    </span>
                    <span className="flex items-center gap-2">
                      {!it.noPin && <Icon d={PIN} />}
                      {it.where}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 max-w-lg text-xs sm:text-sm leading-relaxed text-indigo-200">
                {it.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Education() {
  return (
    <main className="ee-page relative min-h-screen overflow-hidden text-white font-sans px-4 py-8 sm:px-8 lg:px-12">
      <style>{css}</style>

      {/* Graduation cap (hidden on small screens) */}
      <div
        className="ee-pop hidden md:block absolute top-6 left-6 w-28 lg:w-48 xl:w-60"
        style={delay(0.4)}
      >
        <svg
          viewBox="0 0 240 200"
          className="ee-float w-full"
          aria-hidden="true"
        >
          <path d="M70 80v60c25 25 80 25 105 0V80z" fill="#240a6e" />
          <path
            d="M5 70L125 15l110 38-115 62z"
            fill="#4a1fc4"
            stroke="#8b4dff"
            strokeWidth="3"
          />
          <path
            d="M122 62L55 85v80"
            fill="none"
            stroke="#b026ff"
            strokeWidth="5"
          />
          <path d="M48 165h14l8 30H40z" fill="#9b1fff" />
          <ellipse cx="122" cy="62" rx="10" ry="6" fill="#8b4dff" />
        </svg>
      </div>

      {/* Laptop */}
      <div
        className="ee-pop hidden md:block absolute top-8 right-6 w-28 lg:w-48 xl:w-60"
        style={delay(0.55)}
      >
        <svg
          viewBox="0 0 240 170"
          className="ee-float w-full"
          style={delay(1)}
          aria-hidden="true"
        >
          <path
            d="M80 10l150 8-28 120-145-18z"
            fill="#0b145c"
            stroke="#2f8cff"
            strokeWidth="4"
          />
          <path
            d="M57 120l145 18-57 24L5 138z"
            fill="#17247a"
            stroke="#22c8ff"
            strokeWidth="3"
          />
          <path
            d="M122 54l-20 16 17 18M167 58l18 18-23 14M152 48l-15 48"
            fill="none"
            stroke="#4d7cff"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative max-w-screen-2xl mx-auto">
        <header className="text-center">
          <h1
            className="ee-in text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight"
            style={delay(0.15)}
          >
            Education &amp; <span className="ee-grad">Experience</span>
          </h1>
          <p
            className="ee-in mt-3 text-sm sm:text-base lg:text-lg text-indigo-200"
            style={delay(0.3)}
          >
            My academic background and professional journey
          </p>
        </header>

        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          <Card
            title="Education"
            subtitle="Learning never stops"
            icon={CAP}
            accent="#9333ea"
            items={education}
            start={0.45}
          />
          <Card
            title="Experience"
            subtitle="Building real-world solutions"
            icon={BAG}
            accent="#22d3ee"
            items={experience}
            start={0.65}
          />
        </div>
      </div>
    </main>
  );
}

export default Education;
