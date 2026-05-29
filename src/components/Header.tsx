import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";

const navItems = [
  { to: "/", label: "Accueil", end: true },
  { to: "/formations", label: "Formations" },
  { to: "/alternance", label: "Alternance" },
  { to: "/candidature", label: "Candidature" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-brand" : "text-ink-soft hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-cream/90 backdrop-blur">
      <div className="container-px flex h-20 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/je-recrute" className="btn-outline">
            Je recrute
          </Link>
          <Link to="/candidature" className="btn-primary">
            Candidater
          </Link>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-md p-2 text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/5 bg-cream lg:hidden">
          <nav className="container-px flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-base font-medium ${
                    isActive ? "bg-brand-50 text-brand" : "text-ink-soft"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/je-recrute" className="btn-outline" onClick={() => setOpen(false)}>
                Je recrute
              </Link>
              <Link to="/candidature" className="btn-primary" onClick={() => setOpen(false)}>
                Candidater
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
