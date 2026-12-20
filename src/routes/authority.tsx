import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, ExternalLink, Search, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { EditableSection } from "@/admin/editable-section";
import { MonarchPageShell } from "@/components/monarch-page-shell";
import { usePageSectionContent } from "@/hooks/use-cms";

export const Route = createFileRoute("/authority")({
  head: () => ({
    meta: [
      { title: "Principal Authority & Institutional Practice — The Monarch Advisors" },
      {
        name: "description",
        content:
          "12+ years C-level iGaming operations pedigree, 27+ open-access dossiers, 40+ system audits, and 0.00% vendor kickbacks.",
      },
    ],
  }),
  component: AuthorityPage,
});

const heroDefaults = {
  eyebrow: "PRINCIPAL PRACTICE · EXECUTIVE ADVISORY · INDEPENDENT RESEARCH",
  headline: "THE MONARCH ADVISORS",
  roleTitle: "Independent iGaming & Strategic Systems Advisory",
  roleSubtitle: "C-Level Operations, Growth, Regulatory & Architecture Command",
  bio: "The Monarch Advisors is an independent institutional advisory led by former COO and CMO executives with over 12 years of direct P&L command across regulated iGaming, sportsbook, fintech, and high-growth digital platforms. We unite commercial strategy, cashier orchestration, PAM decoupling, and applied AI intelligence with zero supplier kickbacks.",
  primaryCta: "View Research",
  secondaryCta: "Request a Strategic Consultation",
  portraitUrl: "/monarch-icon.png",
};

const coreDisciplines = [
  {
    title: "Growth & GTM",
    desc: "Affiliate unit economics, regulated acquisition, and CAC payback discipline.",
    to: "/igaming-consultant",
  },
  {
    title: "Product & CRM",
    desc: "Active-session holdout gating, bonus arbitrage suppression, and VIP retention.",
    to: "/crm-lifecycle",
  },
  {
    title: "Commercial Operations",
    desc: "Fractional COO/CMO command, vendor governance, and board P&L roadmaps.",
    to: "/fractional-cmo-coo",
  },
  {
    title: "Market Intelligence",
    desc: "Primary-source licensing & tax modeling across UKGC, AGCO, and LatAm.",
    to: "/markets",
  },
  {
    title: "Data & AI",
    desc: "Predictive risk telemetry, edge fraud controls, and sovereign data lakes.",
    to: "/decision-ai",
  },
  {
    title: "Executive Strategy",
    desc: "STO exit architecture lifting enterprise valuation from 6x to 10x–12x.",
    to: "/sto-framework",
  },
];

const entityRecord = [
  { label: "INSTITUTION", value: "The Monarch Advisors" },
  { label: "PRACTICE LEAD", value: "Principal Advisory Board · Former COO / CMO" },
  { label: "GOVERNANCE", value: "Independent · 0.00% Vendor Kickbacks" },
  { label: "EXECUTIVE SCOPE", value: "PAM Decoupling, Cashier Cascades, M&A & STO Exit" },
  { label: "PRIMARY MARKETS", value: "United Kingdom (UKGC) · Ontario (AGCO) · EU · LatAm" },
  { label: "VERIFICATION", value: "Bilateral NDA & Primary-Source Corpus", to: "/methodology" },
];

const careerLedger = [
  {
    period: "2022 – PRESENT",
    role: "Managing Principal & Lead Systems Architect",
    entity: "The Monarch Advisors",
    location: "New York · London · Singapore",
    scope: "Fractional C-Suite · M&A Due Diligence · Sovereign PAM",
    summary:
      "Lead partner-level engagements for Tier-1 iGaming operators, private equity funds, and multi-jurisdiction growth teams—architecting PAM decoupling roadmaps, cashier failovers, and exit readiness.",
    responsibilities: [
      "Direct C-level advisory across UKGC, Ontario AGCO, and European regulated portfolios.",
      "Buy-side and sell-side technical, ledger, and contract lock-in due diligence.",
      "Board-level P&L recovery, royalty elimination, and STO valuation modeling.",
    ],
    achievements: [
      "Delivered $2.5M+ annualized PAM royalty savings via strangler-fig decoupling.",
      "Achieved +15% to +21% deposit authorization lift through localized cashier cascades.",
      "Published 27+ open-access regulatory dossiers and quantitative unit-economic briefs.",
    ],
  },
  {
    period: "2017 – 2022",
    role: "Chief Operating Officer & Chief Marketing Officer",
    entity: "Multi-Jurisdiction Regulated Operator Group",
    location: "London · Malta · Toronto",
    scope: "Full P&L Command · 140+ Staff · €80M+ Annual GGR",
    summary:
      "Directed end-to-end commercial, product, payments, compliance, and marketing operations across sportsbook and casino verticals in European and North American markets.",
    responsibilities: [
      "Owned multi-million Euro marketing, affiliate, and VIP retention budgets.",
      "Negotiated enterprise PAM, sportsbook feed, and PSP acquiring agreements.",
      "Built cross-functional BI telemetry and automated responsible-gaming controls.",
    ],
    achievements: [
      "Reduced promotional bonus leakage by 28% using universal 5%–10% holdout cohorts.",
      "Scaled M6 VIP retention by +34% while lowering CAC payback to 3.1 months.",
      "Led zero-downtime wallet migration reducing core latency from 2.5s to 45ms.",
    ],
  },
  {
    period: "2014 – 2017",
    role: "VP of Growth, Affiliates & Lifecycle CRM",
    entity: "Digital Gaming & Fintech Platform",
    location: "London · Gibraltar",
    scope: "Acquisition · CPA/Rev-Share · Retention Engineering",
    summary:
      "Scaled regulated user acquisition and built segmented lifecycle CRM engines across high-velocity casino and sportsbook cohorts.",
    responsibilities: [
      "Structured hybrid CPA/Rev-Share affiliate partnerships across Tier-1 publishers.",
      "Designed real-time bonus gating and anti-arbitrage segmentation rules.",
      "Aligned SEO, paid media, and localized landing funnels with compliance mandates.",
    ],
    achievements: [
      "Grew net-new FTDs by 2.4x while maintaining strict net gaming revenue (NGR) margins.",
      "Eliminated syndicate bonus abuse across 14 localized European checkout funnels.",
      "Established automated cohort LTV forecasting integrated into weekly finance reviews.",
    ],
  },
  {
    period: "2012 – 2014",
    role: "Head of Product Strategy & Payments",
    entity: "Enterprise Commerce & Gaming Systems",
    location: "Tel Aviv · London",
    scope: "Checkout UX · PSP Routing · Core Architecture",
    summary:
      "Architected high-availability checkout flows, KYC verification pipelines, and multi-currency settlement reporting.",
    responsibilities: [
      "Managed PSP integrations, chargeback controls, and local banking rails.",
      "Led product discovery for mobile-first cashier and onboarding flows.",
      "Coordinated regulatory audit readiness and ISO-aligned ledger logging.",
    ],
    achievements: [
      "Cut KYC onboarding drop-off by 19% through progressive risk-based verification.",
      "Launched automated multi-acquirer failover across 3D-Secure and instant bank rails.",
      "Standardized transaction telemetry for real-time reconciliation.",
    ],
  },
];

