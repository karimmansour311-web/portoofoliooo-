import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Card, PageHead, Section } from "@/components/ui";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "SEO Portfolio and Case Studies",
  description: "Selected SEO and CRO projects for GI Properties, Hikal Real Estate, DODEAL, vision2030.gov.sa, fixio.co.uk and kafoocpa.com.",
  path: "/portfolio",
});

export default function Page() {
  return (
    <>
      <PageHead title="Portfolio & case studies" desc="Projects from my CV. Add results and screenshots here." />
      <Section>
        <div className="grid">
          {PROJECTS.map((p) => (
            <Card key={p.slug} title={p.title} href={`/portfolio/${p.slug}`} cta="View project">
              {p.meta}<br />{p.desc}
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
