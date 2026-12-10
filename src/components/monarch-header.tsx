import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import monarchLogo from "@/assets/monarch-logo-horizontal.png";
import { navLinks } from "@/components/monarch-igaming-data";

export function MonarchHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle/80 bg-obsidian/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
        <Link className="group flex min-w-0 items-center" data-purpose="brand-logo" to="/">
          <img
            alt="The Monarch Advisors"
            className="h-7 w-auto object-contain transition-opacity group-hover:opacity-90 sm:h-9 lg:h-10"
            src={monarchLogo}
          />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-sm font-normal text-zinc-300 md:flex"
        >
          {navLinks.map((item) =>
            item.to.startsWith("/#") ? (
              <a
                className="transition-colors hover:text-gold-light"
                href={item.to}
                key={item.label}
              >
                {item.label}
              </a>
            ) : (
              <Link
                activeProps={{ className: "text-gold-light font-medium" }}
                className="transition-colors hover:text-gold-light"
                key={item.label}
                to={item.to}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            className="inline-flex items-center gap-1.5 rounded border border-gold/50 bg-charcoal/80 px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-gold-light transition-all hover:border-gold hover:bg-gold/10 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs sm:tracking-widest"
            to="/contact"
          >
            <span>Secure Line</span>
            <span aria-hidden="true">→</span>
          </Link>
          <button
            aria-controls="monarch-mobile-nav"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-border-subtle bg-charcoal text-zinc-200 transition-colors hover:border-gold/50 hover:text-gold-light md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            type="button"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-border-subtle bg-obsidian px-6 py-4 md:hidden"
          id="monarch-mobile-nav"
        >
          <div className="flex flex-col gap-3 text-sm text-zinc-300">
            {navLinks.map((item) =>
              item.to.startsWith("/#") ? (
                <a
                  className="py-1.5 transition-colors hover:text-gold-light"
                  href={item.to}
                  key={item.label}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  className="py-1.5 transition-colors hover:text-gold-light"
                  key={item.label}
                  onClick={() => setMobileOpen(false)}
                  to={item.to}
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
