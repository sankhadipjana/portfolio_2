// Replace these with your own details
const NAME = "Sankhadip Jana";

const links = [{ label: "Home", href: "#home" }];

const socials = [
  { label: "Leetcode", href: "https://leetcode.com/u/sankhadipjana/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sankhadipjana/" },
  { label: "Email", href: "sankhadipjana31@gmail.com" },
];

function LinkList({ label, items }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="text-indigo-200 transition-colors hover:text-cyan-400"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-transparent px-4 py-6 text-sm text-white">
      <div className="mx-auto max-w-6xl border-t border-white border-opacity-10 pt-6">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="text-lg font-bold">{NAME}</p>
          <LinkList label="Footer" items={links} />
          <LinkList label="Social links" items={socials} />
        </div>
        <p className="mt-5 text-center text-xs text-indigo-300">
          © {new Date().getFullYear()} {NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
