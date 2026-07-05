import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "../lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-900/10 bg-mist-50/85 backdrop-blur-md dark:border-mist-100/10 dark:bg-ink-950/85">
      <div className="container-page flex h-[68px] items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-2 text-sm transition-colors ${
                  isActive
                    ? "text-ink-900 dark:text-mist-100"
                    : "text-ink-500 hover:text-ink-900 dark:text-mist-300 dark:hover:text-mist-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-[1px] left-0 h-[1.5px] w-full bg-gold-500" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <NavLink
            to="/contact"
            className="rounded-full bg-ink-900 px-5 py-2 text-sm font-medium text-mist-50 transition hover:bg-ink-800 dark:bg-mist-100 dark:text-ink-950 dark:hover:bg-mist-200"
          >
            Contact Us
          </NavLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/15 text-ink-900 dark:border-mist-100/15 dark:text-mist-100"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              {open ? (
                <path strokeLinecap="round" d="M5 5l14 14M19 5L5 19" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-900/10 bg-mist-50 px-6 py-6 dark:border-mist-100/10 dark:bg-ink-950 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-base transition ${
                    isActive
                      ? "bg-ink-900/5 text-ink-900 dark:bg-mist-100/10 dark:text-mist-100"
                      : "text-ink-600 dark:text-mist-300"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <NavLink
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-ink-900 px-5 py-3 text-center text-sm font-medium text-mist-50 dark:bg-mist-100 dark:text-ink-950"
          >
            Contact Us
          </NavLink>
        </div>
      )}
    </header>
  );
}
