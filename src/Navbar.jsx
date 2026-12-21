import { useState } from "react";
const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Project", href: "#project" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="relative z-50   bg-transparent backdrop-blur">
      <nav
        aria-label="Main navigation"
        className=" flex max-w-6xl items-center justify-between px-5 py-4 sm:px-1"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="text-3xl font-bold tracking-tight text-white pl-4"
        >
          SJ.<span className="text-indigo-600">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white transition-colors hover:text-indigo-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile menu button: shown at the top-right on small screens */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition hover:bg-tansp focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 md:hidden"
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
            <span
              className={`h-0.5 w-full rounded bg-current transition-transform duration-200 ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full rounded bg-current transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 w-full rounded bg-current transition-transform duration-200 ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        id="mobile-navigation"
        className={`${
          menuOpen ? "grid grid-rows-[1fr]" : "grid grid-rows-[0fr]"
        } absolute left-0 right-0 top-full bg-tansparent shadow-lg transition-[grid-template-rows] duration-200 md:hidden`}
      >
        <div className="overflow-hidden">
          <div className="space-y-1 border-t bg-tansparent px-5 py-3 sm:px-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="block rounded-lg px-3 py-3 font-medium text-slate-100 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar