export const monarchBrand = {
  name: "The Monarch Advisors",
  url: "https://the-monarch-advisors.vercel.app/",
  email: "advisory@monarchadvisors.com",
  tagline:
    "Independent iGaming advisory, technical due diligence, and primary-source regulatory intelligence.",
} as const;

export const navLinks = [
  { label: "Markets", to: "/markets" },
  { label: "Consulting", to: "/services" },
  { label: "Authority", to: "/about" },
  { label: "Intelligence", to: "/work" },
  { label: "Research", to: "/#research" },
] as const;

export const marginStages = [
  {
    short: "10% Turnkey",
    stage: "Monolithic Turnkey Baseline",
    metric: "10%",
    context: "Legacy white-label retained net yield after 3%–8% PAM tax",
    width: "40%",
  },
  {
    short: "14% Cashier",
    stage: "Multi-Acquirer Cashier Lift",
    metric: "14%",
    context: "+15% to +21% deposit authorization via localized failover rails",
    width: "56%",
  },
  {
    short: "18% CRM MBU",
    stage: "Holdout-Gated CRM (MBU)",
    metric: "18%",
    context: "-28% promotional bonus leakage via 5%–10% universal holdouts",
    width: "72%",
  },
  {
    short: "22% PAM Core",
    stage: "Decoupled Sovereign PAM",
    metric: "22%",
    context: "-62% PAM software overhead with 0% variable GGR royalty",
    width: "88%",
  },
  {
    short: "25% Sovereign",
    stage: "Sovereign Target Operating Net",
    metric: "25%",
    context: "Audited 18%–25% retained net cash yield · +480bps EBITDA",
    width: "100%",
  },
] as const;

export const heroPillars = [
  {
    title: "Growth & P&L",
    description: "Acquisition, CRM and retention with unit economics focus",
    to: "/services",
  },
  {
    title: "Payments & Risk",
    description: "Cashier orchestration, coverage and regulatory risk",
    to: "/work",
  },
  {
    title: "Regulation & Markets",
    description: "Market entry, licensing and ongoing compliance",
    to: "/markets",
  },
  {
    title: "M&A & Valuation",
    description: "Operational due diligence and exit value creation",
    to: "/services",
  },
] as const;

export const practiceAreas = [
  {
    number: "01",
    tag: "Fractional C-Suite",
    title: "Fractional CMO & COO Leadership",
    description:
      "Embedded remote C-suite command overseeing A–Z casino, sportsbook, and affiliate operations, lean team structuring, vendor governance, and quarterly board roadmaps.",
    cta: "Explore Fractional CMO & COO Leadership",
    to: "/services",
  },
  {
    number: "02",
    tag: "M&A & Private Equity",
    title: "M&A & Private Equity Due Diligence",
    description:
      "Independent buy-side and sell-side technical due diligence examining PAM systems, software IP rights, rev-share encumbrances, database hygiene, and cohort durability.",
    cta: "Inspect M&A & Technical Due Diligence",
    to: "/work",
  },
  {
    number: "03",
    tag: "Systems & PAM Design",
    title: "PAM Decoupling & Sovereign Systems",
    description:
      "Technical evaluation of monolithic PAM dependencies (cutting 3%–8% GGR royalties), headless frontend decoupling, sportsbook odds latency (<100ms), and independent data warehouses.",
    cta: "Read PAM Decoupling & Systems Guide",
    to: "/services",
  },
  {
    number: "04",
    tag: "Affiliate & Retention",
    title: "Growth, Affiliate & CRM Lifecycle",
    description:
      "High-margin affiliate deal structuring (CPA/Rev-Share/Hybrid), regulated-market SEO, and sub-second active-session CRM gating to separate genuine LTV from promotional waste.",
    cta: "Explore Growth, Affiliate & CRM Systems",
    to: "/services",
  },
  {
    number: "05",
    tag: "Cashier & Risk Controls",
    title: "Cashier Cascades & Risk Controls",
    description:
      "Multi-acquirer payment failover (<400ms), localized rails (Pix with instant CPF validation in Brazil, Interac in Ontario, OpenBanking in UK), KYC friction reduction, and chargeback controls.",
    cta: "Examine Cashier Cascades & Risk Controls",
    to: "/work",
  },
  {
    number: "06",
    tag: "Licensing & Intelligence",
    title: "Regulated Market Entry & Intelligence",
    description:
      "Jurisdictional licensing feasibility, tax modeling, and regulatory monitoring across UK (UKGC), Ontario (AGCO), Brazil (SPA/MF), Estonia (EMTA), Romania, and Curacao.",
    cta: "Browse Regulated Market Intelligence",
    to: "/markets",
  },
] as const;

