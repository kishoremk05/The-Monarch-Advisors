import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { headerNavLinks } from "@/components/monarch-data";

export function MonarchHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle/80 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand Monogram and Wordmark */}
        <a className="group flex items-center gap-3" data-purpose="brand-logo" href="/#home">
          <div className="flex h-10 w-10 items-center justify-center rounded border border-gold/30 bg-charcoal font-serif text-xl font-semibold tracking-tight text-gold transition-colors group-hover:border-gold">
            MA
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-base font-medium tracking-wide text-zinc-100">
              The Monarch
            </span>
            <span className="text-[11px] font-normal uppercase tracking-widest text-zinc-400">
              Advisors
            </span>
          </div>
        </a>

        {/* Centered Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 text-sm font-normal text-zinc-300 md:flex"
        >
          {headerNavLinks.map((item) =>
            item.href.startsWith("/#") ? (
              <a
                className="transition-colors hover:text-gold-light first:text-zinc-100"
                href={item.href}
                key={item.label}
              >
                {item.label}
              </a>
            ) : (
              <Link
                className="transition-colors hover:text-gold-light"
                key={item.label}
                to={item.href}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Right CTA Button & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            className="inline-flex items-center gap-2 rounded border border-gold/50 bg-charcoal/80 px-4 py-2 text-xs font-medium tracking-wide text-gold-light transition-all hover:border-gold hover:bg-gold/10"
            to="/contact"
          >
            <span>Get in Touch</span>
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

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-border-subtle bg-obsidian px-6 py-4 md:hidden"
          id="monarch-mobile-nav"
        >
          <div className="flex flex-col gap-3 text-sm text-zinc-300">
            {headerNavLinks.map((item) =>
              item.href.startsWith("/#") ? (
                <a
                  className="py-1.5 transition-colors hover:text-gold-light"
                  href={item.href}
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
                  to={item.href}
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