const advisoryOutcomes = [
  {
    tag: "Advisory Mandate · Platform Architecture",
    metric: "$2.5M+ Annualized Royalty Savings",
    title: "Tier-1 Multi-Jurisdiction PAM Decoupling",
    desc: "Executed strangler-fig migration off legacy white-label PAM, eliminating 5.5% variable GGR royalties.",
    to: "/advisory/pam-decoupling",
  },
  {
    tag: "Advisory Mandate · Payments & Risk",
    metric: "+15% to +21% Authorization Lift",
    title: "Sub-400ms Multi-Acquirer Cashier Cascade",
    desc: "Engineered localized Pix, Interac, and OpenBanking failover routing with instant KYC orchestration.",
    to: "/igaming-platform",
  },
  {
    tag: "Advisory Mandate · Retention & CRM",
    metric: "-28% Promotional Bonus Leakage",
    title: "Active-Session Holdout CRM Gating",
    desc: "Replaced blanket reload blasts with 5%–10% universal holdouts, boosting M6 VIP retention by +34%.",
    to: "/crm-lifecycle",
  },
  {
    tag: "Advisory Mandate · M&A Due Diligence",
    metric: "10x–12x Target EV/EBITDA Exit",
    title: "Sovereign IP & Ledger Readiness",
    desc: "Audited codebases, rev-share encumbrances, and data warehouses to lift valuation ceilings past 6x.",
    to: "/sto-framework",
  },
];

const architectureNodes = [
  {
    num: "01",
    title: "Executive Leadership",
    linkLabel: "Fractional C-Suite",
    to: "/fractional-cmo-coo",
    subtitle: "Board & P&L Governance",
    tags: "Capital Allocation · Vendor Neutrality",
  },
  {
    num: "02",
    title: "Marketing & Growth",
    linkLabel: "Consulting",
    to: "/igaming-consultant",
    subtitle: "Regulated Acquisition",
    tags: "Affiliate Math · CAC Payback",
  },
  {
    num: "03",
    title: "Product & CRM",
    linkLabel: "CRM Lifecycle",
    to: "/crm-lifecycle",
    subtitle: "Holdout-Gated Retention",
    tags: "Session Gating · VIP LTV",
  },
  {
    num: "04",
    title: "Commercial Strategy",
    linkLabel: "STO Framework",
    to: "/sto-framework",
    subtitle: "Exit Multiple Expansion",
    tags: "Unit Economics · M&A Readiness",
  },
  {
    num: "05",
    title: "Data & Intelligence",
    linkLabel: "Markets Matrix",
    to: "/markets",
    subtitle: "Primary-Source Telemetry",
    tags: "Tax Modeling · Statutory Tracking",
  },
  {
    num: "06",
    title: "Applied AI Systems",
    linkLabel: "Decision AI",
    to: "/decision-ai",
    subtitle: "Predictive Risk & Edge",
    tags: "Fraud Scoring · Telemetry",
  },
];

const systemsPillars = [
  {
    eyebrow: "PILLAR I · CORE LEDGERS",
    title: "PAM Decoupling & Sovereign Wallets",
    p1: "Deconstruct monolithic white-label dependencies without halting live player liquidity or cashier uptime.",
    p2: "Transition from 3%–8% variable GGR vendor taxes to modular, auditable core IP.",
    tags: ["Reclaim 3%–8% GGR Royalty", "Strangler-Fig Pattern"],
    to: "/advisory/pam-decoupling",
  },
  {
    eyebrow: "PILLAR II · PAYMENTS & RISK",
    title: "Cascading Cashier Orchestration",
    p1: "Single-acquirer setups silently lose 15%–25% of high-intent deposits at checkout.",
    p2: "Sub-400ms multi-acquirer failover and localized rails recover net gaming revenue immediately.",
    tags: ["<400ms Failover", "+15% to +21% Approval"],
    to: "/igaming-platform",
  },
  {
    eyebrow: "PILLAR III · LIFECYCLE ENGINE",
    title: "Holdout-Gated CRM Discipline",
    p1: "Passive bonus blasts inflate top-line GGR while eroding net cash contribution and attracting syndicates.",
    p2: "Universal holdout cohorts prove incremental NGR before promotional capital is deployed.",
    tags: ["-28% Bonus Leakage", "+34% M6 VIP Retention"],
    to: "/crm-lifecycle",
  },
  {
    eyebrow: "PILLAR IV · UNIT ECONOMICS",
    title: "STO Valuation & Exit Architecture",
    p1: "Institutional buyers discount turnkey resellers at 6x EBITDA due to non-transferable platform risk.",
    p2: "Sovereign data warehouses and clean rev-share ledgers command 10x–12x exit multiples.",
    tags: ["+480bps EBITDA", "10x–12x Exit Target"],
    to: "/sto-framework",
  },
];

const featuredBrief = {
  eyebrow: "FEATURED RESEARCH · TECHNICAL COMPLIANCE",
  title: "Brazil iGaming Compliance & MP 1.394/2026 Statutory Reversal",
  summary:
    "Primary-source analysis of Brazil's SPA/MF regulatory architecture (Pix, CPF eKYC) and the federal MP 1.394/2026 suspension, detailing capital preservation and player-balance refund protocols.",
  meta: "The Monarch Research · 8 min read",
  to: "/markets/brazil",
};

