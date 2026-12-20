import { useQuery } from "@tanstack/react-query";
import { monarchOffices } from "@/components/monarch-data";
import {
  boardroomFaqs,
  monarchBrand,
  practiceAreas,
  researchBriefings,
  researchCompact,
} from "@/components/monarch-igaming-data";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export type SiteSettingsRecord = {
  brandName: string;
  email: string;
  tagline: string;
  logoUrl: string;
  offices: Array<{ city: string; address: string }>;
  seoTitle: string;
  seoDescription: string;
};

export type PageSectionRecord = {
  id: string;
  route: string;
  section_key: string;
  title: string;
  content: Record<string, unknown>;
  sort_order: number;
  is_visible: boolean;
  updated_at: string;
};

export type ResearchPostRecord = {
  id: string;
  title: string;
  slug: string;
  category: string;
  region: string;
  summary: string;
  body: string;
  cover_url: string | null;
  read_time: string;
  published_at: string;
  is_published: boolean;
};

export const defaultSiteSettings: SiteSettingsRecord = {
  brandName: monarchBrand.name,
  email: monarchBrand.email,
  tagline: monarchBrand.tagline,
  logoUrl: "",
  offices: monarchOffices.map((o) => ({ city: o.city, address: o.address })),
  seoTitle: "The Monarch Advisors | iGaming Consultancy, Regulation & Systems",
  seoDescription:
    "Independent iGaming advisory for operators, investors, and growth teams across UKGC, Ontario AGCO, and Brazil SPA/MF with 0% vendor kickbacks.",
};

export function useSiteSettings() {
  return useQuery({
    queryKey: ["cms", "site_settings"],
    enabled: isSupabaseConfigured,
    staleTime: 60_000,
    initialData: defaultSiteSettings,
    initialDataUpdatedAt: 0,
    queryFn: async () => {
      if (!supabase) return defaultSiteSettings;
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "global")
        .maybeSingle();
      if (error || !data?.value) return defaultSiteSettings;
      return {
        ...defaultSiteSettings,
        ...(data.value as Partial<SiteSettingsRecord>),
      };
    },
  });
}

export function usePageSections(route: string) {
  return useQuery({
    queryKey: ["cms", "page_sections", route],
    enabled: isSupabaseConfigured,
    staleTime: 60_000,
    initialData: [] as PageSectionRecord[],
    initialDataUpdatedAt: 0,
    queryFn: async () => {
      if (!supabase) return [] as PageSectionRecord[];
      const { data, error } = await supabase
        .from("page_sections")
        .select("*")
        .eq("route", route)
        .order("sort_order", { ascending: true });
      if (error || !data) return [] as PageSectionRecord[];
      return data as PageSectionRecord[];
    },
  });
}

export function usePageSectionContent<T extends Record<string, unknown>>(
  route: string,
  sectionKey: string,
  fallback: T,
): { data: T; isVisible: boolean } {
  const { data: sections } = usePageSections(route);
  if (!sections || sections.length === 0) {
    return { data: fallback, isVisible: true };
  }
  const match = sections.find((s) => s.section_key === sectionKey);
  if (!match) {
    return { data: fallback, isVisible: true };
  }
  return {
    data: { ...fallback, ...(match.content as Partial<T>) },
    isVisible: match.is_visible,
  };
}

export function useResearchPosts() {
  return useQuery({
    queryKey: ["cms", "research_posts"],
    enabled: isSupabaseConfigured,
    staleTime: 60_000,
    initialData: [] as ResearchPostRecord[],
    initialDataUpdatedAt: 0,
    queryFn: async () => {
      if (!supabase) return [] as ResearchPostRecord[];
      const { data, error } = await supabase
        .from("research_posts")
        .select("*")
        .eq("is_published", true)
        .order("published_at", { ascending: false });
      if (error || !data) return [] as ResearchPostRecord[];
      return data as ResearchPostRecord[];
    },
  });
}