export const roleScopes = [
  {
    id: "Boards",
    index: "01 / 06",
    eyebrow: "Enterprise Value & Exit Scale",
    title: "Deconstruct Core Operations to Maximize Valuation Multiples at Exit",
    description:
      "Transition portfolio operators from rigid white-label reseller models to sovereign, defensible IP entities. Stop 10%–50% value leakage and lift enterprise benchmarks from a 6x ceiling up to 10x–12x EV/EBITDA.",
    outcomeLabel: "Target Outcome",
    outcomeValue: "10x–12x EV/EBITDA Exit Target",
  },
  {
    id: "Officers",
    index: "02 / 06",
    eyebrow: "Executive Command",
    title: "Align Commercial P&L, Product Velocity & Vendor Governance",
    description:
      "Give CEOs, COOs, and CMOs an independent operating cadence that eliminates agency bloat, enforces affiliate ROI discipline, and ties every marketing dollar to net cash yield.",
    outcomeLabel: "Target Outcome",
    outcomeValue: "+480bps EBITDA Margin Recovery",
  },
  {
    id: "Investors",
    index: "03 / 06",
    eyebrow: "Buy-Side & Sponsor Diligence",
    title: "Verify Software IP, Contract Lock-In & Cohort Durability Pre-Close",
    description:
      "Forensic codebase, PAM contract, and payment-waterfall audits for PE and M&A buyers before capital is committed—uncovering hidden rev-share encumbrances and compliance exposure.",
    outcomeLabel: "Target Outcome",
    outcomeValue: "100% Source-Verified Diligence",
  },
  {
    id: "Operations",
    index: "04 / 06",
    eyebrow: "Cashier & Risk Efficiency",
    title: "Eliminate Single-Acquirer Drop-Offs & Bonus Syndicate Leakage",
    description:
      "Deploy <400ms cascading payment failover across localized rails and sub-second active-session CRM holdouts to protect gross margin without hurting genuine VIP retention.",
    outcomeLabel: "Target Outcome",
    outcomeValue: "+15% to +21% Deposit Approval Lift",
  },
  {
    id: "Directors",
    index: "05 / 06",
    eyebrow: "Market & Regulatory Strategy",
    title: "Navigate Statutory Tax Shifts & Licensing Frameworks",
    description:
      "Primary-source regulatory feasibility and unit-economic stress testing across UKGC, Ontario AGCO/iGO, Netherlands KSA, New Jersey DGE, and Brazil SPA/MF.",
    outcomeLabel: "Target Outcome",
    outcomeValue: "Zero Unmodeled Tax Exposure",
  },
  {
    id: "Builders",
    index: "06 / 06",
    eyebrow: "Sovereign Systems Engineering",
    title: "Decouple Monolithic PAM Stacks Without Downtime",
    description:
      "Strangler-fig migration blueprints for headless frontends, sub-100ms sportsbook odds pipelines, and owned data warehouses that end 3%–8% variable GGR royalties.",
    outcomeLabel: "Target Outcome",
    outcomeValue: "-62% PAM Software Overhead",
  },
] as const;

export const diagnosticRows = [
  {
    leak: "PAM Software Royalties",
    baseline: "3%–8% variable GGR tax + rigid vendor roadmap",
    target: "Headless frontend + decoupled modular core",
    impact: "-62% PAM overhead",
  },
  {
    leak: "Cashier Authorization",
    baseline: "Single-acquirer drop-offs & manual KYC friction",
    target: "<400ms cascading failover + localized rails",
    impact: "+15% to +21% deposit approval",
  },
  {
    leak: "CRM & Promo Spend",
    baseline: "Batch bonus blasts & syndicate arbitrage",
    target: "Sub-second active-session holdout gating",
    impact: "-28% bonus leakage",
  },
  {
    leak: "EBITDA & Exit Multiple",
    baseline: "10%–50% value leakage (6x EV/EBITDA ceiling)",
    target: "Audited IP, clean ledgers, high NGR conversion",
    impact: "+480bps EBITDA / 10x–12x exit",
  },
] as const;

