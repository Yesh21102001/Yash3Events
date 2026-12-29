import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./_components/Icons";
import JsonLd from "./_components/JsonLd";
import ServiceGrid from "./_components/ServiceGrid";
import { faqs, moments, promises, services, steps } from "./_lib/content";
import { pageMetadata } from "./_lib/seo";
import { stagger } from "./_lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Event Management Company in Visakhapatnam | Yash3Events",
  description:
    "Yash3Events is a Visakhapatnam (Vizag) event management company for conferences, exhibitions, concerts, product launches, naval events and weddings.",
  path: "/",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const heroSlides = ["portfolio-suryodaya-entrance", "led-entrance", "gold-reception", "portfolio-stage"];

const marquee = services.map((service) => service.name);

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Event management company in Visakhapatnam</p>
            <h1>
              <span className="line"><span>Your event,</span></span>
              <span className="line"><span><em>start to finish.</em></span></span>
            </h1>
            <p className="hero-description">
              We plan conferences, exhibitions, concerts and celebrations in Vizag. Our team handles everything from venue layouts and stage lighting to artist bookings and guest arrivals.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/contact">
                Plan your event <ArrowRight />
              </Link>
              <Link className="text-link" href="/#services">
                Explore services <ArrowRight />
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-arch" role="img" aria-label="Suryodaya entrance, LED tunnel, reception tables and concert stage">
              {heroSlides.map((id, index) => (
                <Image
                  className="hero-slide"
                  key={id}
                  src={`/images/${id}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 400px, 50vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
              ))}
            </div>
            <div className="hero-arch-small" aria-hidden="true">
              {heroSlides.map((_, index) => {
                const id = heroSlides[(index + 2) % heroSlides.length];
                return (
                  <Image
                    key={id}
                    className="hero-slide"
                    src={`/images/${id}.webp`}
                    alt=""
                    fill
                    sizes="184px"
                  />
                );
              })}
            </div>
            <div className="hero-badge">
              <span>Yash3 Events</span>
              <strong>Events &amp; Exhibitions</strong>
            </div>
            <div className="hero-seal" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="seal-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                </defs>
                <text>
                  <textPath href="#seal-circle" textLength="280" lengthAdjust="spacing">
                    PLAN · CELEBRATE · REMEMBER ·
                  </textPath>
                </text>
              </svg>
              <span>Y3</span>
            </div>
          </div>
        </div>

        <div className="hero-marquee" aria-hidden="true">
          <div className="hero-marquee-track">
            {[0, 1].map((n) => (
              <ul key={n}>
                {marquee.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="promise-section" id="about">
        <div data-reveal>
          <p className="eyebrow">HOW WE WORK</p>
          <h2>It starts with <em>your audience.</em></h2>
          <p className="promise-intro">
            At a conference, delegates need a clear route from registration to their seats. At a concert, everyone wants a good view of the stage. We plan each space around the people using it.
          </p>
        </div>
        <div className="promise-grid">
          {promises.map((promise, i) => (
            <article className="promise-item" key={promise.title} data-reveal style={stagger(i)}>
              <span className="promise-icon" aria-hidden="true">{promise.icon}</span>
              <h3>{promise.title}</h3>
              <p>{promise.description}</p>
            </article>
          ))}
        </div>
        <Link className="text-link" href="/about" data-reveal>
          More about us <ArrowRight />
        </Link>
      </section>

      <section className="services-section" id="services">
        <div className="section-title" data-reveal>
          <p className="eyebrow">OUR SERVICES</p>
          <h2>What we <em>do</em></h2>
        </div>
        <ServiceGrid limit={6} />
        <div className="services-more" data-reveal>
          <Link className="button button-dark" href="/services">
            View all services <ArrowRight />
          </Link>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-title" data-reveal>
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>From the first call to <em>event day</em></h2>
        </div>
        <ol className="process-grid">
          {steps.map((step, index) => (
            <li className="process-step" key={step.title} data-reveal style={stagger(index)}>
              <span className="process-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="featured-section" id="weddings">
        <div className="featured-copy" data-reveal>
          <p className="eyebrow">NAVAL BASE EVENTS</p>
          <h2>Bringing naval<br /><em>families together.</em></h2>
          <p>
            We plan and set up events at naval bases, from Diwali celebrations
            to formal receptions. We design the entrance, lighting and décor
            to suit the occasion and the people gathering there.
          </p>
          <Link className="button button-dark" href="/#moments">
            View our portfolio <ArrowRight />
          </Link>
        </div>
        <div className="featured-gallery" aria-label="Naval event entrance and photo booths" data-reveal="image" style={stagger(1)}>
          <div className="gallery-photo gallery-main">
            <Image
              src="/images/trident-entrance.webp"
              alt="Palm-lined red carpet at the OP Trident Nite 2026 entrance"
              fill
              sizes="(max-width: 640px) 88vw, (max-width: 800px) 51vw, (max-width: 1364px) 30vw, 374px"
            />
          </div>
          <div className="gallery-photo">
            <Image
              src="/images/sahara-milan.webp"
              alt="Floral photo booth for Annual Sahara Milan 2026, Eastern Region"
              fill
              sizes="(max-width: 640px) 88vw, (max-width: 800px) 38vw, (max-width: 1364px) 22vw, 277px"
            />
          </div>
          <div className="gallery-photo">
            <Image
              src="/images/nautical-booth.webp"
              alt="Nautical photo booth with a white scooter, sailing ship and lighthouse"
              fill
              sizes="(max-width: 640px) 88vw, (max-width: 800px) 38vw, (max-width: 1364px) 22vw, 277px"
            />
          </div>
        </div>
      </section>

      <section className="moments-section" id="moments">
        <div className="section-title" data-reveal>
          <p className="eyebrow">EVENT PORTFOLIO</p>
          <h2>Stages, spaces <em>and celebrations</em></h2>
        </div>
        <div className="moments-grid">
          {moments.map((m, i) => (
            <div
              className={`moment ${m.cls}`}
              key={m.src}
              data-reveal="image"
              style={stagger(i % 4)}
            >
              <Image
                className="moment-img"
                src={m.src}
                alt={m.alt}
                fill
                quality={90}
                sizes={
                  m.cls === "moment-a" || m.cls === "moment-h"
                    ? "(max-width: 520px) 88vw, (max-width: 1364px) 44vw, 600px"
                    : m.cls === "moment-f"
                      ? "(max-width: 1364px) 44vw, 600px"
                      : "(max-width: 520px) 44vw, (max-width: 1364px) 22vw, 300px"
                }
              />
            </div>
          ))}
        </div>
      </section>

      <section className="testimonial-section" id="testimonials" data-reveal>
        <p className="eyebrow">THE SHORT VERSION</p>
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>
          The best time to spot a blocked sightline, a long queue or a missed lighting cue is before the doors open. That’s why we walk through the event from a guest’s point of view.
        </blockquote>
        <p className="quote-credit">YASH3EVENTS <span>·</span> EVENT MANAGEMENT</p>
      </section>

      <section className="faq-section" id="faq">
        <div className="section-title" data-reveal>
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>Questions, <em>answered</em></h2>
        </div>
        <div className="faq-list" data-reveal>
          {faqs.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-image" data-reveal="image">
          <Image
            src="/images/portfolio-reception.webp"
            alt="A decorated banquet hall set up for an event"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </div>
        <div className="contact-copy" data-reveal style={stagger(1)}>
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>What are you<br /><em>planning?</em></h2>
          <p>
            Share your event type, preferred date and expected attendance. We can help you choose a venue, plan the setup and work out a budget.
          </p>
          <Link className="button button-dark" href="/contact">
            Get in touch <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
