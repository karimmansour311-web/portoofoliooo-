import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuditButton from "@/components/AuditButton";
import { PageHead, Section } from "@/components/ui";
import { PROJECTS } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return buildMetadata({
    title: `${p.title} SEO Case Study`,
    description: `${p.desc} ${p.meta}.`,
    path: `/portfolio/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHead title={p.title} desc={p.meta} />
      <Section>
        <h2>What I did</h2>
        <p>{p.desc}</p>
        <div className="note">Add results, screenshots and metrics for this project here.</div>
        <div className="row">
          <AuditButton>Get a free audit</AuditButton>
          <Link className="btn alt" href="/portfolio">All projects</Link>
        </div>
      </Section>
    </>
  );
}
