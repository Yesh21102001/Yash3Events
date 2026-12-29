import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "../../_components/Icons";
import JsonLd from "../../_components/JsonLd";
import { absoluteUrl, breadcrumbs, pageMetadata, SITE_URL } from "../../_lib/seo";
import { servicePages } from "../../_lib/servicePages";
import { stagger } from "../../_lib/site";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

const findPage = (slug: string) => servicePages.find((page) => page.slug === slug);

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: `${page.title} | Yash3Events`,
    description: page.description,
    path: `/services/${page.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const page = findPage((await params).slug);
  if (!page) notFound();
  const path = `/services/${page.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.heading,
          serviceType: page.name,
          description: page.description,
          url: absoluteUrl(path),
          image: absoluteUrl(`/images/${page.image}.webp`),
          areaServed: { "@type": "City", name: "Visakhapatnam" },
          provider: { "@id": `${SITE_URL}/#business` },
        }}
      />
      <JsonLd
        data={breadcrumbs([
          { name: "Services", path: "/services" },
          { name: page.name, path },
        ])}
      />

      <section className="page-hero">
        <p className="eyebrow">
          <Link href="/services">OUR SERVICES</Link>
        </p>
        <h1>{page.heading}</h1>
        <p className="lede">{page.intro}</p>
      </section>

      <section className="section">
        <div className="split">
          <div className="split-media">
            <Image
              src={`/images/${page.image}.webp`}
              alt={page.alt}
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="split-copy" data-reveal style={stagger(1)}>
            <h2>What we handle</h2>
            <ul className="include-list">
              {page.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>What to send us</h2>
            <p>{page.brief}</p>
            <Link className="button button-dark" href="/contact">
              Get a quote <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <nav className="related-services" aria-labelledby="related-heading">
        <h2 id="related-heading">Other event services in Visakhapatnam</h2>
        <ul>
          {servicePages
            .filter((other) => other.slug !== page.slug)
            .map((other) => (
              <li key={other.slug}>
                <Link href={`/services/${other.slug}`}>{other.name}</Link>
              </li>
            ))}
        </ul>
      </nav>

      <section className="cta-band" data-reveal>
        <h2>Planning something <em>else?</em></h2>
        <p>See everything we organise, from conferences to weddings.</p>
        <Link className="button button-light" href="/services">
          All services <ArrowRight />
        </Link>
      </section>
    </>
  );
}
