import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "../_components/Icons";
import { promises, steps } from "../_lib/content";
import JsonLd from "../_components/JsonLd";
import { breadcrumbs, pageMetadata } from "../_lib/seo";
import { stagger } from "../_lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Our Event Team in Visakhapatnam | Yash3Events",
  description:
    "See how Yash3Events, based in Madhuravada, Visakhapatnam, plans conferences, live shows, exhibitions and family celebrations.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "About us", path: "/about" }])} />
      <section className="page-hero">
        <p className="eyebrow" data-reveal>ABOUT US</p>
        <h1 data-reveal style={stagger(1)}>One team, <em>many kinds of events.</em></h1>
        <p className="lede" data-reveal style={stagger(2)}>
          Based in Visakhapatnam, we work with businesses, performers, naval communities and families to plan events and manage production on site.
        </p>
      </section>

      <section className="section">
        <div className="split">
          <Image
            className="split-image"
            src="/images/about-suryodaya.webp"
            width={3840}
            height={2880}
            sizes="(max-width: 800px) 100vw, 50vw"
            alt="Suryodaya event stage with a sunset LED backdrop under red and gold drapes"
            data-reveal="image"
          />
          <div className="split-copy" data-reveal style={stagger(1)}>
            <p className="eyebrow">BEHIND THE SCENES</p>
            <h2>Planning around <em>your audience.</em></h2>
            <p>
              At a product launch, we plan the reveal around what guests need to see and hear. At an exhibition, we arrange stalls so visitors can find their way and stop for a conversation.
            </p>
            <p>
              For a sangeeth, a live concert or a birthday party, we work with performers, check the sound and lighting, and coordinate each entrance with the people backstage.
            </p>
            <Link className="button button-dark" href="/contact">
              Start a conversation <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="section-title" data-reveal>
          <p className="eyebrow">WHAT YOU CAN EXPECT</p>
          <h2>How we <em>work</em></h2>
        </div>
        <div className="promise-grid">
          {promises.map((p, i) => (
            <article className="promise-item" key={p.title} data-reveal style={stagger(i)}>
              <span className="promise-icon" aria-hidden="true">{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section about-process">
        <div className="section-title" data-reveal>
          <p className="eyebrow">THE PROCESS</p>
          <h2>How we <em>plan your event</em></h2>
        </div>
        <ol className="process-grid">
          {steps.map((s, i) => (
            <li className="process-step" key={s.title} data-reveal style={stagger(i)}>
              <span className="process-number">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cta-band" data-reveal>
        <p className="eyebrow">LET&apos;S TALK</p>
        <h2>Ready when <em>you are.</em></h2>
        <p>Tell us about your audience, venue and preferred date.</p>
        <Link className="button button-light" href="/contact">
          Get in touch <ArrowRight />
        </Link>
      </section>
    </>
  );
}