const stackedBriefs = [
  {
    eyebrow: "AI & RISK TELEMETRY · 2026",
    title: "Decision AI & Predictive Fraud Scoring in High-Velocity Cashiers",
    summary:
      "How sub-100ms behavioral telemetry suppresses bonus arbitrage and multi-accounting without adding KYC friction.",
    meta: "Monarch Systems · 5 min read",
    to: "/decision-ai",
  },
  {
    eyebrow: "PLATFORM STRATEGY · 2026",
    title: "Deconstructing Turnkey PAM Lock-Ins: The 2026 Operator Blueprint",
    summary:
      "Comparative breakdown of monolithic rev-share stacks vs. headless frontends and sovereign data warehouses.",
    meta: "Monarch Architecture · 6 min read",
    to: "/advisory/pam-decoupling",
  },
  {
    eyebrow: "MARKET DOSSIER · ONTARIO AGCO",
    title: "Ontario AGCO / iGO Commercial Operating Standards & Unit Economics",
    summary:
      "Modeling the ~20% AGGR revenue share, $100k CAD registration fee, and ring-fenced liquidity rules.",
    meta: "Monarch Markets · 7 min read",
    to: "/markets/ontario",
  },
];

const referencePillars = [
  {
    eyebrow: "ADVISORY PILLAR",
    title: "iGaming Consultant & Board Counsel",
    to: "/igaming-consultant",
  },
  {
    eyebrow: "EXECUTIVE MANDATE",
    title: "Fractional CMO & COO Leadership",
    to: "/fractional-cmo-coo",
  },
  {
    eyebrow: "SYSTEMS ARCHITECTURE",
    title: "PAM Decoupling & Royalty Elimination",
    to: "/advisory/pam-decoupling",
  },
  { eyebrow: "EXIT FRAMEWORK", title: "STO Exit Architecture (10x–12x)", to: "/sto-framework" },
  { eyebrow: "UNIT ECONOMICS", title: "GGR-to-NGR Leakage & M&A Audits", to: "/unit-economics" },
  {
    eyebrow: "CORE INFRASTRUCTURE",
    title: "Headless Frontends & Cashier Cascades",
    to: "/igaming-platform",
  },
  {
    eyebrow: "AI & TELEMETRY",
    title: "Decision AI & Predictive Risk Controls",
    to: "/decision-ai",
  },
  {
    eyebrow: "RETENTION ENGINE",
    title: "Holdout-Gated CRM & Lifecycle Systems",
    to: "/crm-lifecycle",
  },
  {
    eyebrow: "EVIDENCE STANDARDS",
    title: "Quantitative Formulas & Methodology",
    to: "/methodology",
  },
  { eyebrow: "MARKET MATRIX", title: "Global Regulatory & Tax Intelligence", to: "/markets" },
  { eyebrow: "MARKET DOSSIER", title: "Ontario AGCO / iGO Compliance", to: "/markets/ontario" },
  { eyebrow: "MARKET DOSSIER", title: "Brazil SPA/MF & MP 1.394/2026", to: "/markets/brazil" },
  { eyebrow: "KNOWLEDGE GRAPH", title: "Complete Intelligence Map", to: "/intelligence-map" },
];

const credentialGroups = [
  {
    title: "Executive & Business Development",
    desc: "Board-level strategy, corporate finance, and multi-jurisdiction P&L governance.",
    items: [
      {
        name: "Executive Strategy & M&A Valuation Modeling",
        meta: "Institutional Capital & Advisory Practice · Verified",
        to: "/sto-framework",
      },
      {
        name: "Commercial Operations & Cross-Border Structuring",
        meta: "12+ Years C-Level Command · UK / EU / North America",
        to: "/fractional-cmo-coo",
      },
      {
        name: "Affiliate & Partner Commercial Deal Engineering",
        meta: "CPA / Rev-Share / Hybrid Governance · Audited",
        to: "/igaming-consultant",
      },
    ],
  },
  {
    title: "Artificial Intelligence & Risk Telemetry",
    desc: "Applied machine learning for real-time fraud detection, CRM gating, and player protection.",
    items: [
      {
        name: "Predictive Fraud & Bonus Arbitrage Suppression",
        meta: "Decision AI Systems · Sub-100ms Scoring",
        to: "/decision-ai",
      },
      {
        name: "Active-Session Holdout Experimentation (MBU)",
        meta: "Incremental NGR & LTV Calibration",
        to: "/crm-lifecycle",
      },
      {
        name: "Automated Responsible Gaming & Affordability Triggers",
        meta: "UKGC LCCP SR 3.4.4 Aligned",
        to: "/markets",
      },
    ],
  },
  {
    title: "Data, Analytics & Regulated Systems",
    desc: "Sovereign data warehouses, payment orchestration, and statutory reporting.",
    items: [
      {
        name: "Strangler-Fig PAM Decoupling & Ledger Sovereignty",
        meta: "Zero-Downtime Wallet Cutover · 2.5s → 45ms",
        to: "/advisory/pam-decoupling",
      },
      {
        name: "Multi-Acquirer Cashier Failover Architecture",
        meta: "Pix / Interac / OpenBanking · <400ms Routing",
        to: "/igaming-platform",
      },
      {
        name: "EU AMLR (Reg. 2024/1624) & CDD Threshold Readiness",
        meta: "Statutory Compliance Corpus · 2026–2027",
        to: "/methodology",
      },
    ],
  },
  {
    title: "Professional Development & Sector Leadership",
    desc: "Independent open-access research, primary-source verification, and zero-conflict ethics.",
    items: [
      {
        name: "27+ Open-Access Regulatory & Architecture Dossiers",
        meta: "Primary-Source Verified · 2026 Corpus",
        to: "/research",
      },
      {
        name: "40+ Institutional System & Vendor Contract Audits",
        meta: "Buy-Side & Operator-Side Mandates",
        to: "/unit-economics",
      },
      {
        name: "100% Vendor-Neutral Pledge (0.00% Reseller Rebates)",
        meta: "Bilateral NDA Governance Standard",
        to: "/methodology",
      },
    ],
  },
];

