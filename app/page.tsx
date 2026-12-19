import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./_components/Icons";
import ServiceGrid from "./_components/ServiceGrid";
import { faqs, moments, promises, steps } from "./_lib/content";
import { stagger } from "./_lib/site";

const heroSlides = [
  "photo-1591604466107-ec97de577aff",
  "photo-1583939003579-730e3918a45a",
  "photo-1522673607200-164d1b6ce486",
];

const marquee = [
  "Full planning",
  "Partial planning",
  "On-the-day coordination",
  "The Cotswolds & beyond",
  "Calm, considered, yours",
];

export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Wedding planners · The Cotswolds</p>
            <h1>
              <span className="line"><span>All the feeling.</span></span>
              <span className="line"><span><em>None of the fuss.</em></span></span>
            </h1>
            <p className="hero-description">
              A day that feels like the two of you, not a checklist someone else
              wrote. We&apos;ll mind the details and leave room for the good bits.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/contact">
                Plan your day <ArrowRight />
              </Link>
              <Link className="text-link" href="/#services">
                Explore services <ArrowRight />
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-arch" role="img" aria-label="Wedding photographs: a smiling couple, a confetti kiss and a veil in the wind">
              {heroSlides.map((id) => (
                <div
                  className="hero-slide"
                  key={id}
                  style={{ backgroundImage: `url(https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&h=1220&q=85)` }}
                />
              ))}
            </div>
            <div className="hero-arch-small" role="img" aria-label="A wedding table dressed with flowers" />
            <div className="hero-badge">
              <span>Weddings &amp; coordination</span>
              <strong>The Cotswolds &amp; beyond</strong>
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
          <p className="eyebrow">A NOTE ON HOW WE WORK</p>
          <h2>A good day isn&apos;t <em>a performance.</em></h2>
          <p className="promise-intro">
            It should feel like your people, your place, your pace. We&apos;ll help
            you make the decisions that matter, then take the running order off your hands.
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
          <p className="eyebrow">PICK THE HELP YOU NEED</p>
          <h2>Ways to work <em>together</em></h2>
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
          <h2>From hello to <em>happily ever after</em></h2>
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
          <p className="eyebrow">THE LITTLE THINGS</p>
          <h2>Moments, <em>kept close</em></h2>
        </div>
        <div className="moments-grid">
          {moments.map((m, i) => (
            <div
              className={`moment ${m.cls}`}
              role="img"
              aria-label={m.alt}
              key={m.id}
              data-reveal="image"
              style={stagger(i % 4)}
            >
              <div
                className="moment-img"
                style={{ backgroundImage: `url(https://images.unsplash.com/${m.id}?auto=format&fit=crop&w=900&q=80)` }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="testimonial-section" id="testimonials" data-reveal>
        <p className="eyebrow">THE SHORT VERSION</p>
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>
          We won&apos;t plan our idea of a perfect wedding. We&apos;ll help you make
          yours, then make sure you&apos;re there for every minute of it.
        </blockquote>
        <p className="quote-credit">YASH3EVENTS <span>·</span> INDEPENDENT PLANNERS</p>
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
        <div className="contact-image" role="img" aria-label="A bride and groom sharing a quiet moment on their wedding day" data-reveal="image" />
        <div className="contact-copy" data-reveal style={stagger(1)}>
          <p className="eyebrow">NO BIG PITCH. JUST A CHAT.</p>
          <h2>So, what are<br /><em>you dreaming up?</em></h2>
          <p>
            Tell us what you know so far, even if it&apos;s only a date and a
            feeling. We&apos;ll take it from there, together.
          </p>
          <Link className="button button-dark" href="/contact">
            Get in touch <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
