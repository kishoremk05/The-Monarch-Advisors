import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { brandInfo } from "@/components/drift-consultancy-content";
import { DriftReveal } from "@/components/drift-motion";
import { MonarchFooter } from "@/components/monarch-footer";

export function DriftContact() {
  return (
    <>
      <section
        aria-labelledby="contact-heading"
        className="bg-drift-muted px-6 py-20 text-center md:py-32"
        id="contact"
      >
        <DriftReveal className="mx-auto flex max-w-3xl flex-col items-center">
          <p className="mb-5 text-sm font-medium uppercase text-muted-foreground">Let’s begin</p>
          <h2
            className="text-balance text-3xl font-normal leading-tight text-drift-espresso sm:text-4xl md:text-6xl"
            id="contact-heading"
          >
            The next step starts with a confidential conversation.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-drift-espresso md:text-lg">
            Share the decision or mandate in front of you. A Managing Partner will respond within
            one business day.
          </p>
          <Button asChild className="mt-8 px-5 py-3" variant="driftDarkPill">
            <Link to="/contact">
              Schedule a consultation <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </Button>
          <a
            className="mt-4 text-sm text-drift-espresso underline decoration-drift-espresso/40 underline-offset-4 transition-colors hover:text-muted-foreground"
            href={`mailto:${brandInfo.email}`}
          >
            {brandInfo.email}
          </a>
        </DriftReveal>
      </section>

      <MonarchFooter />
    </>
  );
}
