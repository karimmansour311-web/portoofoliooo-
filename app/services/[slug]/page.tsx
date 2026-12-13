import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuditButton from "@/components/AuditButton";
import { PageHead, Section } from "@/components/ui";
import { SERVICES, SITE } from "@/lib/data";
import { buildMetadata, serviceSeo, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const seo = serviceSeo(slug);
  return seo ? buildMetadata({ title: seo.title, description: seo.description, path: `/services/${slug}` }) : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: serviceSeo(slug)?.description ?? s.desc,
    url: `${SITE_URL}/services/${slug}`,
    areaServed: ["United Arab Emirates", "Egypt", "United Kingdom", "United States", "Saudi Arabia"],
    provider: { "@type": "Person", name: SITE.name, url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead title={s.title} desc={s.desc} />
      <Section>
        <h2>What’s included</h2>
        <ul className="tick">
          {s.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="row">
          <AuditButton>Get a free audit</AuditButton>
          <Link className="btn alt" href="/services">All services</Link>
        </div>
      </Section>
    </>
  );
}
