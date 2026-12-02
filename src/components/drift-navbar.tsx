import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigationItems } from "@/components/drift-consultancy-content";
import { useTheme } from "@/components/theme-provider";

type DriftNavbarProps = {
  variant?: "overlay" | "page";
  showAfterScroll?: number;
};

export function DriftNavbar({ showAfterScroll = 0 }: DriftNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(showAfterScroll <= 0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (showAfterScroll <= 0) {
      setVisible(true);
      return;
    }
    const onScroll = () => {
      setVisible(window.scrollY >= showAfterScroll);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [showAfterScroll]);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed left-1/2 top-5 z-50 -translate-x-1/2 transition-all duration-300 sm:top-7 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
      }`}
      data-open={isOpen}
    >
      <div className="relative flex w-[min(94vw,1040px)] items-center justify-between gap-4 rounded-full border border-border bg-drift-ivory/95 px-4 py-2 text-drift-espresso shadow-lg backdrop-blur-md sm:px-6">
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
          <Button
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="h-9 w-9 rounded-full border border-border text-drift-espresso hover:bg-drift-muted"
            onClick={toggleTheme}
            size="icon"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            type="button"
            variant="ghost"
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" size={16} />
            ) : (
              <Moon aria-hidden="true" size={16} />
            )}
          </Button>
          <Button asChild className="h-10 px-4" variant="driftDarkPill">
            <Link to="/contact">
              Let’s talk <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="h-9 w-9 rounded-full border border-border text-drift-espresso hover:bg-drift-muted"
            onClick={toggleTheme}
            size="icon"
            type="button"
            variant="ghost"
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" size={16} />
            ) : (
              <Moon aria-hidden="true" size={16} />
            )}
          </Button>
          <Button
            aria-controls="monarch-navigation-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="relative h-10 w-10 shrink-0 p-0"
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
        </div>

        <div
          aria-hidden={!isOpen}
          className={`absolute left-0 right-0 top-[calc(100%+0.75rem)] origin-top rounded-2xl border border-border bg-drift-ivory p-2 text-drift-espresso shadow-xl transition-all duration-200 ease-out lg:hidden ${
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
