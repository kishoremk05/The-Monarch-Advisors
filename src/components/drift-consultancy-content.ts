export const brandInfo = {
  name: "The Monarch Advisors",
  shortName: "Monarch",
  email: "advisory@monarchadvisors.com",
  phone: "+1 (212) 555-0194",
  tagline: "Independent strategy & executive counsel for defining moments.",
  videoUrl: "/videos/monarch-ethos.mp4",
} as const;

export const navigationItems = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Contact", to: "/contact" },
] as const;

export const advisoryServices = [
  {
    number: "01",
    title: "Corporate & Growth Strategy",
    description:
      "Get clear on where to compete, how to allocate capital, and how to move from ambition to an actionable multi-year plan.",
    deliverables: [
      "Market & competitive landscape synthesis",
      "Portfolio prioritization & capital allocation",
      "3-to-5-year strategic roadmap",
    ],
    idealFor: "Founders and CEOs preparing for a new growth chapter or market expansion.",
  },
  {
    number: "02",
    title: "M&A & Capital Advisory",
    description:
      "Evaluate strategic acquisitions, divestitures, and partnerships with disciplined diligence and clear post-close integration plans.",
    deliverables: [
      "Commercial & strategic due diligence",
      "Synergy modeling & integration blueprint",
      "Board & investor narrative framing",
    ],
    idealFor: "Leadership teams and sponsors navigating high-stakes transactions.",
  },
  {
    number: "03",
    title: "Operating Model & Change",
    description:
      "Bring structure, leadership cadence, and operating choices into alignment so a new strategic direction takes hold.",
    deliverables: [
      "Organizational design & decision rights",
      "Executive operating rhythm & KPIs",
      "Cross-functional transformation rollout",
    ],
    idealFor: "Scaling enterprises outgrowing informal coordination.",
  },
  {
    number: "04",
    title: "Board & Executive Counsel",
    description:
      "Independent, confidential sounding board for chief executives and boards facing inflection points, succession, or governance shifts.",
    deliverables: [
      "Quarterly board strategy workshops",
      "CEO & C-suite decision counsel",
      "Stakeholder & investor alignment",
    ],
    idealFor: "Chairs, boards, and executives needing unvarnished perspective.",
  },
] as const;

export const engagementModels = [
  {
    number: "01",
    name: "Strategy Sprint",
    duration: "4 – 6 Weeks",
    summary:
      "A focused, partner-led engagement to resolve a single high-consequence strategic question or market entry decision.",
    highlights: [
      "Dedicated senior advisory team",
      "Rapid stakeholder & market synthesis",
      "Board-ready decision memo & action plan",
    ],
  },
  {
    number: "02",
    name: "Transformation Mandate",
    duration: "3 – 6 Months",
    summary:
      "End-to-end partnership from strategic framing through operating model redesign and early execution governance.",
    highlights: [
      "Embedded workstreams with leadership",
      "Weekly executive steering cadence",
      "Measurable milestone & capability transfer",
    ],
  },
  {
    number: "03",
    name: "Executive Retainer",
    duration: "Ongoing",
    summary:
      "Continuous, confidential counsel for CEOs and boards navigating evolving market conditions, M&A, and governance.",
    highlights: [
      "Direct access to senior partners",
      "Pre-board & investor prep sessions",
      "Priority mobilization for urgent mandates",
    ],
  },
] as const;

export const approachSteps = [
  {
    number: "01",
    title: "Listen closely",
    description:
      "We start with your context, your leadership dynamics, and the exact decision that needs to be made.",
  },
  {
    number: "02",
    title: "Find the signal",
    description:
      "Together we surface what truly drives value, challenge comfortable assumptions, and make trade-offs visible.",
  },
  {
    number: "03",
    title: "Choose a direction",
    description:
      "We shape a practical, conviction-led path that your executive team can understand, champion, and own.",
  },
  {
    number: "04",
    title: "Move with intent",
    description:
      "We stay close as execution begins, helping translate strategic intent into disciplined, steady progress.",
  },
] as const;

export const videoSectionMetrics = [
  { value: "$14B+", label: "Enterprise value advised across mandates" },
  { value: "40+", label: "Executive teams & boards counseled" },
  { value: "12", label: "Global markets across North America, Europe & APAC" },
] as const;