export async function submitInquiry(payload: {
  inquiry_type: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
}) {
  if (!supabase) return { ok: true, localOnly: true };
  const { error } = await supabase.from("inquiries").insert([payload]);
  if (error) throw error;
  return { ok: true, localOnly: false };
}

export async function submitNewsletterSubscriber(email: string) {
  if (!supabase) return { ok: true, localOnly: true };
  const { error } = await supabase
    .from("newsletter_subscribers")
    .upsert([{ email }], { onConflict: "email" });
  if (error) throw error;
  return { ok: true, localOnly: false };
}

export async function seedInitialCmsData() {
  if (!supabase) throw new Error("Supabase is not configured.");

  const { error: settingsErr } = await supabase.from("site_settings").upsert(
    [
      {
        key: "global",
        value: defaultSiteSettings,
      },
    ],
    { onConflict: "key" },
  );
  if (settingsErr) throw settingsErr;

  const initialSections = [
    {
      route: "/",
      section_key: "hero",
      title: "Hero Section",
      sort_order: 1,
      is_visible: true,
      content: {
        eyebrow: "iGaming · Regulation · Growth · AI · Systems",
        headlinePrefix: "iGaming Consultancy for",
        headlineAccent: "Operators, Investors & Growth Teams",
        description:
          "The Monarch Advisors is an independent iGaming advisory delivering strategy, operations, product, data, and regulatory intelligence—vendor-neutral counsel across UKGC, Ontario AGCO, and Brazil SPA/MF with 0% supplier kickbacks.",
        primaryCtaLabel: "Book Strategy Call",
        secondaryCtaLabel: "Explore Solutions",
        heroImageUrl: "",
      },
    },
    {
      route: "/",
      section_key: "practices",
      title: "Six Core Practice Areas",
      sort_order: 2,
      is_visible: true,
      content: {
        eyebrow: "03 · Advisory Overview",
        heading: "iGaming Consulting Across Six Core Practice Areas",
        items: practiceAreas,
      },
    },
    {
      route: "/",
      section_key: "faq",
      title: "Boardroom Intelligence FAQ",
      sort_order: 9,
      is_visible: true,
      content: {
        eyebrow: "Regulatory & Practical Intelligence",
        heading: "The Boardroom Intelligence FAQ",
        items: boardroomFaqs,
      },
    },
    {
      route: "/",
      section_key: "final_cta",
      title: "Confidential Boardroom Engagement CTA",
      sort_order: 10,
      is_visible: true,
      content: {
        eyebrow: "Confidential Boardroom Engagement",
        heading: "Initiate Executive Advisory Liaison",
        description:
          "Protect your balance sheet, audit cashier leakages, and secure platform sovereignty. Connect directly with The Monarch Advisors under strict bilateral NDA.",
      },
    },
  ];

  const { error: sectionsErr } = await supabase
    .from("page_sections")
    .upsert(initialSections, { onConflict: "route,section_key" });
  if (sectionsErr) throw sectionsErr;

  const initialPosts = [
    ...researchBriefings.map((b, i) => ({
      title: b.title,
      slug: `brief-${i + 1}-${b.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      category: b.category,
      region: b.title.includes("Brazil") ? "LATAM" : "GLOBAL",
      summary: b.summary,
      body: b.summary,
      read_time: b.readTime,
      published_at: "2026-04-18",
      is_published: true,
    })),
    ...researchCompact.map((b, i) => ({
      title: b.title,
      slug: `compact-${i + 1}-${b.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      category: b.category,
      region: "GLOBAL",
      summary:
        "Operational dossier detailing retention controls, aggregator latency benchmarks, and fraud prevention infrastructure.",
      body: "Operational dossier detailing retention controls, aggregator latency benchmarks, and fraud prevention infrastructure.",
      read_time: "5 min read",
      published_at: "2026-03-11",
      is_published: true,
    })),
  ];

  const { error: postsErr } = await supabase
    .from("research_posts")
    .upsert(initialPosts, { onConflict: "slug" });
  if (postsErr) throw postsErr;
}
