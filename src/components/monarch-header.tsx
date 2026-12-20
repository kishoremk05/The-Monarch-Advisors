import { Link } from "@tanstack/react-router";
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  ChevronDown,
  Cpu,
  FileCheck2,
  Globe,
  Layers,
  Menu,
  Moon,
  Network,
  Palette,
  Pencil,
  Scale,
  Server,
  Shield,
  SlidersHorizontal,
  Sun,
  Terminal,
  UserCheck,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import monarchLogo from "@/assets/monarch-logo-horizontal.png";
import { useCmsEdit } from "@/admin/cms-edit-context";
import { monarchBrand } from "@/components/monarch-igaming-data";
import { useTheme } from "@/components/theme-provider";
import { usePageSectionContent, useSiteSettings } from "@/hooks/use-cms";

const coreMandates = [
  {
    title: "iGaming Consultant",
    description: "Independent Operator & Board Counsel",
    to: "/igaming-consultant",
    icon: Terminal,
  },
  {
    title: "Fractional CMO & COO",
    description: "Embedded C-Level Growth & P&L Command",
    to: "/fractional-cmo-coo",
    icon: Briefcase,
  },
  {
    title: "PAM Decoupling",
    description: "Strangler Fig & Royalty Elimination",
    to: "/advisory/pam-decoupling",
    icon: Server,
  },
  {
    title: "Unit Economics & M&A",
    description: "GGR-to-NGR Leakage & Due Diligence",
    to: "/unit-economics",
    icon: BarChart3,
  },
  {
    title: "Platform Architecture",
    description: "Headless Frontends & Core Wallets",
    to: "/igaming-platform",
    icon: Network,
  },
  {
    title: "STO Framework",
    description: "Strategy, Technology & Operations",
    to: "/sto-framework",
    icon: Layers,
  },
] as const;

const operationsAiLinks = [
  {
    title: "Decision AI & Risk",
    description: "Predictive Fraud & Edge Telemetry",
    to: "/decision-ai",
    icon: Cpu,
  },
  {
    title: "CRM & Lifecycle",
    description: "Holdout Testing & Bonus Discipline",
    to: "/crm-lifecycle",
    icon: SlidersHorizontal,
  },
  {
    title: "Methodology & Models",
    description: "Audited Quantitative Formulas",
    to: "/methodology",
    icon: Activity,
  },
] as const;

const jurisdictionLinks = [
  {
    title: "Global Markets Matrix",
    description: "Tier-1 Regulatory & Tax Telemetry",
    to: "/markets",
    icon: Globe,
  },
  {
    title: "Brazil SPA/MF Intelligence",
    description: "MP 1.394/2026 Prohibition Dossier",
    to: "/markets/brazil",
    icon: Shield,
  },
  {
    title: "Ontario AGCO / iGO",
    description: "20% AGGR & Std. 2.05 Compliance",
    to: "/markets/ontario",
    icon: Scale,
  },
  {
    title: "Intelligence Map",
    description: "Complete Knowledge Graph Directory",
    to: "/intelligence-map",
    icon: Network,
  },
] as const;

const authorityBrandLinks = [
  {
    title: "Principal Authority",
    description: "Institutional iGaming Systems Practice",
    to: "/authority",
    icon: UserCheck,
  },
  {
    title: "About The Monarch Advisors",
    description: "Independent Institutional Practice",
    to: "/about",
    icon: Award,
  },
  {
    title: "Brand Kit & Identity",
    description: "Logos, Executive Crest & Tokens",
    to: "/brand",
    icon: Palette,
  },
  {
    title: "Research Library",
    description: "Executive Dossiers & Whitepapers",
    to: "/research",
    icon: BookOpen,
  },
] as const;

const topNavLinks = [
  { label: "Markets", to: "/markets" },
  { label: "Consulting", to: "/igaming-consultant" },
  { label: "Authority", to: "/authority" },
  { label: "Intelligence Map", to: "/intelligence-map" },
  { label: "Research", to: "/research" },
];

const navbarDefaults = {
  solutionsLabel: "Strategic Solutions",
  ctaLabel: "Secure Line",
  ctaTo: "/contact",
  navLinks: topNavLinks,
};