export const engagementTracks = [
  {
    track: "7-Day P&L & Tech Diagnostic Audit",
    scope:
      "Forensic review of PAM royalty contracts, payment authorization waterfalls, and CRM bonus exposure with an actionable EBITDA recovery roadmap.",
    timeline: "7 Days",
    commercial: "Fixed diagnostic sprint under bilateral NDA",
  },
  {
    track: "Affiliate & GTM Training Sprint",
    scope:
      "4-part executive workshop covering market/legal triage, CPA/Rev-Share/Hybrid deal math, revenue forecasting, and CTR/A-B funnel optimization.",
    timeline: "4 Weeks (4–6 sessions)",
    commercial: "€1,500 one-time upfront",
  },
  {
    track: "Regulated Market Intelligence Dossier",
    scope:
      "Jurisdictional market sizing, licensing & tax roadmap (UKGC, AGCO, SPA/MF, EMTA, Romania, Curacao), competitor SWOT, and board deck.",
    timeline: "7 Weeks",
    commercial: "€3,000 (Basic) · €4,500 (Premium) · €10,000 (Exclusive) (50/50 split)",
  },
  {
    track: "Fractional Remote CMO / COO Retainer",
    scope:
      "Embedded C-level command across A–Z casino/sportsbook operations, affiliate outreach, SEO/acquisition, CRM gating, and M&A readiness.",
    timeline: "12 Months (Quarterly gates)",
    commercial: "From €5,000 / month upfront + negotiated equity / performance %",
  },
  {
    track: "Buy-Side M&A Due Diligence & Custom Builds",
    scope:
      "Institutional code, database ledger, and contract lock-in audits for PE funds, plus custom BI telemetry pipelines and interactive ROI widgets.",
    timeline: "2–12 Weeks (Project-scoped)",
    commercial: "Milestone-based EUR engagement under bilateral NDA",
  },
] as const;

export const caseBriefings = [
  {
    tag: "Retention · Audited Outcome",
    category: "CRM Optimization",
    metric: "+34% M6 VIP Retention",
    summary: "-28% promotional bonus leakage via sub-second holdout controls.",
    focus: "Bonus Arbitrage Suppression",
  },
  {
    tag: "Cashier · Audited Outcome",
    category: "Checkout Efficiency",
    metric: "+15% to +21% Approval Lift",
    summary: "Multi-acquirer cascading failover, Pix + CPF validation, and Interac routing.",
    focus: "LatAm Pix & Interac Routing",
  },
  {
    tag: "P&L Restructure · Audited Outcome",
    category: "Royalty Mitigation",
    metric: "$2.5M+ Annual Royalty Saved",
    summary: "Strangler-fig PAM decoupling eliminating 3%–8% variable GGR vendor taxes.",
    focus: "Vendor Royalty Elimination",
  },
  {
    tag: "Telemetry & BI · Audited Outcome",
    category: "Latency & Cutover",
    metric: "2.5s → 45ms Latency",
    summary:
      "Sub-100ms sportsbook/wallet pipelines, custom ROI widgets, and zero-downtime cutover.",
    focus: "Telemetry & Database Sovereignty",
  },
] as const;

export const jurisdictions = [
  {
    id: "ontario",
    name: "Ontario (AGCO / iGO)",
    status: "OPEN",
    taxSummary: "~20% AGGR (iGO Revenue Share) + $100k CAD/yr Fee",
    authority: "AGCO Registrar's Standards (Std. 2.05) · iGO Agreement",
    overview:
      "Open commercial iGaming market regulated by the AGCO under iGaming Ontario operating agreements (~20% AGGR revenue share, $100,000 CAD annual registration fee). Requires ring-fenced liquidity and prohibits broad public inducement advertising.",
    population: "15.6M",
    regime: "Active Commercial Market",
  },
  {
    id: "brazil",
    name: "Brazil (SPA / MF)",
    status: "PROHIBITED",
    taxSummary: "Prohibited (Prior 12% GGR Suspended)",
    authority: "Brazil DOU & Congresso Nacional (MP nº 1.394/2026)",
    overview:
      "Published in the Diário Oficial da União (25 Sep 2026), MP 1.394/2026 suspends commercial fixed-odds betting and online games, halts Law 14.790/2023 authorizations, and mandates player balance refunds. Congress extended validity by 60 days on 11 Nov 2026.",
    population: "215M",
    regime: "Federal Suspension (MP 1.394/2026)",
  },
  {
    id: "nj",
    name: "New Jersey (DGE)",
    status: "OPEN",
    taxSummary: "19.75% GGR (Eff. 1 Jul 2025)",
    authority: "NJ Division of Gaming Enforcement (FY 2026 Budget)",
    overview:
      "New Jersey unified online casino (previously 15%) and online sports betting (previously 13%) gross revenue tax rates at 19.75% effective 1 Jul 2025 under mature land-based partner skin requirements.",
    population: "9.3M",
    regime: "Unified State Licensing",
  },
  {
    id: "nl",
    name: "Netherlands (KSA)",
    status: "OPEN",
    taxSummary: "37.8% GGR (Eff. 1 Jan 2026) + 1.95% KSA Levy",
    authority: "Dutch Min. of Finance & Kansspelautoriteit (KSA)",
    overview:
      "Dutch kansspelbelasting reached 37.8% of GGR on 1 Jan 2026 (up from 34.2% in 2025), alongside a 1.95% KSA supervisory levy, strict deposit limits, and untargeted advertising bans.",
    population: "17.9M",
    regime: "High-Tax Regulated Market",
  },
  {
    id: "uk",
    name: "United Kingdom (UKGC)",
    status: "REGULATED",
    taxSummary: "40% RGD (Eff. 1 Apr 2026); 15% GBD (25% 1 Apr 2027)",
    authority: "HMRC & UK Gambling Commission (LCCP SR 3.4.4)",
    overview:
      "UK Remote Gaming Duty increased from 21% to 40% of GGY on 1 Apr 2026 (remote General Betting Duty moves from 15% to 25% on 1 Apr 2027, excluding UK horseracing). Includes £150/30-day vulnerability checks and £5/£2 slot stake caps.",
    population: "67.8M",
    regime: "Tier-1 Strict Compliance",
  },
] as const;

