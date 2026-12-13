import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AuditButton from "@/components/AuditButton";
import { ARTICLES, formatDate } from "@/lib/articles";
import { POSTS, PROJECTS, SERVICES, SITE } from "@/lib/data";
import { buildMetadata, DEFAULT_DESC } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kareem A. Mohamed – Senior SEO Specialist & CRO in Dubai",
  description: DEFAULT_DESC,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  const articles = POSTS.filter((p) => ARTICLES[p.slug]).slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>{SITE.name}</h1>
            <p className="role">Senior SEO Specialist & CRO · Dubai · Cairo</p>
            <p className="lead">
              I help property and service businesses get found on Google and in AI search, then turn that traffic into leads. Technical SEO, conversion optimization and tracking, handled by one person.
            </p>
            <div className="row">
              <AuditButton>Get a free SEO audit</AuditButton>
              <Link className="btn alt" href="/portfolio">See my work</Link>
            </div>
            <div className="facts">
              <div><b>6+</b><span>years in SEO and CRO</span></div>
              <div><b>5</b><span>markets served</span></div>
              <div><b>8</b><span>service areas</span></div>
            </div>
          </div>
          <Image className="photo" src="/kareem.jpg" alt={SITE.alt} width={380} height={475} priority />
        </div>
      </section>

      <div className="strip">
        <div className="wrap">
          <strong>Projects for</strong>
          {PROJECTS.map((p) => (
            <span key={p.slug}>{p.title}</span>
          ))}
        </div>
      </div>

      <section className="s">
        <div className="wrap">
          <div className="head">
            <h2>What I can do for you</h2>
            <Link href="/services">All services</Link>
          </div>
          <div className="list">
            {SERVICES.slice(0, 6).map((s) => (
              <Link key={s.slug} className="item" href={`/services/${s.slug}`}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <h2>Why work with me</h2>
          <ul className="tick">
            <li>Technical SEO and CRO in one person, so fixes lead to leads</li>
            <li>Experience in Dubai, Cairo, UK and US markets</li>
            <li>Hands-on with GA4, GTM, Search Console and Ahrefs</li>
            <li>Clear reporting focused on measurable results</li>
            <li>Early work on AI search visibility (AEO/GEO)</li>
          </ul>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <div className="head">
            <h2>Latest articles</h2>
            <Link href="/blog">Visit the blog</Link>
          </div>
          <div className="list">
            {articles.map((p) => (
              <Link key={p.slug} className="item" href={`/blog/${p.slug}`}>
                <span className="meta">{formatDate(ARTICLES[p.slug].date)}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="s">
        <div className="wrap">
          <div className="band">
            <h2>Need SEO or CRO help?</h2>
            <p>Tell me about your site and goals. I’ll reply within one business day with where the biggest wins are.</p>
            <div className="row">
              <AuditButton>Request a free audit</AuditButton>
              <a className="btn alt" href={`mailto:${SITE.email}`}>Email me</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
