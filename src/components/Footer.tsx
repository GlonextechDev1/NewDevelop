const FOOTER_LINKS = [
  "Privacy Policy",
  "Terms of Service",
  "HIPAA Compliance",
  "Support",
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#0a1f1a] px-6 py-10">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 max-sm:flex-col max-sm:items-start">
        <div className="flex flex-wrap items-center gap-5">
          <span className="text-sm font-extrabold tracking-wider text-white">
            P-P NEXUS
          </span>
          <span className="text-xs text-white/40">
            &copy; 2024 P-P NEXUS. All rights reserved. Clinical Sanctuary
            Design.
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-7 max-sm:gap-5">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link}
              className="text-xs font-medium text-white/50 transition-colors hover:text-white/90"
            >
              {link}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}