export const statutoryBriefs = [
  {
    tag: "STATUTORY REVERSAL · Brazil DOU & Congresso Nacional (MP nº 1.394/2026)",
    effective: "Effective 25 Sep 2026 · Extended 11 Nov 2026",
    title: "MP 1.394/2026 Fixed-Odds Prohibition & 60-Day Extension",
    summary:
      "Published in the Diário Oficial da União (25 Sep 2026), MP 1.394/2026 suspends commercial fixed-odds betting and online games, halts Law 14.790/2023 authorizations, and mandates player balance refunds.",
  },
  {
    tag: "FISCAL & COMPLIANCE · HMRC & UK Gambling Commission (LCCP SR 3.4.4)",
    effective: "Effective 28 Feb 2025 – 1 Apr 2026",
    title: "40% Remote Gaming Duty, £150 Checks & Slot Stake Limits",
    summary:
      "UK Remote Gaming Duty increased from 21% to 40% of GGY on 1 Apr 2026, alongside £150/30-day vulnerability checks and £5 (25+) / £2 (18–24) slot stake caps.",
  },
  {
    tag: "TAX RATE REVISION · Dutch Min. of Finance (KSA) & NJ DGE (FY 2026 Budget)",
    effective: "Effective 1 Jul 2025 & 1 Jan 2026",
    title: "Netherlands 37.8% GGR Tax & New Jersey 19.75% Unified Rate",
    summary:
      "Dutch kansspelbelasting reached 37.8% of GGR on 1 Jan 2026 (plus 1.95% KSA levy), while New Jersey unified online casino and sports betting taxes at 19.75%.",
  },
  {
    tag: "EU COMPLIANCE · EU Official Journal (Reg. 2024/1624 & Dir. 2024/1640)",
    effective: "Milestones 10 Jul 2026 & 10 Jul 2027",
    title: "EU AMLR Single Rulebook & Beneficial Ownership Deadlines",
    summary:
      "AMLD6 sets a 10 Jul 2026 transposition milestone for central beneficial ownership registers ahead of full AMLR €2,000 CDD standardization on 10 Jul 2027.",
  },
] as const;

export const sectorUnitModels = {
  Sportsbook: {
    hold: "7.2%",
    cac: "$28.4",
    ltv: "$412",
    payback: "3.1",
  },
  Casino: {
    hold: "3.9%",
    cac: "$42.0",
    ltv: "$585",
    payback: "3.8",
  },
} as const;

