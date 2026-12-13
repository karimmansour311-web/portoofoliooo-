import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuditButton from "@/components/AuditButton";
import { PageHead, Section } from "@/components/ui";
import { INDUSTRIES } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => INDUSTRIES.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  if (!i) return {};
  return buildMetadata({
    title: `SEO for ${i.title}`,
    description: `${i.desc} Technical SEO, CRO and AI search by Kareem A. Mohamed.`,
    path: `/industries/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  if (!i) notFound();
  return (
    <>
      <PageHead title={`SEO for ${i.title}`} desc={i.desc} />
      <Section>
        <p>I tailor technical SEO, conversion optimization and AI search work to how {i.title.toLowerCase()} businesses win customers.</p>
        <div className="row">
          <AuditButton>Get a free audit</AuditButton>
          <Link className="btn alt" href="/industries">All industries</Link>
          <Link className="btn alt" href="/services">Services</Link>
        </div>
      </Section>
    </>
  );
}
