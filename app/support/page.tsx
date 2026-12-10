import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/content/faq";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Help with signing in, the Wheel, matches, safety and deleting your Carnival account.",
};

export default function Support() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">How can we help?</h1>
      <p className="mt-5 max-w-2xl text-lg text-ink-2">Answers to common questions, and a way to reach us if you need more.</p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <section aria-labelledby="faq">
          <h2 id="faq" className="mb-5 text-2xl font-bold">Frequently asked questions</h2>
          <Accordion items={FAQ} />
        </section>
        <section aria-labelledby="contact" className="space-y-6">
          <h2 id="contact" className="text-2xl font-bold">Contact us</h2>
          <div className="rounded-3xl border border-line bg-gradient-to-br from-elevated to-surface p-6">
            <p className="text-sm text-ink-3">Email</p>
            <a href={`mailto:${SITE.email}`} className="mt-1 block text-lg font-semibold hover:underline">{SITE.email}</a>
            <p className="mt-4 text-sm leading-relaxed text-ink-3">{SITE.grievance}</p>
          </div>
          <ContactForm />
        </section>
      </div>
    </div>
  );
}
