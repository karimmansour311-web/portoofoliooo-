import Link from "next/link";
import { PageHead, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHead title="Page not found" desc="This page doesn’t exist or has moved." />
      <Section>
        <div className="row">
          <Link className="btn" href="/">Go home</Link>
          <Link className="btn alt" href="/services">Services</Link>
        </div>
      </Section>
    </>
  );
}
