import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHead, Section } from "@/components/ui";
import { ARTICLES, formatDate } from "@/lib/articles";
import { POSTS } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "SEO Blog: Technical SEO, CRO and AI Search",
  description: "Articles on technical SEO for real estate, Core Web Vitals, AEO and GEO, CRO audits, internal linking and backlink cleanup.",
  path: "/blog",
});

export default function Page() {
  return (
    <>
      <PageHead title="Blog" desc="Starter articles. Connect MDX or a CMS to publish full posts." />
      <Section>
        <div className="list">
          {POSTS.map((p) => (
            <Link key={p.slug} className="item" href={`/blog/${p.slug}`}>
              {ARTICLES[p.slug] && <span className="meta">{formatDate(ARTICLES[p.slug].date)}</span>}
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
