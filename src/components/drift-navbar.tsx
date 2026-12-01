import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigationItems } from "@/components/drift-consultancy-content";

type DriftNavbarProps = {
  variant?: "overlay" | "page";
};

export function DriftNavbar({ variant = "overlay" }: DriftNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const wrapperClass = "fixed left-1/2 top-5 z-50 -translate-x-1/2 sm:top-7";

  return (
    <nav aria-label="Main navigation" className={wrapperClass} data-open={isOpen}>
      <div className="relative flex w-[min(94vw,1040px)] items-center justify-between gap-5 rounded-full border border-drift-muted/60 bg-drift-ivory/95 px-4 py-2 text-drift-espresso shadow-lg backdrop-blur-md sm:px-6">
        <Link className="shrink-0 text-lg font-semibold" onClick={() => setIsOpen(false)} to="/">
          The Monarch <span className="font-serif italic">Advisors</span>
        </Link>
        <div className="hidden items-center gap-6 lg:flex">
          {navigationItems.slice(0, 3).map((item) => (
            <Link
              activeProps={{ className: "text-drift-espresso font-semibold" }}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-drift-espresso"
              key={item.to}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="h-10 px-4" variant="driftDarkPill">
            <Link to="/contact">
              Let’s talk <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </Button>
        </div>
        <Button
          aria-controls="monarch-navigation-menu"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="relative h-10 w-10 shrink-0 p-0 lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          size="icon"
          type="button"
          variant="ghost"
        >
          <span className="relative flex h-5 w-5 items-center justify-center">
            <span className="drift-menu-line drift-menu-line-one" />
            <span className="drift-menu-line drift-menu-line-two" />
          </span>
        </Button>
        <div
          aria-hidden={!isOpen}
          className={`absolute left-0 right-0 top-[calc(100%+0.75rem)] origin-top rounded-2xl bg-drift-ivory p-2 text-drift-espresso shadow-xl transition-all duration-200 ease-out lg:hidden ${
            isOpen
              ? "animate-fade-in-down translate-y-0 scale-100 opacity-100"
              : "pointer-events-none invisible -translate-y-2 scale-95 opacity-0"
          }`}
          id="monarch-navigation-menu"
          inert={!isOpen}
        >
          <Link
            className="block rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-drift-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setIsOpen(false)}
            to="/"
          >
            Home
          </Link>
          {navigationItems.map((item) => (
            <Link
              className="block rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-drift-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              key={item.to}
              onClick={() => setIsOpen(false)}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