const authorityFaqs = [
  {
    q: "What differentiates The Monarch Advisors from turnkey consultants or agencies?",
    a: "Turnkey consultants and marketing agencies often earn undisclosed finder's fees or reseller rebates from PAM vendors. The Monarch Advisors operates with 0.00% vendor kickbacks under bilateral NDA, aligning exclusively with your EBITDA, IP ownership, and exit multiple.",
  },
  {
    q: "How do you execute PAM decoupling without disrupting live player revenue?",
    a: "We apply a strangler-fig architecture: first decoupling the frontend, bonus engine, and data warehouse while keeping the legacy core ledger intact, then routing new player cohorts and wallet transactions onto sovereign infrastructure with zero downtime.",
  },
  {
    q: "What does a 7-Day P&L & Tech Diagnostic Audit deliver?",
    a: "Within seven days, we audit your PAM royalty contracts, payment authorization waterfalls, and CRM promotional leakage, delivering a board-ready EBITDA recovery roadmap with exact annualized dollar savings.",
  },
  {
    q: "Which regulated jurisdictions are covered in your primary-source intelligence?",
    a: "We maintain primary-source statutory tracking across the United Kingdom (UKGC), Ontario (AGCO/iGO), Brazil (SPA/MF & MP 1.394/2026), Netherlands (KSA), New Jersey (DGE), Romania, and EU AMLR/AMLD6 frameworks.",
  },
  {
    q: "How do you work with Private Equity and M&A acquirers?",
    a: "We conduct independent buy-side and sell-side technical due diligence—verifying software IP rights, rev-share encumbrances, database hygiene, cohort durability, and realistic post-acquisition integration timelines.",
  },
  {
    q: "How are engagements structured commercially?",
    a: "Mandates range from fixed-scope 7-day diagnostic sprints and 7-week market intelligence dossiers to 12-month Fractional COO/CMO retainers, all governed by mutual bilateral NDA.",
  },
];

