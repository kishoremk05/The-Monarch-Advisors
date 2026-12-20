import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { monarchOffices } from "@/components/monarch-data";
import { MonarchFooter } from "@/components/monarch-footer";
import { MonarchHeader } from "@/components/monarch-header";
import { monarchBrand } from "@/components/monarch-igaming-data";
import { submitInquiry, useSiteSettings } from "@/hooks/use-cms";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Request Strategic Consultation — The Monarch Advisors" },
      {
        name: "description",
        content:
          "Request a confidential consultation with The Monarch Advisors for PAM decoupling, market intelligence, BI telemetry, and iGaming advisory.",
      },
    ],
  }),
  component: ContactPage,
});

const inquiryTabs = ["ADVISORY STRATEGY", "BI & SYSTEMS AUDIT", "GENERAL INQUIRY"] as const;

function ContactPage() {
  const [activeTab, setActiveTab] = useState<(typeof inquiryTabs)[number]>(inquiryTabs[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { data: settings } = useSiteSettings();
  const displayEmail = settings?.email || monarchBrand.email;
  const displayOffices = settings?.offices?.length ? settings.offices : monarchOffices;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    try {
      await submitInquiry({
        inquiry_type: activeTab,
        name: name.trim(),
        email: email.trim(),
        company: company.trim(),
        phone: phone.trim(),
        message: message.trim(),
      });
    } catch {
      // Keep confirmation UX resilient
    }
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-obsidian text-zinc-100">
      <MonarchHeader />
      <main className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              Executive Briefing Desk
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.12] text-zinc-100 sm:text-5xl">
              Request <span className="text-gold-gradient">Consultation</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Initiate a confidential dialogue under mutual bilateral NDA for PAM decoupling, market
              intelligence, BI telemetry, or M&amp;A technical due diligence.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {inquiryTabs.map((tab) => (
              <button
                className={`cursor-pointer rounded border px-4 py-2 text-xs font-medium tracking-wider transition-colors ${
                  activeTab === tab
                    ? "border-gold bg-gold text-obsidian"
                    : "border-white/10 bg-[#111114] text-zinc-300 hover:border-gold/40"
                }`}
                key={tab}
                onClick={() => setActiveTab(tab)}
                type="button"
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-lg border border-gold/40 bg-charcoal p-8">
                  <h2 className="font-serif text-2xl font-medium text-gold-light">
                    Transmission Confirmed, {name}.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    Your <strong className="text-zinc-100">{activeTab}</strong> inquiry has been
                    routed to our Principal Advisory desk. We will respond to{" "}
                    <strong className="text-zinc-100">{email}</strong> within one business day.
                  </p>
                  <button
                    className="btn-gold-gradient mt-6 cursor-pointer rounded px-5 py-2.5 text-xs font-semibold text-obsidian"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setCompany("");
                      setPhone("");
                      setMessage("");
                    }}
                    type="button"
                  >
                    Transmit Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  className="space-y-6 rounded-lg border border-white/10 bg-[#111114] p-6 sm:p-8"
                  onSubmit={handleSubmit}
                >
                  <h2 className="font-serif text-xl font-medium text-zinc-100">
                    Strategic Product &amp; Architecture Consultation
                  </h2>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wider text-zinc-300"
                        htmlFor="contact-name"
                      >
                        Full Name *
                      </label>
                      <input
                        className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                        id="contact-name"
                        name="name"
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Jordan Mercer"
                        required
                        type="text"
                        value={name}
                      />
                    </div>
                    <div>
                      <label
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wider text-zinc-300"
                        htmlFor="contact-email"
                      >
                        Corporate Email *
                      </label>
                      <input
                        className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                        id="contact-email"
                        name="email"
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. jmercer@operator.com"
                        required
                        type="email"
                        value={email}
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wider text-zinc-300"
                        htmlFor="contact-company"
                      >
                        Corporate Entity / Company
                      </label>
                      <input
                        className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                        id="contact-company"
                        name="company"
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Meridian Gaming Group"
                        type="text"
                        value={company}
                      />
                    </div>
                    <div>
                      <label
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wider text-zinc-300"
                        htmlFor="contact-phone"
                      >
                        Secure Phone Contact
                      </label>
                      <input
                        className="w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                        id="contact-phone"
                        name="phone"
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +1 212 555 0194"
                        type="tel"
                        value={phone}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="mb-2 block text-[11px] font-medium uppercase tracking-wider text-zinc-300"
                      htmlFor="contact-message"
                    >
                      Scope of Inquiry *
                    </label>
                    <textarea
                      className="min-h-36 w-full rounded border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-gold focus:outline-none"
                      id="contact-message"
                      name="message"
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly outline your strategic mandate, jurisdiction, or architecture timeline."
                      required
                      value={message}
                    />
                  </div>

                  <button
                    className="btn-gold-gradient inline-flex cursor-pointer items-center gap-2.5 rounded px-6 py-3 text-xs font-semibold uppercase tracking-wider text-obsidian shadow-lg shadow-gold/10"
                    type="submit"
                  >
                    <span>Transmit Strategic Inquiry</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-white/10 bg-[#111114] p-7">
                <p className="text-[11px] font-medium uppercase tracking-widest text-gold">
                  Priority Desk
                </p>
                <a
                  className="mt-3 block break-all text-sm font-medium text-zinc-200 underline-offset-4 hover:text-gold-light hover:underline"
                  href={`mailto:${displayEmail}`}
                >
                  {displayEmail}
                </a>
                <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                  Mutual NDA &amp; Confidentiality: All consultations are protected under strict
                  bilateral non-disclosure governance. Zero software reseller rebates.
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#111114] p-7">
                <p className="text-[11px] font-medium uppercase tracking-widest text-gold">
                  Offices
                </p>
                <ul className="mt-5 space-y-4 text-sm">
                  {displayOffices.map((office) => (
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
