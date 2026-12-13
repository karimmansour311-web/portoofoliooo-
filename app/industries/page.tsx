import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Card, PageHead, Section } from "@/components/ui";
import { INDUSTRIES } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "SEO for Real Estate, Government and Finance",
  description: "Industries I have worked in: real estate, government, accounting and finance, e-commerce and local business, with real project examples.",
  path: "/industries",
});

export default function Page() {
  return (
    <>
      <PageHead title="Industries" desc="Sectors I’ve worked in, based on real projects." />
      <Section>
        <div className="grid">
          {INDUSTRIES.map((i) => (
            <Card key={i.slug} title={i.title} href={`/industries/${i.slug}`}>{i.desc}</Card>
          ))}
        </div>
      </Section>
    </>
  );
}
