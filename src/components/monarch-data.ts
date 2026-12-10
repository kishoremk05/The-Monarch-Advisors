import heroArchImg from "@/assets/hero-arch.jpg";
import lightArchImg from "@/assets/light-arch.jpg";
import indFintechImg from "@/assets/ind-fintech.jpg";
import indHealthImg from "@/assets/ind-health.jpg";
import indEduImg from "@/assets/ind-edu.jpg";
import indRetailImg from "@/assets/ind-retail.jpg";
import indSaasImg from "@/assets/ind-saas.jpg";

export const monarchImages = {
  heroArch: heroArchImg,
  lightArch: lightArchImg,
  fintech: indFintechImg,
  healthcare: indHealthImg,
  education: indEduImg,
  retail: indRetailImg,
  saas: indSaasImg,
} as const;

export const headerNavLinks = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Industries", href: "/#industries" },
  { label: "Approach", href: "/#approach" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "About", href: "/about" },
] as const;

export const heroMetrics = [
  { value: "50+", label: "Projects Delivered" },
  { value: "8+", label: "Industry Expertise" },
  { value: "98%", label: "Client Satisfaction" },
] as const;

export const engagementHighlights = [
  {
    title: "Executive Advisory",
    description: "Senior-led strategic counsel aligned with board and C-suite priorities.",
  },
  {
    title: "Embedded Delivery",
    description: "Cross-functional teams working alongside your internal stakeholders.",
  },
  {
    title: "Measurable ROI",
    description: "Clear milestones, operational KPIs, and accountable execution.",
  },
] as const;

export const serviceOfferings = [
  {
    number: "01",
    title: "Business Strategy",
    description: "Market analysis, growth planning, and execution support.",
    tags: ["Market Entry", "Growth Modeling"],
    featured: false,
  },
  {
    number: "02",
    title: "Digital Transformation",
    description: "Modernize systems, automate workflows, and improve efficiency.",
    tags: ["Legacy Modernization", "Automation"],
    featured: true,
  },
  {
    number: "03",
    title: "Operations Advisory",
    description: "Optimize processes, reduce costs, and drive performance.",
    tags: ["Process Optimization", "Cost Reduction"],
    featured: false,
  },
  {
    number: "04",
    title: "Technology Consulting",
    description: "The right tech, architecture, and implementation for your goals.",
    tags: ["Cloud Architecture", "Systems Integration"],
    featured: false,
  },
] as const;

export const industryFeatured = {
  number: "01",
  title: "Finance & Fintech",
  description: "Automated reconciliation, compliance & core modernization",
  image: indFintechImg,
} as const;

export const industryCards = [
  {
    number: "02",
    title: "Healthcare",
    description: "Interoperable patient systems & clinical workflow automation",
    image: indHealthImg,
  },
  {
    number: "03",
    title: "Education",
    description: "Unified academic intelligence & digital learning platforms",
    image: indEduImg,
  },
  {
    number: "04",
    title: "Retail & Commerce",
    description: "Omnichannel commerce architecture & supply chain visibility",
    image: indRetailImg,
  },
  {
    number: "05",
    title: "SaaS & Technology",
    description: "Scalable cloud-native platforms & product engineering",
    image: indSaasImg,
  },
] as const;

export const approachPhases = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your goals and challenges.",
  },
  {
    number: "02",
    title: "Design",
    description: "Create a tailored, practical solution.",
  },
  {
    number: "03",
    title: "Implement",
    description: "Work alongside your team for a smooth rollout.",
  },
  {
    number: "04",
    title: "Scale",
    description: "Measure impact and drive long-term growth.",
  },
] as const;

export const featuredCaseStudy = {
  category: "Fintech",
  scope: "Enterprise",
  title: "Payment Operations Platform",
  description:
    "Re-architected a fragmented multi-currency settlement engine into an automated reconciliation platform, eliminating manual bottlenecks across 14 banking partners.",
  metrics: [
    { value: "70%", label: "Processing Time Reduced" },
    { value: "$42M+", label: "Daily Volume Reconciled" },
    { value: "99.98%", label: "Audit Accuracy" },
  ],
} as const;

export const secondaryCaseStudies = [
  {
    category: "Education",
    scope: "Global",
    title: "Academic Intelligence Platform",
    description:
      "Unified student lifecycle, course scheduling, and tuition payment operations into a single cloud-native system for a multi-campus institution.",
    metrics: [
      { value: "45%", label: "Admin Overhead Cut" },
      { value: "120K+", label: "Active Students" },
    ],
  },
  {
    category: "Retail & Commerce",
    scope: "Logistics",
    title: "Autonomous Supply Chain Core",
    description:
      "Deployed real-time inventory orchestration and predictive demand routing across 14 regional fulfillment hubs.",
    metrics: [
      { value: "3.2x", label: "Fulfillment Speed" },
      { value: "28%", label: "Holding Cost Saved" },
    ],
  },
] as const;

export const monarchOffices = [
  { city: "New York", address: "450 Madison Avenue, Suite 2400" },
  { city: "London", address: "18 Hanover Square, Mayfair" },
  { city: "Singapore", address: "10 Marina Boulevard, Tower 2" },
] as const;