export const selectedMandates = [
  {
    id: "nordic-industrial",
    sector: "Industrial & Climate Tech",
    client: "European Clean-Grid Manufacturer",
    title: "Repositioning a legacy industrial leader for grid-scale decarbonization",
    summary:
      "Restructured a 4-business-unit portfolio, exited low-margin lines, and defined a €450M commercial expansion across Northern Europe.",
    outcome: "+34% EBITDA margin expansion over 18 months",
    timeframe: "5 Months",
  },
  {
    id: "meridian-fintech",
    sector: "Financial Services",
    client: "Institutional Payments Platform",
    title: "Cross-border M&A diligence and post-merger operating blueprint",
    summary:
      "Led commercial diligence on two regional clearing acquisitions and designed a unified product, compliance, and leadership structure.",
    outcome: "$280M transaction closed with 100% key talent retention",
    timeframe: "10 Weeks",
  },
  {
    id: "aurelia-health",
    sector: "Healthcare & Life Sciences",
    client: "Specialty Diagnostics Network",
    title: "Multi-market growth strategy and clinical operating model redesign",
    summary:
      "Built the 5-year expansion thesis across 14 metropolitan regions and aligned clinical, commercial, and capital plans for Series D.",
    outcome: "2.4x enterprise valuation growth at Series D",
    timeframe: "4 Months",
  },
  {
    id: "kestrel-enterprise",
    sector: "Enterprise Software",
    client: "Global Supply Chain SaaS",
    title: "Enterprise up-market pivot and pricing architecture overhaul",
    summary:
      "Shifted go-to-market focus from mid-market to Fortune 500 accounts, introducing value-based enterprise licensing.",
    outcome: "+62% net-new enterprise ARR in two quarters",
    timeframe: "8 Weeks",
  },
  {
    id: "solis-consumer",
    sector: "Consumer & Luxury",
    client: "Heritage Hospitality Group",
    title: "Capital allocation and brand portfolio rationalization",
    summary:
      "Assessed 22 properties and flagship concepts, establishing a clear capital reinvestment framework for the family board.",
    outcome: "$95M capital unlocked for flagship renovations",
    timeframe: "3 Months",
  },
  {
    id: "veridian-energy",
    sector: "Industrial & Climate Tech",
    client: "Maritime Logistics & Fuel Consortium",
    title: "Joint-venture governance and commercial launch strategy",
    summary:
      "Structured governance, commercial off-take agreements, and executive operating cadence for a 3-party infrastructure consortium.",
    outcome: "Unanimous board sign-off across all 3 partners",
    timeframe: "12 Weeks",
  },
] as const;

export const goodFitMoments = [
  "Your next stage of growth demands a sharper strategic thesis.",
  "Competing priorities are diluting capital and executive attention.",
  "A major transaction or integration requires steady, independent hands.",
  "Your leadership team needs shared ownership—not another slide deck.",
] as const;

export const clientPerspectives = [
  {
    quote:
      "The Monarch Advisors brought calm rigor to the most consequential decision in our company’s history. Within six weeks, our board and executive team were speaking the same language.",
    author: "Elena Rostova",
    role: "Chief Executive Officer, Meridian Clearing",
  },
  {
    quote:
      "Unlike traditional firms that hand over a binder and disappear, Monarch stayed in the room until our new operating cadence was genuinely working.",
    author: "Marcus Vance",
    role: "Managing Partner, Northstar Industrial Holdings",
  },
  {
    quote:
      "Their counsel during our Series D and multi-region expansion gave investors immediate confidence in both our numbers and our leadership depth.",
    author: "Dr. Priya Nair",
    role: "Founder & Chair, Aurelia Diagnostics",
  },
] as const;

export const leadershipTeam = [
  {
    name: "Julian Thorne",
    role: "Managing Partner",
    focus: "Corporate Strategy, Board Counsel & Capital Allocation",
    bio: "Former strategy partner with two decades advising Fortune 500 boards and founder-led enterprises across New York and London.",
  },
  {
    name: "Claire Beaumont",
    role: "Senior Partner, M&A & Transformation",
    focus: "Cross-Border M&A, Commercial Diligence & Integration",
    bio: "Led over 35 strategic acquisitions and post-merger integrations across industrial, financial, and enterprise technology sectors.",
  },
  {
    name: "Henrik Lindqvist",
    role: "Partner, Operating Models",
    focus: "Organizational Design, Governance & Executive Cadence",
    bio: "Specializes in helping high-growth organizations transition from founder-centric execution to resilient institutional scale.",
  },
] as const;

export const firmPrinciples = [
  {
    number: "01",
    title: "Senior-led, always",
    description:
      "Every mandate is led directly by partners who have sat in the seat—never delegated to junior templates.",
  },
  {
    number: "02",
    title: "Candor over consensus",
    description:
      "We give you the unvarnished truth about trade-offs, market realities, and organizational readiness.",
  },
  {
    number: "03",
    title: "Built to transfer",
    description:
      "Our goal is not permanent dependency. We leave your team with clearer conviction and stronger decision habits.",
  },
] as const;

export const officeLocations = [
  {
    city: "New York",
    address: "450 Lexington Avenue, Suite 2800",
    region: "New York, NY 10017",
  },
  {
    city: "London",
    address: "22 Bishopsgate, Level 34",
    region: "London EC2N 4BQ, UK",
  },
  {
    city: "Singapore",
    address: "10 Marina Boulevard, Tower 2",
    region: "Singapore 018983",
  },
] as const;

export const commonQuestions = [
  {
    question: "How do we get started with The Monarch Advisors?",
    answer:
      "Begin with a confidential 30-minute conversation with a Managing Partner. We’ll listen to the decision or inflection point in front of you, share an initial perspective, and determine whether a focused engagement makes sense.",
  },
  {
    question: "Who do you typically work with?",
    answer:
      "We advise CEOs, founders, boards of directors, and private equity sponsors at companies navigating meaningful transitions—from $50M growth-stage leaders to global enterprises.",
  },
  {
    question: "Is your work limited to strategy recommendations?",
    answer:
      "No. While clarity of direction comes first, we stay engaged through operating model design, board alignment, and the critical first 90 days of execution.",
  },
  {
    question: "How long does a typical engagement take?",
    answer:
      "Strategy sprints typically run 4 to 6 weeks, while broader transformation or M&A integration mandates span 3 to 6 months. Scope and cadence are agreed upfront before work begins.",
  },
  {
    question: "How do you handle confidentiality and conflicts?",
    answer:
      "We maintain strict client confidentiality under mutual NDA and never advise direct competitors on overlapping strategic mandates simultaneously.",
  },
] as const;
