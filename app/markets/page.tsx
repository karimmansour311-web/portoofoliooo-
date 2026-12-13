import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Card, PageHead, Section } from "@/components/ui";
import { MARKETS } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "SEO in the UAE, UK, USA, Saudi Arabia and Egypt",
  description: "Search optimization for the UAE, UK, US, Saudi Arabia and Egypt, based on real client projects in each market.",
  path: "/markets",
});

export default function Page() {
  return (
    <>
      <PageHead title="Markets" desc="SEO for the UAE, UK, US, Saudi Arabia and Egypt." />
      <Section>
        <div className="grid">
          {MARKETS.map((m) => (
            <Card key={m.slug} title={`SEO in ${m.title}`} href={`/markets/${m.slug}`}>{m.desc}</Card>
          ))}
        </div>
      </Section>
    </>
  );
}
