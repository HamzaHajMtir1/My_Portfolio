import ContactForm from "@/components/contact-form/contact-form";
import ContactTerminal from "@/components/sections/contact-terminal";
import Reveal from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import { siteMetadata } from "@/data/siteMetaData.mjs";

/** Final step of the story: direct channels on the left, the form on the right. */
export default function Contact() {
  return (
    <Section
      id="contact"
      index="08"
      eyebrow="Contact"
      title={
        <>
          Have an idea?
          <br />
          Let&apos;s build it.
        </>
      }
      lead="Full-stack product, cloud infrastructure, or both. The fastest way to reach me is below."
      className="pb-24 lg:pb-32"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Stretch so both cards share the row height on large screens. */}
        <Reveal className="lg:col-span-5 lg:self-stretch">
          <ContactTerminal />
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-lg border border-border bg-surface p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="eyebrow">Send a message</p>
              <p className="text-xs text-subtle">I read every message.</p>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </div>

      <Reveal
        as="p"
        delay={0.15}
        className="mt-10 font-mono text-xs text-muted-foreground"
      >
        Prefer email?{" "}
        <a
          href={`mailto:${siteMetadata.email}`}
          className="text-foreground underline decoration-border-strong decoration-1 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
        >
          {siteMetadata.email}
        </a>
      </Reveal>
    </Section>
  );
}
