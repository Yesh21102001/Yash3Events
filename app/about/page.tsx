import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "../_components/Icons";
import { promises, steps } from "../_lib/content";
import { stagger } from "../_lib/site";

export const metadata: Metadata = {
  title: "About us | Maison & Marrow",
  description:
    "Independent wedding planners in the Cotswolds. Meet the approach behind Maison & Marrow.",
};

export default function About() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow" data-reveal>ABOUT US</p>
        <h1 data-reveal style={stagger(1)}>Planners who listen <em>before we plan.</em></h1>
        <p className="lede" data-reveal style={stagger(2)}>
          Maison &amp; Marrow is a small, independent studio. We plan weddings that
          feel like the people in them, calmly and with a great deal of care.
        </p>
      </section>

      <section className="section">
        <div className="split">
          <div
            className="split-image"
            role="img"
            aria-label="A bride and groom sharing a quiet moment"
            data-reveal="image"
          />
          <div className="split-copy" data-reveal style={stagger(1)}>
            <p className="eyebrow">OUR STORY</p>
            <h2>Weddings, with the <em>pressure taken off.</em></h2>
            <p>
              We started Maison &amp; Marrow because the best weddings we had seen
              weren&apos;t the most elaborate. They were the ones where the couple
              looked relaxed, and every detail quietly sounded like them.
            </p>
            <p>
              So that&apos;s how we work. We begin with what you love, build a plan
              with room to breathe, and handle the logistics so you can enjoy your
              own day.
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
          <h2>Four steps, <em>no surprises</em></h2>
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
        <p>Tell us your date and a feeling. We&apos;ll take it from there.</p>
        <Link className="button button-light" href="/contact">
          Get in touch <ArrowRight />
        </Link>
      </section>
    </>
  );
}
