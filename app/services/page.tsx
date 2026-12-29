import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "../_components/Icons";
import ServiceGrid from "../_components/ServiceGrid";
import JsonLd from "../_components/JsonLd";
import { breadcrumbs, pageMetadata } from "../_lib/seo";
import { stagger } from "../_lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Event Services in Visakhapatnam | Yash3Events",
  description:
    "Event services in Vizag: conferences, concerts, product launches, exhibitions, birthdays, sangeeth and weddings, artist management and more.",
  path: "/services",
});

export default function Services() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services" }])} />
      <section className="page-hero">
        <p className="eyebrow" data-reveal>OUR SERVICES</p>
        <h1 data-reveal style={stagger(1)}>Every kind of event, <em>handled with care.</em></h1>
        <p className="lede" data-reveal style={stagger(2)}>
          From conferences and concerts to birthdays and weddings, pick the
          event you have in mind and we will take it from there.
        </p>
      </section>

      <section className="services-section">
        <ServiceGrid />
        <div className="services-more" data-reveal>
          <Link className="button button-dark" href="/contact">
            Start a conversation <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