export function MonarchHeader() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { data: settings } = useSiteSettings();
  const { data: navCopy } = usePageSectionContent("/", "navbar", navbarDefaults);
  const { isEditMode, openEditor } = useCmsEdit();
  const activeNavLinks =
    Array.isArray(navCopy.navLinks) && navCopy.navLinks.length > 0 ? navCopy.navLinks : topNavLinks;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    }
    function onClickOutside(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const closeAll = () => {
    setMegaOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-border-subtle/80 bg-obsidian/95 backdrop-blur-md"
      onMouseLeave={() => setMegaOpen(false)}
      ref={headerRef}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 lg:px-8">
        {/* Brand Logo */}
        <Link className="group flex min-w-0 items-center" onClick={closeAll} to="/">
          <img
            alt={settings?.brandName || "The Monarch Advisors"}
            className="h-7 w-auto object-contain transition-opacity group-hover:opacity-90 sm:h-9 lg:h-10"
            src={settings?.logoUrl || monarchLogo}
          />
        </Link>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 text-sm font-normal text-zinc-300 lg:flex"
        >
          <button
            aria-expanded={megaOpen}
            className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 py-1 transition-colors ${
              megaOpen
                ? "border-gold text-gold-light"
                : "border-transparent text-zinc-200 hover:text-gold-light"
            }`}
            onClick={() => setMegaOpen((prev) => !prev)}
            onMouseEnter={() => setMegaOpen(true)}
            type="button"
          >
            <span>{navCopy.solutionsLabel}</span>
            <ChevronDown
              aria-hidden="true"
              className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
              size={14}
            />
          </button>

          {activeNavLinks.map((item) => (
            <Link
              activeProps={{ className: "text-gold-light font-medium" }}
              className="transition-colors hover:text-gold-light"
              key={item.to + item.label}
              onClick={closeAll}
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {isEditMode && (
            <button
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gold bg-obsidian/95 px-3 py-1.5 text-[11px] font-medium text-gold-light shadow-lg transition-transform hover:scale-105 hover:bg-gold hover:text-obsidian"
              onClick={() =>
                openEditor({
                  kind: "section",
                  route: "/",
                  sectionKey: "navbar",
                  title: "Navbar & Links",
                  defaultContent: navbarDefaults,
                })
              }
              title="Edit Navbar"
              type="button"
            >
              <Pencil size={12} />
              <span className="hidden sm:inline">Edit Navbar</span>
            </button>
          )}
          <Link
            className="inline-flex items-center gap-1.5 rounded border border-gold/60 bg-charcoal px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-gold-light transition-all hover:border-gold hover:bg-gold/10 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs sm:tracking-widest"
            onClick={closeAll}
            to={navCopy.ctaTo || "/contact"}
          >
            <span>{navCopy.ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
          <button
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-border-subtle bg-charcoal text-gold-light transition-colors hover:border-gold/50 sm:h-9 sm:w-9"
            onClick={toggleTheme}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            type="button"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            aria-controls="monarch-mobile-nav"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-border-subtle bg-charcoal text-zinc-200 transition-colors hover:border-gold/50 hover:text-gold-light sm:h-9 sm:w-9 lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            type="button"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Desktop Strategic Solutions Mega-Dropdown */}
      {megaOpen && (
        <div className="hidden border-t border-border-subtle bg-[#0d0d11] shadow-2xl lg:block">
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
            {/* Left 9 Columns */}
            <div className="col-span-9 space-y-8">
              {/* Top Section */}
              <div>
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-2.5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                    — Core Advisory &amp; Executive Mandates
                  </p>
                  <p className="font-mono text-[11px] text-zinc-400">0.00% Vendor Kickbacks</p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {coreMandates.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        className="group flex items-start gap-3 rounded-lg border border-transparent p-3 transition-colors hover:border-gold/30 hover:bg-white/[0.03]"
                        key={item.to}
                        onClick={closeAll}
                        to={item.to}
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded border border-gold/30 bg-charcoal text-gold group-hover:border-gold">
                          <Icon size={15} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-zinc-100 group-hover:text-gold-light">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-zinc-400">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Bottom 3 Columns */}
              <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
                <div>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                    Operations &amp; AI
                  </p>
                  <div className="space-y-2.5">
                    {operationsAiLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          className="group flex items-start gap-2.5 rounded p-1.5 transition-colors hover:bg-white/[0.03]"
                          key={item.to}
                          onClick={closeAll}
                          to={item.to}
                        >
                          <Icon
                            className="mt-0.5 shrink-0 text-zinc-400 group-hover:text-gold"
                            size={14}
                          />
                          <div>
                            <p className="text-xs font-medium text-zinc-200 group-hover:text-gold-light">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-zinc-400">{item.description}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                    Jurisdictions &amp; Markets
                  </p>
                  <div className="space-y-2.5">
                    {jurisdictionLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          className="group flex items-start gap-2.5 rounded p-1.5 transition-colors hover:bg-white/[0.03]"
                          key={item.to}
                          onClick={closeAll}
                          to={item.to}
                        >
                          <Icon
                            className="mt-0.5 shrink-0 text-zinc-400 group-hover:text-gold"
                            size={14}
                          />
                          <div>
                            <p className="text-xs font-medium text-zinc-200 group-hover:text-gold-light">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-zinc-400">{item.description}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400">
                    Authority &amp; Brand
                  </p>
                  <div className="space-y-2.5">
                    {authorityBrandLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          className="group flex items-start gap-2.5 rounded p-1.5 transition-colors hover:bg-white/[0.03]"
                          key={item.to}
                          onClick={closeAll}
                          to={item.to}
                        >
                          <Icon
                            className="mt-0.5 shrink-0 text-zinc-400 group-hover:text-gold"
                            size={14}
                          />
                          <div>
                            <p className="text-xs font-medium text-zinc-200 group-hover:text-gold-light">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-zinc-400">{item.description}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Institutional Advisory */}
            <div className="col-span-3 flex flex-col justify-between rounded-lg border border-white/10 bg-[#111116] p-5">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  Institutional Advisory
                </p>
                <Link
                  className="group mt-3 flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-gold/50 hover:bg-white/[0.06]"
                  onClick={closeAll}
                  to="/authority"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-gold/40 bg-charcoal font-serif text-sm font-semibold text-gold-light group-hover:border-gold">
                    MA
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-100 group-hover:text-gold-light">
                      The Monarch Advisors
                    </p>
                    <p className="text-[11px] text-zinc-400">Principal Advisory Practice →</p>
                  </div>
                </Link>
                <p className="mt-4 text-xs leading-relaxed text-zinc-300">
                  Commission-free PAM decoupling, payment cascade engineering, and M&amp;A technical
                  due diligence under mutual NDA.
                </p>
                <p className="mt-4 flex items-center gap-2 text-[11px] text-zinc-400">
                  <FileCheck2 className="text-gold" size={13} />
                  <span>12+ Yrs C-Level · Bilateral NDA</span>
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <a
                  className="btn-gold-gradient block rounded px-4 py-2.5 text-left text-xs font-semibold text-obsidian"
                  href={`mailto:${monarchBrand.email}?subject=Strategy%20Call%20Request`}
                  onClick={closeAll}
                >
                  <span className="block">Book Strategy Call</span>
                  <span className="block font-normal opacity-80">{monarchBrand.email}</span>
                </a>
                <Link
                  className="block rounded border border-white/10 bg-obsidian px-4 py-2.5 text-left text-xs text-zinc-200 transition-colors hover:border-gold/50"
                  onClick={closeAll}
                  to="/contact"
                >
                  <span className="block font-medium">Secure Direct Line</span>
                  <span className="block text-[11px] text-zinc-400">Bilateral NDA Briefing</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="max-h-[80vh] overflow-y-auto border-t border-border-subtle bg-obsidian px-4 py-4 lg:hidden"
          id="monarch-mobile-nav"
        >
          <div className="flex flex-col gap-2 text-sm text-zinc-300">
            <button
              className="flex items-center justify-between py-2 text-left font-medium text-gold-light"
              onClick={() => setMobileSolutionsOpen((prev) => !prev)}
              type="button"
            >
              <span>Strategic Solutions</span>
              <ChevronDown
                className={`transition-transform ${mobileSolutionsOpen ? "rotate-180" : ""}`}
                size={16}
              />
            </button>

            {mobileSolutionsOpen && (
              <div className="mb-2 space-y-3 rounded-lg border border-white/10 bg-[#111114] p-3">
                <p className="text-[10px] font-medium uppercase tracking-widest text-gold">
                  Core Mandates
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    ...coreMandates,
                    ...operationsAiLinks,
                    ...jurisdictionLinks,
                    ...authorityBrandLinks,
                  ].map((item) => (
                    <Link
                      className="block rounded px-2 py-1.5 text-xs text-zinc-200 hover:bg-white/5 hover:text-gold-light"
                      key={item.to}
                      onClick={closeAll}
                      to={item.to}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {topNavLinks.map((item) => (
              <Link
                className="border-t border-white/5 py-2.5 transition-colors hover:text-gold-light"
                key={item.to}
                onClick={closeAll}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
