import { createFileRoute } from "@tanstack/react-router";
import {
  firmPrinciples,
  leadershipTeam,
  officeLocations,
} from "@/components/drift-consultancy-content";
import { MonarchFinalCta } from "@/components/monarch-final-cta";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Meet the partners, guiding principles, and global offices behind The Monarch Advisors.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main>
        <section className="border-b border-border-subtle/60 py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              About the Firm
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.12] text-zinc-100 sm:text-5xl">
              Senior counsel built for{" "}
              <span className="text-gold-gradient">defining inflection points.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400">
              Founded on a simple conviction: the highest-stakes strategic decisions deserve senior
              judgment, intellectual honesty, and calm execution—without traditional consulting
              overhead.
            </p>
          </div>
        </section>

        <section className="border-b border-zinc-200 bg-[#F5F5F3] py-20 text-[#09090B]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#9A7B2C]">
              How We Operate
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-medium sm:text-4xl">
              Three principles that shape every mandate.
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {firmPrinciples.map((principle) => (
                <article className="border-t border-zinc-300 pt-6" key={principle.number}>
                  <span className="font-serif text-xl text-[#9A7B2C]">{principle.number}</span>
                  <h3 className="mt-3 font-serif text-xl font-medium">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {principle.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border-subtle/60 bg-obsidian py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              Leadership
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
              Managing Partners who stay in the room.
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {leadershipTeam.map((partner) => (
                <article
                  className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111114] p-7"
                  key={partner.name}
                >
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-zinc-100">
                      {partner.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gold">
                      {partner.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">{partner.bio}</p>
                  </div>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">Focus</p>
                    <p className="mt-1 text-sm text-zinc-200">{partner.focus}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border-subtle/60 bg-charcoal py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              Global Presence
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-zinc-100 sm:text-4xl">
              Advising leadership teams across three financial capitals.
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {officeLocations.map((office) => (
                <div className="border-t border-white/10 pt-6" key={office.city}>
                  <h3 className="font-serif text-2xl text-gold-light">{office.city}</h3>
                  <p className="mt-2 text-sm text-zinc-300">{office.address}</p>
                  <p className="mt-1 text-xs text-zinc-500">{office.region}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <MonarchFinalCta />
      </main>
      <MonarchFooter />
    </div>
  );
}
