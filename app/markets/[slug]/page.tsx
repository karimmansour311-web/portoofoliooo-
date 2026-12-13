import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuditButton from "@/components/AuditButton";
import { PageHead, Section } from "@/components/ui";
import { MARKETS } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => MARKETS.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = MARKETS.find((x) => x.slug === slug);
  if (!m) return {};
  return buildMetadata({
    title: `SEO in ${m.title}`,
    description: `${m.desc} Request a free SEO audit.`,
    path: `/markets/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const m = MARKETS.find((x) => x.slug === slug);
  if (!m) notFound();
  return (
    <>
      <PageHead title={`SEO in ${m.title}`} desc={m.desc} />
      <Section>
        <p>Search behavior, languages and competitors differ by market. I plan technical SEO, content and tracking around the {m.title} audience.</p>
        <div className="row">
          <AuditButton>Get a free audit</AuditButton>
          <Link className="btn alt" href="/markets">All markets</Link>
          <Link className="btn alt" href="/services">Services</Link>
        </div>
      </Section>
    </>
  );
}
