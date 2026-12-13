import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AuditButton from "@/components/AuditButton";
import { PageHead, Section } from "@/components/ui";
import { ARTICLES, formatDate, readingMinutes } from "@/lib/articles";
import { POSTS, SERVICES, SITE } from "@/lib/data";
import { buildMetadata, SITE_URL } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return {};
  const a = ARTICLES[slug];
  if (!a) {
    // No full article yet: keep the placeholder out of search results.
    return { ...buildMetadata({ title: p.title, description: p.desc, path: `/blog/${slug}` }), robots: { index: false, follow: true } };
  }
  return buildMetadata({ title: p.title, description: a.description, path: `/blog/${slug}` });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const a = ARTICLES[slug];
  const service = SERVICES.find((s) => s.slug === p.service);

  if (!a) {
    return (
      <>
        <PageHead title={p.title} desc={p.desc} />
        <Section>
          <div className="note">This article is coming soon.</div>
          <div className="row">
            <Link className="btn alt" href="/blog">All articles</Link>
          </div>
        </Section>
      </>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    image: `${SITE_URL}/kareem.jpg`,
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
    author: { "@type": "Person", name: SITE.name, url: SITE_URL },
    publisher: { "@type": "Person", name: SITE.name, url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHead title={p.title} desc={p.desc} />
      <Section>
        <article className="article">
          <p className="meta">
            By {SITE.name} · {formatDate(a.date)} · {readingMinutes(a)} min read
          </p>
          {a.intro.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {a.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.ul && (
                <ul>
                  {s.ul.map((li) => <li key={li}>{li}</li>)}
                </ul>
              )}
              {s.after?.map((t) => <p key={t}>{t}</p>)}
            </section>
          ))}
          <h2>Conclusion</h2>
          <p>{a.conclusion}</p>
        </article>

        <div className="band" style={{ marginTop: 28 }}>
          <h2>Want this done for your site?</h2>
          <p>Tell me about your site and goals, and I’ll show you where the biggest wins are.</p>
          <AuditButton>Request a free audit</AuditButton>
        </div>

        <div className="row">
          {service && <Link className="btn alt" href={`/services/${service.slug}`}>Related service: {service.title}</Link>}
          <Link className="btn alt" href="/blog">All articles</Link>
        </div>
      </Section>
    </>
  );
}
