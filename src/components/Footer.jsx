/**
 * Footer.jsx
 * Site footer with brand, quick links, and copyright.
 */

const FOOTER_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Register", href: "#register" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-indigo-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand column */}
          <div>
            <a href="/" aria-label="Meera Verma home" className="inline-flex items-center gap-2 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white font-bold text-sm select-none">
                MV
              </span>
              <span className="text-lg font-bold text-white tracking-tight">
                Meera<span className="text-brand-500">Verma</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              Empowering learners across India and beyond with practical,
              expert-led programs for the digital age.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-100">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal links */}
          <nav aria-label="Legal navigation">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-100">
              Legal
            </h3>
            <ul className="flex flex-col gap-2">
              {LEGAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-2 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-indigo-400">
            &copy; {year} Meera Verma. All rights reserved.
          </p>
          <p className="text-xs text-indigo-500">
            Built with React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

