import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Card, PageHead, Section } from "@/components/ui";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "SEO & CRO Services",
  description: "Technical SEO, CRO, Google Ads, AI search, local SEO, e-commerce SEO, link building and multilingual SEO. See every service and what is included.",
  path: "/services",
});

export default function Services() {
  return (
    <>
      <PageHead title="SEO & CRO services" desc="Each service gets its own page with a FAQ and Service schema." />
      <Section>
        <div className="grid">
          {SERVICES.map((s) => (
            <Card key={s.slug} title={s.title} href={`/services/${s.slug}`}>{s.desc}</Card>
          ))}
        </div>
      </Section>
    </>
  );
}