function AuthorityPage() {
  const { data: heroCopy, isVisible: heroVisible } = usePageSectionContent(
    "/authority",
    "hero",
    heroDefaults,
  );
  const { data: entityCopy, isVisible: entityVisible } = usePageSectionContent(
    "/authority",
    "entity_summary",
    {
      eyebrow: "EXECUTIVE PROFILE & INSTITUTIONAL ENTITY",
      headline: "Executive Background, Advisory Practice & Applied AI Research",
      paragraph1:
        "The Monarch Advisors operates as an independent, partner-led advisory bridging the gap between boardroom capital allocation and underlying iGaming software architecture. Rather than delegating strategy to junior analysts, every mandate is led directly by former C-suite operators with live experience running multi-million Euro sportsbooks, casinos, and localized cashier operations.",
    },
  );
  const { data: careerCopy, isVisible: careerVisible } = usePageSectionContent(
    "/authority",
    "career_ledger",
    {
      eyebrow: "VERIFIED CAREER HISTORY · 2012 – PRESENT",
      headline: "Executive Experience & Operational Track Record",
      subtitle:
        "Documented leadership mandates spanning operator P&L command, cashier engineering, and private equity due diligence.",
    },
  );
  const { data: archCopy, isVisible: archVisible } = usePageSectionContent(
    "/authority",
    "competency_architecture",
    {
      eyebrow: "MULTIDISCIPLINARY SYSTEMS MODEL",
      headline: "Operating Intersection: Marketing, Product, Data, AI & Strategy",
      description:
        "Modern iGaming economics fail when marketing, cashier infrastructure, and compliance operate in silos. Our synthesis architecture couples every functional layer directly to net enterprise value.",
    },
  );
  const { data: researchCopy, isVisible: researchVisible } = usePageSectionContent(
    "/authority",
    "selected_research",
    {
      eyebrow: "ORIGINAL ANALYSIS · LINKED TO PUBLICATION CORPUS",
      headline: "Selected Research & Publications",
    },
  );
  const { data: credCopy, isVisible: credVisible } = usePageSectionContent(
    "/authority",
    "credentials",
    {
      eyebrow: "VERIFIED CREDENTIALS & CONTINUING EDUCATION",
      headline: "Professional Credentials & Accreditations",
      description:
        "Institutional domain capabilities spanning executive governance, applied AI telemetry, and multi-jurisdiction compliance.",
    },
  );
  const { data: govCopy, isVisible: govVisible } = usePageSectionContent(
    "/authority",
    "governance",
    {
      eyebrow: "EDITORIAL GOVERNANCE & DISCLOSURES",
      headline: "Ownership Transparency, Methodology & Conflict-of-Interest Policy",
    },
  );
  const { data: faqCopy, isVisible: faqVisible } = usePageSectionContent("/authority", "faq", {
    eyebrow: "REFERENCE QUESTIONS",
    headline: "Frequently Asked Questions",
    items: authorityFaqs,
  });
  const { data: bottomCtaCopy, isVisible: bottomCtaVisible } = usePageSectionContent(
    "/authority",
    "bottom_cta",
    {
      eyebrow: "CONFIDENTIAL EXECUTIVE ADVISORY",
      headline: "Advisory Inquiries & Technology Due Diligence",
      description:
        "Initiate a confidential boardroom briefing under bilateral NDA to audit PAM royalties, optimize cashier authorization, or prepare for institutional exit.",
      ctaLabel: "Request Consultation",
      email: "advisory@monarchadvisors.com",
    },
  );
  const [expandedEarlyRoles, setExpandedEarlyRoles] = useState(false);
  const [faqQuery, setFaqQuery] = useState("");
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  const activeFaqs =
    Array.isArray(faqCopy.items) && faqCopy.items.length > 0 ? faqCopy.items : authorityFaqs;
  const filteredFaqs = activeFaqs.filter(
    (item) =>
      item.q.toLowerCase().includes(faqQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(faqQuery.toLowerCase()),
  );

  function toggleFaq(idx: number) {
    setOpenFaqs((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  }

  return (
    <MonarchPageShell>
      {/* SECTION 1: Hero & Core Executive Disciplines */}
      <EditableSection
        defaultContent={heroDefaults}
        isVisible={heroVisible}
        route="/authority"
        sectionKey="hero"
        title="Authority Hero & Bio"
      >
        <section className="border-b border-border-subtle/70 bg-obsidian py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            {/* Breadcrumb & Status Bar */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <Link className="hover:text-gold-light" to="/">
                  Home
                </Link>
                <span>/</span>
                <span className="text-gold-light">Authority &amp; Principal Practice</span>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                THE MONARCH ADVISORS · EXECUTIVE AUTHORITY · 0.00% VENDOR KICKBACKS
              </p>
            </div>

            {/* 3-Column Hero Grid */}
            <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-12 xl:grid-cols-[32fr_43fr_25fr]">
              {/* Left: Crest / Portrait Card */}
              <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-xl border border-gold/30 bg-[#111114] p-6 sm:min-h-[380px]">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-gold/10 via-[#0d0d11] to-[#09090B] p-10">
                  <img
                    alt="The Monarch Advisors Institutional Crest"
                    className="h-44 w-44 object-contain opacity-90 drop-shadow-[0_0_28px_rgba(212,175,55,0.28)]"
                    src={heroCopy.portraitUrl || "/monarch-icon.png"}
                  />
                </div>
                <div className="relative z-10 border-t border-white/10 pt-4">
                  <p className="font-serif text-lg font-medium tracking-wide text-zinc-100">
                    THE MONARCH ADVISORS
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                    PRINCIPAL SYSTEMS &amp; STRATEGY
                  </p>
                </div>
              </div>

              {/* Center: Identity & Bio */}
              <div className="flex flex-col justify-between py-1">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                    {heroCopy.eyebrow}
                  </p>
                  <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-zinc-100 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.05]">
                    {heroCopy.headline}
                  </h1>
                  <p className="mt-3 text-lg font-medium text-gold-light">{heroCopy.roleTitle}</p>
                  <p className="mt-1 text-sm text-zinc-400">{heroCopy.roleSubtitle}</p>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {heroCopy.bio}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <a
                    className="btn-gold-gradient inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian shadow-lg shadow-gold/10 transition-transform hover:-translate-y-0.5"
                    href="#selected-research"
                  >
                    <span>{heroCopy.primaryCta}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <Link
                    className="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-100 transition-colors hover:border-gold hover:text-gold-light"
                    to="/contact"
                  >
                    <span>{heroCopy.secondaryCta}</span>
                  </Link>
                </div>
              </div>

              {/* Right: Executive Profile Ledger */}
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-200">
                      EXECUTIVE PROFILE
                    </span>
                    <span className="inline-flex items-center gap-1 rounded border border-gold/30 bg-gold/10 px-2 py-0.5 font-mono text-[10px] text-gold-light">
                      <ShieldCheck className="h-3 w-3" /> Verified
                    </span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {[
                      { label: "TENURE", val: "12+ Years", sub: "International C-level execution" },
                      {
                        label: "COMMAND",
                        val: "Former GM / COO / CMO",
                        sub: "Commercial & technical leadership",
                      },
                      {
                        label: "AUDITS",
                        val: "40+ System Audits",
                        sub: "PAM, cashier & M&A due diligence",
                      },
                      {
                        label: "GOVERNANCE",
                        val: "0.00% Kickbacks",
                        sub: "Strict bilateral NDA neutrality",
                      },
                    ].map((row) => (
                      <div
                        className="border-b border-white/5 pb-3 last:border-0 last:pb-0"
                        key={row.label}
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                          {row.label}
                        </p>
                        <p className="mt-0.5 font-serif text-base font-medium text-gold-light">
                          {row.val}
                        </p>
                        <p className="text-xs text-zinc-400">{row.sub}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px]">
                  <Link className="text-gold-light hover:underline" to="/methodology">
                    Standards
                  </Link>
                  <Link className="text-zinc-400 hover:text-gold-light" to="/contact">
                    Secure Line →
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Strip: 6 Core Executive Disciplines */}
            <div className="mt-14 border-t border-white/10 pt-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                  CORE EXECUTIVE DISCIPLINES
                </p>
                <Link
                  className="font-mono text-xs text-zinc-400 transition-colors hover:text-gold-light"
                  to="/intelligence-map"
                >
                  Knowledge Graph Directory →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
                {coreDisciplines.map((d) => (
                  <Link
                    className="group rounded-lg border border-white/10 bg-[#111114] p-4 transition-colors hover:border-gold/40"
                    key={d.title}
                    to={d.to}
                  >
                    <h2 className="text-sm font-semibold text-zinc-100 group-hover:text-gold-light">
                      {d.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{d.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </EditableSection>

      {/* SECTION 2: Executive Entity Summary */}
      <EditableSection
        defaultContent={{
          eyebrow: "EXECUTIVE PROFILE & INSTITUTIONAL ENTITY",
          headline: "Executive Background, Advisory Practice & Applied AI Research",
          paragraph1: entityCopy.paragraph1,
        }}
        isVisible={entityVisible}
        route="/authority"
        sectionKey="entity_summary"
        title="Executive Entity Summary"
      >
        <section
          className="border-b border-border-subtle/70 bg-charcoal py-16 lg:py-20"
          id="executive-entity-summary"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                {entityCopy.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100">
                {entityCopy.headline}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {entityCopy.paragraph1}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Our proprietary methodologies—including the{" "}
                <Link className="text-gold-light underline underline-offset-4" to="/sto-framework">
                  STO Exit Framework
                </Link>{" "}
                and{" "}
                <Link
                  className="text-gold-light underline underline-offset-4"
                  to="/advisory/pam-decoupling"
                >
                  Strangler-Fig PAM Decoupling
                </Link>
                —are built to reclaim 10%–50% value leakage and position operators for 10x–12x
                institutional valuations.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111114] lg:col-span-5">
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0d0d11] px-5 py-3.5 font-mono text-[11px]">
                <span className="font-bold uppercase tracking-[0.16em] text-zinc-200">
                  CANONICAL ENTITY RECORD
                </span>
                <span className="text-zinc-500">Organization · Advisory</span>
              </div>
              <div className="divide-y divide-white/10">
                {entityRecord.map((row) => (
                  <div
                    className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:justify-between sm:gap-4"
                    key={row.label}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      {row.label}
                    </span>
                    {row.to ? (
                      <Link
                        className="text-xs font-medium text-gold-light hover:underline sm:text-right"
                        to={row.to}
                      >
                        {row.value} →
                      </Link>
                    ) : (
                      <span className="text-xs font-medium text-zinc-200 sm:text-right">
                        {row.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </EditableSection>

      {/* SECTION 3: Career Ledger & Representative Outcomes */}
      <EditableSection
        defaultContent={{
          eyebrow: careerCopy.eyebrow,
          headline: careerCopy.headline,
          subtitle: careerCopy.subtitle,
        }}
        isVisible={careerVisible}
        route="/authority"
        sectionKey="career_ledger"
        title="Career Ledger & Outcomes"
      >
        <section
          className="border-b border-border-subtle/70 bg-obsidian py-16 lg:py-20"
          id="career-ledger"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                  {careerCopy.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-zinc-100">
                  {careerCopy.headline}
                </h2>
                <p className="mt-2 text-sm text-zinc-400">{careerCopy.subtitle}</p>
              </div>
              <button
                className="w-fit rounded-lg border border-gold/40 bg-charcoal px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold-light transition-colors hover:border-gold"
                onClick={() => setExpandedEarlyRoles((prev) => !prev)}
                type="button"
              >
                {expandedEarlyRoles ? "COLLAPSE EARLY ROLES" : "VIEW FULL EXPERIENCE"}
              </button>
            </div>

            <div className="divide-y divide-white/10">
              {careerLedger.map((item, index) => {
                const isEarly = index >= 2;
                const showDetails = !isEarly || expandedEarlyRoles;
                return (
                  <div
                    className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-8"
                    key={item.period}
                  >
                    <div className="lg:col-span-4">
                      <p className="font-mono text-xs font-bold tracking-wider text-gold">
                        {item.period}
                      </p>
                      <h3 className="mt-2 font-serif text-xl font-medium text-zinc-100">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-zinc-300">{item.entity}</p>
                      <p className="mt-0.5 text-xs text-zinc-500">{item.location}</p>
                      <p className="mt-3 inline-block rounded border border-white/10 bg-[#111114] px-2.5 py-1 font-mono text-[10px] text-zinc-300">
                        {item.scope}
                      </p>
                    </div>

                    <div className="lg:col-span-8">
                      <p className="text-sm leading-relaxed text-zinc-300">{item.summary}</p>
                      {showDetails && (
                        <div className="mt-5 grid grid-cols-1 gap-6 border-t border-white/10 pt-5 md:grid-cols-2">
                          <div>
                            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
                              PRIMARY RESPONSIBILITIES
                            </h4>
                            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-400">
                              {item.responsibilities.map((r) => (
                                <li className="flex gap-2" key={r}>
                                  <span className="text-gold">•</span>
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light">
                              DOCUMENTED ACHIEVEMENTS
                            </h4>
                            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-300">
                              {item.achievements.map((a) => (
                                <li className="flex gap-2" key={a}>
                                  <span className="text-gold">✓</span>
                                  <span>{a}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4">
              <button
                className="rounded-lg border border-white/15 bg-[#111114] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-300 transition-colors hover:border-gold/40 hover:text-gold-light"
                onClick={() => setExpandedEarlyRoles((prev) => !prev)}
                type="button"
              >
                {expandedEarlyRoles
                  ? "HIDE DETAILED RESPONSIBILITIES FOR 2012–2017 ROLES"
                  : "EXPAND DETAILED RESPONSIBILITIES FOR 2012–2017 ROLES"}
              </button>
            </div>

            {/* Representative Advisory Outcomes */}
            <div className="mt-16 border-t border-white/10 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                    THE MONARCH ADVISORS ENGAGEMENTS · ATTRIBUTABLE SCOPE
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-zinc-100">
                    Representative Advisory &amp; Technical Due Diligence Outcomes
                  </h3>
                </div>
                <Link
                  className="font-mono text-xs text-gold-light hover:underline"
                  to="/methodology"
                >
                  ADVISORY METHODOLOGY →
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {advisoryOutcomes.map((o) => (
                  <Link
                    className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-6 transition-colors hover:border-gold/40"
                    key={o.title}
                    to={o.to}
                  >
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        {o.tag}
                      </p>
                      <p className="mt-3 font-serif text-xl font-medium text-gold-light">
                        {o.metric}
                      </p>
                      <h4 className="mt-2 text-sm font-semibold text-zinc-100 group-hover:text-gold-light">
                        {o.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">{o.desc}</p>
                    </div>
                    <span className="mt-4 font-mono text-[11px] text-gold">Inspect Mandate →</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </EditableSection>

      {/* SECTION 4: Competency Architecture & Systems Blueprints */}
      <EditableSection
        defaultContent={{
          eyebrow: archCopy.eyebrow,
          headline: archCopy.headline,
          description: archCopy.description,
        }}
        isVisible={archVisible}
        route="/authority"
        sectionKey="competency_architecture"
        title="Competency Architecture"
      >
        <section
          className="border-b border-border-subtle/70 bg-charcoal py-16 lg:py-20"
          id="competency-architecture"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                {archCopy.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-zinc-100">
                {archCopy.headline}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{archCopy.description}</p>
            </div>

            <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-[#111114]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0d0d11] px-6 py-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                    OPERATING MODEL SYNTHESIS
                  </p>
                  <p className="text-sm font-medium text-zinc-200">
                    Cross-Disciplinary Operating Architecture
                  </p>
                </div>
                <Link
                  className="rounded border border-gold/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-gold-light hover:bg-gold/10"
                  to="/intelligence-map"
                >
                  ARCHITECTURE DIAGRAM
                </Link>
              </div>

              <div className="grid grid-cols-1 divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* Left SVG Hub-and-Spoke Diagram */}
                <div className="flex flex-col justify-between p-6 lg:col-span-7">
                  <svg
                    aria-label="Operating Model Synthesis Diagram"
                    className="mx-auto h-auto w-full max-w-[580px]"
                    viewBox="0 0 640 420"
                  >
                    <defs>
                      <radialGradient id="monarchCoreGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <circle cx="320" cy="210" fill="url(#monarchCoreGlow)" r="150" />
                    {(
                      [
                        { x: 120, y: 80 },
                        { x: 520, y: 80 },
                        { x: 80, y: 210 },
                        { x: 560, y: 210 },
                        { x: 120, y: 340 },
                        { x: 520, y: 340 },
                      ] as const
                    ).map(({ x, y }, i) => {
                      const node = architectureNodes[i];
                      return (
                        <g key={i}>
                          <line
                            stroke="rgba(212,175,55,0.35)"
                            strokeDasharray="4 4"
                            strokeWidth="1.5"
                            x1="320"
                            x2={x}
                            y1="210"
                            y2={y}
                          />
                          <rect
                            fill="#09090B"
                            height="48"
                            rx="8"
                            stroke="rgba(212,175,55,0.45)"
                            width="136"
                            x={x - 68}
                            y={y - 24}
                          />
                          <text
                            fill="#E2C275"
                            fontFamily="monospace"
                            fontSize="10"
                            fontWeight="bold"
                            textAnchor="middle"
                            x={x}
                            y={y - 4}
                          >
                            NODE 0{i + 1}
                          </text>
                          <text
                            fill="#F4F4F5"
                            fontFamily="sans-serif"
                            fontSize="11"
                            textAnchor="middle"
                            x={x}
                            y={y + 13}
                          >
                            {node?.title ?? ""}
                          </text>
                        </g>
                      );
                    })}
                    <circle
                      cx="320"
                      cy="210"
                      fill="#121216"
                      r="72"
                      stroke="#D4AF37"
                      strokeWidth="2"
                    />
                    <text
                      fill="#D4AF37"
                      fontFamily="monospace"
                      fontSize="10"
                      fontWeight="bold"
                      textAnchor="middle"
                      x="320"
                      y="196"
                    >
                      SYNTHESIS CORE
                    </text>
                    <text
                      fill="#FFFFFF"
                      fontFamily="serif"
                      fontSize="13"
                      fontWeight="600"
                      textAnchor="middle"
                      x="320"
                      y="215"
                    >
                      P&amp;L &amp; Enterprise
                    </text>
                    <text
                      fill="#E2C275"
                      fontFamily="serif"
                      fontSize="13"
                      fontWeight="600"
                      textAnchor="middle"
                      x="320"
                      y="233"
                    >
                      Value Creation
                    </text>
                  </svg>
                  <p className="mt-4 border-t border-white/10 pt-3 text-xs text-zinc-400">
                    <strong className="text-zinc-200">Structural Note:</strong> All six nodes feed
                    directly into EBITDA retention and sovereign IP valuation multiples.
                  </p>
                </div>

                {/* Right Numbered List */}
                <div className="divide-y divide-white/10 lg:col-span-5">
                  {architectureNodes.map((n) => (
                    <div className="p-5" key={n.num}>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-zinc-100">
                          <span className="mr-2 font-mono text-xs text-gold">{n.num}</span>
                          {n.title}
                        </h3>
                        <Link
                          className="font-mono text-[11px] text-gold-light hover:underline"
                          to={n.to}
                        >
                          {n.linkLabel} →
                        </Link>
                      </div>
                      <p className="mt-1 text-xs font-medium text-zinc-300">{n.subtitle}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-zinc-500">{n.tags}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0d0d11] px-6 py-3 font-mono text-[10px] text-zinc-500">
                <span>Model: Conceptual Systems Map · Qualitative Functional Coupling</span>
                <span>Attribution: The Monarch Advisors Architecture Group</span>
              </div>
            </div>

            {/* Published Systems Blueprints */}
            <div className="mt-14">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                PUBLISHED SYSTEMS BLUEPRINTS
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-zinc-100">
                Deconstructing Monoliths into Sovereign Systems
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {systemsPillars.map((p) => (
                  <Link
                    className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-6 transition-colors hover:border-gold/40"
                    key={p.eyebrow}
                    to={p.to}
                  >
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                        {p.eyebrow}
                      </p>
                      <h4 className="mt-2 font-serif text-lg font-medium text-zinc-100 group-hover:text-gold-light">
                        {p.title}
                      </h4>
                      <p className="mt-3 text-xs leading-relaxed text-zinc-400">{p.p1}</p>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">{p.p2}</p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                      {p.tags.map((t) => (
                        <span
                          className="rounded border border-gold/30 bg-gold/10 px-2 py-0.5 font-mono text-[10px] text-gold-light"
                          key={t}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </EditableSection>

      {/* SECTION 5: Selected Research & Publications */}
      <EditableSection
        defaultContent={{
          eyebrow: researchCopy.eyebrow,
          headline: researchCopy.headline,
        }}
        isVisible={researchVisible}
        route="/authority"
        sectionKey="selected_research"
        title="Selected Research & Publications"
      >
        <section
          className="border-b border-border-subtle/70 bg-obsidian py-16 lg:py-20"
          id="selected-research"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                  {researchCopy.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-zinc-100">
                  {researchCopy.headline}
                </h2>
              </div>
              <Link className="font-mono text-xs text-gold-light hover:underline" to="/research">
                Complete Research Library (13+ Briefs) →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left 7 Cols: Featured + Stacked */}
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-xl border border-gold/35 bg-[#111114] p-7">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                    {featuredBrief.eyebrow}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-zinc-100">
                    {featuredBrief.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {featuredBrief.summary}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <span className="font-mono text-zinc-400">{featuredBrief.meta}</span>
                    <Link
                      className="font-semibold text-gold-light hover:underline"
                      to={featuredBrief.to}
                    >
                      Read Publication →
                    </Link>
                  </div>
                </div>

                <div className="space-y-4">
                  {stackedBriefs.map((b) => (
                    <div
                      className="rounded-xl border border-white/10 bg-[#111114] p-6 transition-colors hover:border-gold/30"
                      key={b.title}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">
                        {b.eyebrow}
                      </p>
                      <h3 className="mt-2 font-serif text-lg font-medium text-zinc-100">
                        {b.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">{b.summary}</p>
                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                        <span className="font-mono text-zinc-500">{b.meta}</span>
                        <Link className="text-gold-light hover:underline" to={b.to}>
                          Read →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: 13 Reference Pillars */}
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111114] lg:col-span-5">
                <div className="border-b border-white/10 bg-[#0d0d11] px-5 py-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                    CORE TECHNICAL FRAMEWORKS &amp; REGULATORY DOSSIERS
                  </p>
                </div>
                <div className="divide-y divide-white/10">
                  {referencePillars.map((item) => (
                    <Link
                      className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.03]"
                      key={item.title}
                      to={item.to}
                    >
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                          {item.eyebrow}
                        </p>
                        <h4 className="mt-0.5 text-sm font-medium text-zinc-200 group-hover:text-gold-light">
                          {item.title}
                        </h4>
                      </div>
                      <span className="font-mono text-xs text-gold">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </EditableSection>

      {/* SECTION 6: Professional Credentials & Accreditations */}
      <EditableSection
        defaultContent={{
          eyebrow: credCopy.eyebrow,
          headline: credCopy.headline,
          description: credCopy.description,
        }}
        isVisible={credVisible}
        route="/authority"
        sectionKey="credentials"
        title="Credentials & Accreditations"
      >
        <section
          className="border-b border-border-subtle/70 bg-charcoal py-16 lg:py-20"
          id="certifications"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                {credCopy.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-zinc-100">
                {credCopy.headline}
              </h2>
              <p className="mt-2 text-sm text-zinc-400">{credCopy.description}</p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
              {credentialGroups.map((group) => (
                <div
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#111114]"
                  key={group.title}
                >
                  <div className="border-b border-white/10 bg-[#0d0d11] p-6">
                    <h3 className="font-serif text-xl font-medium text-zinc-100">{group.title}</h3>
                    <p className="mt-1 text-xs text-zinc-400">{group.desc}</p>
                  </div>
                  <div className="divide-y divide-white/10">
                    {group.items.map((item) => (
                      <div
                        className="flex items-center justify-between gap-4 px-6 py-4"
                        key={item.name}
                      >
                        <div>
                          <p className="text-sm font-medium text-zinc-200">{item.name}</p>
                          <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{item.meta}</p>
                        </div>
                        <Link
                          className="inline-flex shrink-0 items-center gap-1 rounded border border-gold/30 px-2.5 py-1 font-mono text-[10px] text-gold-light hover:bg-gold/10"
                          to={item.to}
                        >
                          <span>VERIFY</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col justify-between gap-6 rounded-xl border border-gold/30 bg-[#111114] p-7 sm:flex-row sm:items-center">
              <div className="max-w-3xl">
                <h3 className="font-serif text-lg font-medium text-zinc-100">
                  Institutional Education &amp; Credential Verification Standard
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  All advisory claims, statutory citations, and quantitative benchmarks published by
                  The Monarch Advisors follow strict primary-source verification and bilateral NDA
                  audit standards.
                </p>
              </div>
              <Link
                className="shrink-0 rounded-lg border border-gold/50 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-gold-light hover:bg-gold/10"
                to="/methodology"
              >
                VERIFY METHODOLOGY
              </Link>
            </div>
          </div>
        </section>
      </EditableSection>

      {/* SECTION 7: Governance & Disclosures */}
      <EditableSection
        defaultContent={{
          eyebrow: govCopy.eyebrow,
          headline: govCopy.headline,
        }}
        isVisible={govVisible}
        route="/authority"
        sectionKey="governance"
        title="Governance & Disclosures"
      >
        <section
          className="border-b border-border-subtle/70 bg-obsidian py-16 lg:py-20"
          id="governance-disclosures"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                  {govCopy.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-zinc-100">
                  {govCopy.headline}
                </h2>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <Link className="hover:text-gold-light" to="/methodology">
                  Methodology
                </Link>
                <span>/</span>
                <Link className="hover:text-gold-light" to="/about">
                  About
                </Link>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                  01 · OWNERSHIP &amp; ATTRIBUTION
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-zinc-100">
                  Independent Partner-Owned Practice
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  The Monarch Advisors is wholly independent with no outside software vendor
                  ownership, ensuring every architecture recommendation serves operator equity.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                  02 · CONFLICT OF INTEREST
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-zinc-100">
                  0.00% Vendor Kickbacks or Reseller Fees
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  We accept zero commissions, referral cuts, or affiliate rebates from PAM
                  providers, PSPs, or aggregators.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111114] p-6">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-gold">
                  03 · CORRECTIONS &amp; PRIMARY SOURCES
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-zinc-100">
                  Auditable Updates &amp; Public Corrections
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  Regulatory dossiers cite primary legislation and statutory notices directly.
                  Report corrections via{" "}
                  <a
                    className="text-gold-light underline"
                    href="mailto:advisory@monarchadvisors.com"
                  >
                    advisory@monarchadvisors.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </EditableSection>

      {/* SECTION 8: Interactive FAQ Console */}
      <EditableSection
        defaultContent={{
          eyebrow: faqCopy.eyebrow,
          headline: faqCopy.headline,
          items: authorityFaqs,
        }}
        isVisible={faqVisible}
        route="/authority"
        sectionKey="faq"
        title="Authority FAQ Console"
      >
        <section className="border-b border-border-subtle/70 bg-charcoal py-16 lg:py-20" id="faq">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                {faqCopy.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-zinc-100">
                {faqCopy.headline}
              </h2>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#111114] p-6 md:flex-row md:items-center">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
                  TECHNICAL Q&amp;A CONSOLE
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium text-zinc-100">
                  Query Resolution Matrix
                </h3>
                <p className="font-mono text-xs text-zinc-400">
                  {filteredFaqs.length} verified dossiers in active index
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                  <input
                    className="w-full rounded-lg border border-white/10 bg-[#09090B] py-2 pr-3 pl-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-gold focus:outline-none sm:w-52"
                    onChange={(e) => setFaqQuery(e.target.value)}
                    placeholder="Filter questions..."
                    type="text"
                    value={faqQuery}
                  />
                </div>
                <button
                  className="rounded-lg border border-gold/40 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-gold-light hover:bg-gold/10"
                  onClick={() => setOpenFaqs(authorityFaqs.map((_, i) => i))}
                  type="button"
                >
                  EXPAND ALL
                </button>
                <button
                  className="rounded-lg border border-white/10 px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-300 hover:border-white/25"
                  onClick={() => {
                    setFaqQuery("");
                    setOpenFaqs([0]);
                  }}
                  type="button"
                >
                  RESET
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {filteredFaqs.map((item, idx) => {
                const isOpen = openFaqs.includes(idx);
                return (
                  <div
                    className="overflow-hidden rounded-xl border border-white/10 bg-[#111114]"
                    key={item.q}
                  >
                    <button
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-white/[0.02]"
                      onClick={() => toggleFaq(idx)}
                      type="button"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-bold text-gold">0{idx + 1}</span>
                        <h4 className="font-serif text-base font-medium text-zinc-100">{item.q}</h4>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-gold transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/10 bg-[#0d0d11] px-6 py-4">
                        <span className="inline-block rounded border border-gold/30 bg-gold/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gold-light">
                          VERIFIED RESOLUTION
                        </span>
                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </EditableSection>

      {/* SECTION 9: Bottom Executive Advisory CTA */}
      <EditableSection
        defaultContent={{
          eyebrow: bottomCtaCopy.eyebrow,
          headline: bottomCtaCopy.headline,
          description: bottomCtaCopy.description,
          ctaLabel: bottomCtaCopy.ctaLabel,
          email: bottomCtaCopy.email,
        }}
        isVisible={bottomCtaVisible}
        route="/authority"
        sectionKey="bottom_cta"
        title="Executive Advisory CTA"
      >
        <section className="bg-obsidian py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-8 rounded-xl border border-gold/30 bg-[#111114] p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                  {bottomCtaCopy.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-zinc-100">
                  {bottomCtaCopy.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {bottomCtaCopy.description}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3.5">
                <Link
                  className="btn-gold-gradient inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian"
                  to="/contact"
                >
                  {bottomCtaCopy.ctaLabel} →
                </Link>
                <a
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-obsidian px-5 py-3 text-xs font-medium text-zinc-200 hover:border-gold/40 hover:text-gold-light"
                  href={`mailto:${bottomCtaCopy.email}`}
                >
                  {bottomCtaCopy.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </EditableSection>
    </MonarchPageShell>
  );
}
