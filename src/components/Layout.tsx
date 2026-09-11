import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Button } from "./Button";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  {
    label: "Knowledge Assistant",
    path: "/internal-ai-knowledge-assistant",
  },
  { label: "Workflow Automation", path: "/ai-workflow-automation" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
  { label: "Client sign in", path: "/portal" },
];

function navClass({ isActive }: { isActive: boolean }) {
  return [
    "rounded-md px-3 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal",
    isActive
      ? "bg-brand-soft text-brand-teal"
      : "text-brand-muted hover:bg-brand-soft hover:text-brand-ink",
  ].join(" ");
}

export function Layout() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-brand-paper text-brand-ink">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-brand-line bg-white/95 backdrop-blur">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        >
          <Link
            className="flex items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
            to="/"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-brand-line bg-brand-ink text-sm font-semibold text-white"
            >
              BS
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold">Baruwon Systems</span>
              <span className="text-xs text-brand-muted">Enterprise AI systems</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.filter((item) => item.path !== "/portal").map((item) => (
              <NavLink className={navClass} key={item.path} to={item.path}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:block">
            <Button to="/portal" variant="secondary">
              Client sign in
            </Button>
          </div>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-brand-line bg-white transition hover:border-brand-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
            type="button"
          >
            <span aria-hidden="true" className="space-y-1.5">
              <span className="block h-0.5 w-5 bg-brand-ink" />
              <span className="block h-0.5 w-5 bg-brand-ink" />
              <span className="block h-0.5 w-5 bg-brand-ink" />
            </span>
          </button>
        </nav>

        {isOpen ? (
          <div
            className="border-t border-brand-line bg-white px-4 py-4 shadow-panel lg:hidden"
            id="mobile-navigation"
          >
            <div className="mx-auto grid max-w-6xl gap-2">
              {navItems.map((item) => (
                <NavLink className={navClass} key={item.path} to={item.path}>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="border-t border-brand-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold">Baruwon Systems</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-brand-muted">
              Secure internal AI tools, workflow automation, and enterprise
              knowledge systems for practical operations.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold">Company</p>
            <div className="mt-3 grid gap-2 text-sm">
              <Link className="footer-link" to="/services">
                Services
              </Link>
              <Link className="footer-link" to="/about">
                About
              </Link>
              <Link className="footer-link" to="/contact">
                Contact
              </Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">Focus areas</p>
            <div className="mt-3 grid gap-2 text-sm">
              <Link className="footer-link" to="/internal-ai-knowledge-assistant">
                Knowledge assistant
              </Link>
              <Link className="footer-link" to="/ai-workflow-automation">
                Workflow automation
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-brand-line px-4 py-5 text-center text-xs text-brand-muted">
          Copyright {new Date().getFullYear()} Baruwon Systems. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
