import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { monarchOffices, serviceOfferings } from "@/components/monarch-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Start a confidential consultation with a Managing Partner at The Monarch Advisors.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [service, setService] = useState<string>(serviceOfferings[0].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              Let’s Talk
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.12] text-zinc-100 sm:text-5xl">
              Book a <span className="text-gold-gradient">Consultation</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Discuss your objectives with our partners. Every inquiry is confidential and receives
              a response within one business day.
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-lg border border-gold/40 bg-charcoal p-8">
                  <h2 className="font-serif text-2xl font-medium text-gold-light">
                    Thank you, {name}.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    Your inquiry regarding <strong className="text-zinc-100">{service}</strong> has
                    been received. A Managing Partner will reach out to{" "}
                    <strong className="text-zinc-100">{email}</strong> within one business day.
                  </p>
                  <button
                    className="btn-gold-gradient mt-6 cursor-pointer rounded px-5 py-2.5 text-xs font-semibold text-obsidian"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setOrganization("");
                      setMessage("");
                    }}
                    type="button"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  className="space-y-6 rounded-lg border border-white/10 bg-[#111114] p-8"
                  onSubmit={handleSubmit}
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-2 block text-xs font-medium text-zinc-300"
                        htmlFor="c-name"
                      >
                        Full Name
                      </label>
                      <input
                        className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                        id="c-name"
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Mercer"
                        required
                        type="text"
                        value={name}
                      />
                    </div>
                    <div>
                      <label
                        className="mb-2 block text-xs font-medium text-zinc-300"
                        htmlFor="c-email"
                      >
                        Work Email
                      </label>
                      <input
                        className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                        id="c-email"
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
                        className="mb-2 block text-xs font-medium text-zinc-300"
                        htmlFor="c-org"
                      >
                        Organization
                      </label>
                      <input
                        className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                        id="c-org"
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Company or Fund"
                        type="text"
                        value={organization}
                      />
                    </div>
                    <div>
                      <label
                        className="mb-2 block text-xs font-medium text-zinc-300"
                        htmlFor="c-service"
                      >
                        Practice Area
                      </label>
                      <select
                        className="w-full rounded border border-white/10 bg-[#18181c] px-4 py-3 text-sm text-zinc-100 focus:border-gold focus:outline-none"
                        id="c-service"
                        onChange={(e) => setService(e.target.value)}
                        value={service}
                      >
                        {serviceOfferings.map((item) => (
                          <option key={item.number} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium text-zinc-300" htmlFor="c-msg">
                      Objectives &amp; Timeline
                    </label>
                    <textarea
                      className="min-h-36 w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                      id="c-msg"
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your goals, challenges, and timeline."
                      required
                      value={message}
                    />
                  </div>

                  <button
                    className="btn-gold-gradient inline-flex cursor-pointer items-center gap-2.5 rounded px-6 py-3 text-sm font-medium text-obsidian shadow-lg shadow-gold/10"
                    type="submit"
                  >
                    <span>Book a Consultation</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-white/10 bg-[#111114] p-7">
                <p className="text-xs font-medium uppercase tracking-widest text-gold">
                  Direct Counsel
                </p>
                <a
                  className="mt-4 block text-sm font-medium text-zinc-200 underline-offset-4 hover:text-gold-light hover:underline"
                  href="mailto:advisory@monarchadvisors.com"
                >
                  advisory@monarchadvisors.com
                </a>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#111114] p-7">
                <p className="text-xs font-medium uppercase tracking-widest text-gold">Offices</p>
                <ul className="mt-5 space-y-4 text-sm">
                  {monarchOffices.map((office) => (
                    <li key={office.city}>
                      <p className="font-medium text-zinc-200">{office.city}</p>
                      <p className="mt-0.5 text-xs text-zinc-400">{office.address}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
      <MonarchFooter />
    </div>
  );
}
