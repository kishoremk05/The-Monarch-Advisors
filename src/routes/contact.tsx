import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  advisoryServices,
  brandInfo,
  officeLocations,
} from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchPageHeader } from "@/components/monarch-page-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Start a confidential conversation with a Managing Partner at The Monarch Advisors.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [practice, setPractice] = useState<string>(advisoryServices[0].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <MonarchPageHeader
        description="Every engagement begins with a confidential conversation with a Managing Partner. Share what you are navigating and we will respond within one business day."
        eyebrow="Start a conversation"
        title={
          <>
            Let’s discuss what <em className="font-serif italic">comes next.</em>
          </>
        }
      />

      <section aria-labelledby="inquiry-heading" className="bg-drift-ivory px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <DriftReveal>
            <h2
              className="text-2xl font-normal text-drift-espresso sm:text-3xl"
              id="inquiry-heading"
            >
              Confidential inquiry
            </h2>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-drift-muted bg-drift-cream p-8">
                <CheckCircle2 aria-hidden="true" className="text-drift-espresso" size={28} />
                <h3 className="mt-4 text-2xl font-normal text-drift-espresso">
                  Thank you, {name}.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  Your inquiry regarding{" "}
                  <span className="font-medium text-drift-espresso">{practice}</span> has been
                  received. A Managing Partner will reach out to{" "}
                  <span className="font-medium text-drift-espresso">{email}</span> within one
                  business day.
                </p>
                <Button
                  className="mt-6"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setOrganization("");
                    setMessage("");
                  }}
                  type="button"
                  variant="driftDarkPill"
                >
                  Send another inquiry
                </Button>
              </div>
            ) : (
              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-drift-espresso"
                      htmlFor="contact-name"
                    >
                      Full name
                    </label>
                    <input
                      className="w-full rounded-xl border border-drift-muted bg-drift-cream/40 px-4 py-3 text-sm text-drift-espresso placeholder:text-muted-foreground focus:border-drift-espresso focus:outline-none"
                      id="contact-name"
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Mercer"
                      required
                      type="text"
                      value={name}
                    />
                  </div>
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-drift-espresso"
                      htmlFor="contact-email"
                    >
                      Work email
                    </label>
                    <input
                      className="w-full rounded-xl border border-drift-muted bg-drift-cream/40 px-4 py-3 text-sm text-drift-espresso placeholder:text-muted-foreground focus:border-drift-espresso focus:outline-none"
                      id="contact-email"
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@company.com"
                      required
                      type="email"
                      value={email}
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-drift-espresso"
                      htmlFor="contact-org"
                    >
                      Organization
                    </label>
                    <input
                      className="w-full rounded-xl border border-drift-muted bg-drift-cream/40 px-4 py-3 text-sm text-drift-espresso placeholder:text-muted-foreground focus:border-drift-espresso focus:outline-none"
                      id="contact-org"
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company or Fund"
                      type="text"
                      value={organization}
                    />
                  </div>
                  <div>
                    <label
                      className="mb-2 block text-sm font-medium text-drift-espresso"
                      htmlFor="contact-practice"
                    >
                      Area of focus
                    </label>
                    <select
                      className="w-full rounded-xl border border-drift-muted bg-drift-cream/40 px-4 py-3 text-sm text-drift-espresso focus:border-drift-espresso focus:outline-none"
                      id="contact-practice"
                      onChange={(e) => setPractice(e.target.value)}
                      value={practice}
                    >
                      {advisoryServices.map((service) => (
                        <option key={service.number} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-drift-espresso"
                    htmlFor="contact-message"
                  >
                    Context &amp; timeline
                  </label>
                  <textarea
                    className="min-h-36 w-full rounded-xl border border-drift-muted bg-drift-cream/40 px-4 py-3 text-sm text-drift-espresso placeholder:text-muted-foreground focus:border-drift-espresso focus:outline-none"
                    id="contact-message"
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe the strategic decision, transaction, or timeline you are working toward."
                    required
                    value={message}
                  />
                </div>

                <Button className="px-6 py-3" type="submit" variant="driftDarkPill">
                  Request a partner call <ArrowUpRight aria-hidden="true" size={16} />
                </Button>
              </form>
            )}
          </DriftReveal>

          <DriftReveal className="space-y-8" delay={0.12}>
            <div className="rounded-2xl border border-drift-muted bg-drift-cream/60 p-8">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Direct counsel
              </p>
              <div className="mt-5 space-y-4 text-sm text-drift-espresso">
                <a
                  className="flex items-center gap-3 hover:text-muted-foreground"
                  href={`mailto:${brandInfo.email}`}
                >
                  <Mail aria-hidden="true" size={16} />
                  <span>{brandInfo.email}</span>
                </a>
                <a
                  className="flex items-center gap-3 hover:text-muted-foreground"
                  href={`tel:${brandInfo.phone.replace(/[^+\d]/g, "")}`}
                >
                  <Phone aria-hidden="true" size={16} />
                  <span>{brandInfo.phone}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-drift-muted bg-drift-cream/60 p-8">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Offices
              </p>
              <ul className="mt-5 space-y-5">
                {officeLocations.map((office) => (
                  <li className="flex items-start gap-3 text-sm" key={office.city}>
                    <MapPin
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-muted-foreground"
                      size={16}
                    />
                    <div>
                      <p className="font-medium text-drift-espresso">{office.city}</p>
                      <p className="text-muted-foreground">{office.address}</p>
                      <p className="text-muted-foreground">{office.region}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </DriftReveal>
        </div>
      </section>

      <MonarchFooter />
    </main>
  );
}
