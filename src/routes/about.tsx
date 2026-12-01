import { createFileRoute } from "@tanstack/react-router";
import { DriftContact } from "@/components/drift-contact";
import {
  firmPrinciples,
  leadershipTeam,
  officeLocations,
} from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";
import { MonarchPageHeader } from "@/components/monarch-page-header";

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
    <main className="min-h-screen bg-background text-foreground">
      <MonarchPageHeader
        description="Founded on a simple conviction: the highest-stakes strategic decisions deserve senior judgment, intellectual honesty, and calm execution—without the overhead of traditional consulting."
        eyebrow="About the firm"
        title={
          <>
            Senior counsel built for{" "}
            <em className="font-serif italic">defining inflection points.</em>
          </>
        }
      />

      <section aria-labelledby="principles-heading" className="bg-drift-ivory px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <DriftReveal className="mb-12">
            <p className="mb-4 text-sm font-medium uppercase text-muted-foreground">
              How we operate
            </p>
            <h2
              className="max-w-2xl text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl"
              id="principles-heading"
            >
              Three principles that shape every mandate.
            </h2>
          </DriftReveal>

          <div className="grid gap-10 md:grid-cols-3">
            {firmPrinciples.map((principle, index) => (
              <DriftReveal delay={index * 0.08} key={principle.number}>
                <article className="border-t border-drift-muted pt-6">
                  <p className="mb-5 text-sm text-muted-foreground">{principle.number}</p>
                  <h3 className="mb-3 text-xl font-medium text-drift-espresso">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                    {principle.description}
                  </p>
                </article>
              </DriftReveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="leadership-heading" className="bg-drift-cream px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <DriftReveal className="mb-12">
            <p className="mb-4 text-sm font-medium uppercase text-muted-foreground">Leadership</p>
            <h2
              className="max-w-2xl text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl"
              id="leadership-heading"
            >
              Managing Partners who stay in the room.
            </h2>
          </DriftReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {leadershipTeam.map((partner, index) => (
              <DriftReveal delay={index * 0.1} key={partner.name}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-drift-muted bg-drift-ivory p-7">
                  <div>
                    <h3 className="text-2xl font-normal text-drift-espresso">{partner.name}</h3>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">{partner.role}</p>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                      {partner.bio}
                    </p>
                  </div>
                  <div className="mt-7 border-t border-drift-muted pt-4">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Focus</p>
                    <p className="mt-1 text-sm font-medium text-drift-espresso">{partner.focus}</p>
                  </div>
                </article>
              </DriftReveal>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="offices-heading"
        className="bg-drift-band px-6 py-20 text-drift-band-text md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <DriftReveal className="mb-12">
            <p className="mb-4 text-sm font-medium uppercase text-drift-white-soft">
              Global presence
            </p>
            <h2
              className="max-w-2xl text-3xl font-normal leading-tight text-drift-band-text sm:text-4xl"
              id="offices-heading"
            >
              Advising leadership teams across three financial capitals.
            </h2>
          </DriftReveal>

          <div className="grid gap-8 md:grid-cols-3">
            {officeLocations.map((office, index) => (
              <DriftReveal delay={index * 0.08} key={office.city}>
                <div className="border-t border-drift-white-faint pt-6">
                  <h3 className="font-serif text-3xl italic text-drift-white">{office.city}</h3>
                  <p className="mt-3 text-sm text-drift-white-soft">{office.address}</p>
                  <p className="mt-1 text-sm text-drift-white-muted">{office.region}</p>
                </div>
              </DriftReveal>
            ))}
          </div>
        </div>
      </section>

      <DriftContact />
    </main>
  );
}
