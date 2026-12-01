import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import {
  brandInfo,
  navigationItems,
  officeLocations,
} from "@/components/drift-consultancy-content";

export function MonarchFooter() {
  return (
    <footer className="bg-drift-cream px-6 pb-10 pt-16 text-drift-espresso">
      <div className="mx-auto max-w-6xl border-t border-drift-muted pt-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr]">
          <div>
            <Link className="inline-block text-xl font-semibold text-drift-espresso" to="/">
              The Monarch <span className="font-serif italic">Advisors</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {brandInfo.tagline}
            </p>
            <a
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-drift-espresso underline decoration-drift-espresso/30 underline-offset-4 transition-colors hover:text-muted-foreground"
              href={`mailto:${brandInfo.email}`}
            >
              {brandInfo.email}
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Navigation
            </p>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col gap-3">
              <Link
                className="w-fit text-sm text-drift-espresso transition-colors hover:text-muted-foreground"
                to="/"
              >
                Home
              </Link>
              {navigationItems.map((item) => (
                <Link
                  className="w-fit text-sm text-drift-espresso transition-colors hover:text-muted-foreground"
                  key={item.to}
                  to={item.to}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Practices
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              <li>Corporate &amp; Growth Strategy</li>
              <li>M&amp;A &amp; Capital Advisory</li>
              <li>Operating Model &amp; Change</li>
              <li>Board &amp; Executive Counsel</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Offices
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              {officeLocations.map((office) => (
                <li key={office.city}>
                  <span className="font-medium text-drift-espresso">{office.city}</span> —{" "}
                  {office.address}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-drift-muted/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {brandInfo.name}. All rights reserved.
          </p>
          <p>Independent Strategy &amp; Executive Advisory</p>
        </div>
      </div>
    </footer>
  );
}