export const pipelineNodes = [
  {
    step: "01",
    name: "Market Framing",
    summary: "Assess total addressable NGR, local payment coverage, and competitive saturation.",
  },
  {
    step: "02",
    name: "Business Model",
    summary: "Evaluate B2C vs. B2B2C unit economics, affiliate mix, and capital efficiency.",
  },
  {
    step: "03",
    name: "Regulatory Review",
    summary: "Map statutory tax burdens, licensing timelines, and AML/KYC obligations.",
  },
  {
    step: "04",
    name: "Corporate Structure",
    summary: "Align holding IP ownership, ring-fenced banking, and cross-border governance.",
  },
  {
    step: "05",
    name: "P&L Modeling",
    summary:
      "Map gross-to-net conversion, promotional costs, processing fees, tax burdens, and sensitivity ranges.",
  },
  {
    step: "06",
    name: "Platform & Stack Audit",
    summary: "Inspect PAM lock-in clauses, GGR royalties, and headless decoupling feasibility.",
  },
  {
    step: "07",
    name: "Payments Architecture",
    summary: "Design multi-acquirer failover cascades (<400ms) and localized rail orchestration.",
  },
  {
    step: "08",
    name: "Lifecycle & Retention",
    summary: "Implement active-session CRM holdouts to eliminate promotional bonus leakage.",
  },
  {
    step: "09",
    name: "Acquisition Channels",
    summary: "Restructure CPA/Rev-Share/Hybrid affiliate agreements and regulated SEO funnels.",
  },
  {
    step: "10",
    name: "Operational Readiness",
    summary: "Establish lean C-suite operating cadence, risk desks, and vendor SLAs.",
  },
  {
    step: "11",
    name: "AI & Data Governance",
    summary: "Deploy owned data warehouses, real-time fraud scoring, and churn telemetry.",
  },
  {
    step: "12",
    name: "Enterprise Value",
    summary: "Consolidate clean IP and audited NGR conversion to target 10x–12x EV/EBITDA.",
  },
] as const;

export const researchBriefings = [
  {
    category: "Technical Compliance",
    title: "Brazil iGaming Compliance Starter: Key Takeaways from SPA/MF Requirements (2026)",
    summary:
      "Historical overview of Brazil's 2026 SPA/MF licensing rules (Pix, CPF eKYC, and audits) now superseded by the MP 1.394/2026 federal prohibition.",
    date: "April 18, 2026",
    readTime: "8 min read",
  },
  {
    category: "AI & Machine Learning",
    title: "Artificial Intelligence in Online Gambling Platforms",
    summary:
      "From player behavior analysis to fraud detection and marketing automation, AI systems are reshaping how gambling platforms operate.",
    date: "March 11, 2026",
    readTime: "4 min read",
  },
  {
    category: "Platform Strategy",
    title: "The 2026 Strategic Operator’s Guide: Best iGaming Platform Providers",
    summary:
      "From Monolithic Stacks to Elastic Ecosystems: How to Scale in the Age of Precision Regulation. A comparative breakdown of top providers for 2026.",
    date: "March 11, 2026",
    readTime: "6 min read",
  },
] as const;

export const researchCompact = [
  {
    category: "CRM & Lifecycle",
    date: "March 11, 2026",
    title: "Casino CRM Systems 101: Quick Wins for Mid-Market Player Retention",
  },
  {
    category: "Casino Infrastructure",
    date: "March 11, 2026",
    title: "Casino Game Aggregators Explained: The Hidden Infrastructure of Modern Online Casinos",
  },
  {
    category: "Risk & Payments",
    date: "March 11, 2026",
    title: "2026 Gambling Fraud Prevention: A Strategic Infrastructure Guide",
  },
] as const;

export const boardroomFaqs = [
  {
    question: "What defines The Monarch Advisors' scope compared to legacy consultants?",
    answer:
      "Unlike legacy marketing agencies, software resellers, or system-integrator entities, The Monarch Advisors is an end-to-end advisory led by experienced former operators (COO, CMO). We provide unbiased strategic planning, independent PAM contract auditing, localized checkout cashier designs, real-time retention optimization, and buy-side technical due diligence—with 0% vendor commission cuts.",
  },
  {
    question: "How does independent platform selection prevent costly SaaS vendor lock-ins?",
    answer:
      "We audit variable GGR royalty clauses (typically 3%–8%), IP ownership, and data portability upfront, designing strangler-fig decoupling architectures so you own your frontend, player ledger, and BI warehouse.",
  },
  {
    question: "What are the common payment checkout bottlenecks in markets like Brazil or Ontario?",
    answer:
      "Single-acquirer routing, unlocalized rail fallback, and synchronous KYC friction cause 15%–25% preventable deposit drop-offs. We engineer <400ms multi-acquirer cascades across Pix/CPF, Interac, and OpenBanking.",
  },
  {
    question: "How does active-session CRM gating solve marketing reload promotional waste?",
    answer:
      "Instead of batch bonus blasts that reward arbitrage syndicates, universal 5%–10% holdouts and sub-second session gating isolate genuine incremental LTV and cut bonus leakage by up to 28%.",
  },
  {
    question: "What does buy-side due diligence verify for private equity and M&A buyers?",
    answer:
      "We inspect source code ownership, database ledger integrity, PAM rev-share encumbrances, regulatory compliance exposure, and cohort net-cash durability prior to transaction close.",
  },
] as const;
