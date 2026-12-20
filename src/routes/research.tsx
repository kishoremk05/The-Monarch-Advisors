import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { researchBriefings, researchCompact } from "@/components/monarch-igaming-data";
import { MonarchPageHero, MonarchPageShell } from "@/components/monarch-page-shell";
import { submitInquiry, useResearchPosts } from "@/hooks/use-cms";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research Library & Market Intelligence — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Strategic insights, architectural deep dives, regulatory updates, and unit economics analysis from The Monarch Advisors.",
      },
    ],
  }),
  component: ResearchPage,
});

const allBriefs = [
  ...researchBriefings.map((b) => ({
    ...b,
    region: b.title.includes("Brazil") ? "LATAM" : "GLOBAL",
  })),
  ...researchCompact.map((b) => ({
    category: b.category,
    title: b.title,
    summary:
      "Operational dossier detailing retention controls, aggregator latency benchmarks, and fraud prevention infrastructure.",
    date: b.date,
    readTime: "5 min read",
    region: "GLOBAL",
  })),
];

function ResearchPage() {
  const [regionFilter, setRegionFilter] = useState("ALL");
  const [query, setQuery] = useState("");
  const [driftEmail, setDriftEmail] = useState("");
  const [driftNote, setDriftNote] = useState("");
  const [driftSent, setDriftSent] = useState(false);
  const { data: cmsPosts } = useResearchPosts();

  const sourceBriefs =
    cmsPosts && cmsPosts.length > 0
      ? cmsPosts.map((p) => ({
          category: p.category,
          title: p.title,
          summary: p.summary,
          date: p.published_at,
          readTime: p.read_time,
          region: p.region,
        }))
      : allBriefs;

  const filtered = sourceBriefs.filter((item) => {
    const matchesRegion = regionFilter === "ALL" || item.region === regionFilter;
    const matchesQuery =
      !query.trim() ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase());
    return matchesRegion && matchesQuery;
  });

  async function handleDriftSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!driftEmail.trim() || !driftNote.trim()) return;
    try {
      await submitInquiry({
        inquiry_type: "REGULATORY_DRIFT",
        name: "Regulatory Drift Reporter",
        email: driftEmail.trim(),
        message: driftNote.trim(),
      });
    } catch {
      // Keep UI resilient
    }
    setDriftSent(true);
    setDriftEmail("");
    setDriftNote("");
  }

  return (
    <MonarchPageShell>
      <MonarchPageHero
        accent="Intelligence."
        badges={["13+ Briefs", "14 Markets Indexed", "0.00% Conflict of Interest"]}
        description="Strategic insights, architectural deep dives, regulatory updates, and unit economics analysis from the forefront of enterprise iGaming infrastructure."
        eyebrow="Open-Access Research Library"
        title="Sovereign"
      />

      <section className="border-b border-border-subtle/60 bg-charcoal py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {["ALL", "LATAM", "GLOBAL"].map((reg) => (
                <button
                  className={`cursor-pointer rounded border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    regionFilter === reg
                      ? "border-gold bg-gold text-obsidian"
                      : "border-white/10 bg-[#111114] text-zinc-300 hover:border-gold/40"
                  }`}
                  key={reg}
                  onClick={() => setRegionFilter(reg)}
                  type="button"
                >
                  {reg}
                </button>
              ))}
            </div>
            <input
              aria-label="Search research briefings"
              className="w-full rounded border border-white/10 bg-obsidian px-4 py-2 text-xs text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none sm:w-72"
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search briefs or topics..."
              type="search"
              value={query}
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-6"
                key={item.title}
              >
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                    {item.category} · {item.region}
                  </p>
                  <h2 className="mt-3 font-serif text-lg font-medium text-zinc-100">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">{item.summary}</p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-3 text-[11px] text-zinc-500">
                  {item.date} · {item.readTime}
                </p>
              </article>
            ))}
          </div>

          {/* Report Regulatory Drift */}
          <div className="mt-16 rounded-lg border border-white/10 bg-[#111114] p-6 sm:p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              Primary-Source Governance
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-zinc-100">
              Report Regulatory Drift
            </h3>
            {driftSent ? (
              <p className="mt-4 text-sm text-gold-light">
                Observation logged. Our research desk will verify against primary gazettes.
              </p>
            ) : (
              <form
                className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3"
                onSubmit={handleDriftSubmit}
              >
                <input
                  className="rounded border border-white/10 bg-obsidian px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                  onChange={(e) => setDriftEmail(e.target.value)}
                  placeholder="Executive email"
                  required
                  type="email"
                  value={driftEmail}
                />
                <input
                  className="rounded border border-white/10 bg-obsidian px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                  onChange={(e) => setDriftNote(e.target.value)}
                  placeholder="Jurisdiction or statutory citation"
                  required
                  type="text"
                  value={driftNote}
                />
                <button
                  className="btn-gold-gradient cursor-pointer rounded px-5 py-2.5 text-xs font-semibold text-obsidian"
                  type="submit"
                >
                  Submit Observation →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </MonarchPageShell>
  );
}
