import { Award, ExternalLink } from "lucide-react";

import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import Section from "@/components/ui/section";
import { type Certification } from "@/data/activities";

export interface CertificationsListProps {
  certifications: Certification[];
  /** Two-digit section index shown in the eyebrow. */
  index?: string;
}

/** Renders nothing until real certifications exist in the data file. */
export default function CertificationsList({
  certifications,
  index = "03",
}: CertificationsListProps) {
  if (certifications.length === 0) return null;

  return (
    <Section
      id="certifications"
      index={index}
      eyebrow="Certifications"
      title="Certifications."
    >
      <RevealGroup as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <RevealItem
            key={cert.id}
            as="li"
            className="panel flex items-start gap-3 p-5"
          >
            <Award
              size={16}
              aria-hidden
              className="mt-1 shrink-0 text-muted-foreground"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-foreground">{cert.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {cert.issuer}
              </p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {cert.date}
              </p>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  View credential
                  <ExternalLink size={14} aria-hidden />
                </a>
              )}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
