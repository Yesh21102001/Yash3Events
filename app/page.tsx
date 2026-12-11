const ArrowUpRight = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const ArrowRight = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
    <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const services = [
  {
    name: "Full Service Planning",
    detail: "From first venue visit to the last song of the night.",
    image: "full-planning",
  },
  {
    name: "Partial Planning",
    detail: "You lead the plans; we help tie every loose end.",
    image: "partial-planning",
  },
  {
    name: "On-the-Day Coordination",
    detail: "A steady pair of hands, from the first guest to the final taxi.",
    image: "coordination",
  },
];

const promises = [
  {
    icon: "01",
    title: "Your taste, not a template",
    description: "We start with what you love, not a look we saw online.",
  },
  {
    icon: "02",
    title: "One familiar face",
    description: "You work directly with the planner who knows your day.",
  },
  {
    icon: "03",
    title: "A plan with breathing room",
    description: "The essentials are covered. The lovely surprises can happen.",
  },
  {
    icon: "04",
    title: "Calm on the day",
    description: "We handle the timings. You get to be in the photographs.",
  },
];

const steps = [
  {
    title: "A first conversation",
    description: "A relaxed call to hear your ideas, your date and what matters most.",
  },
  {
    title: "A plan that fits",
    description: "We shape a clear scope, timeline and budget around the two of you.",
  },
  {
    title: "The details, handled",
    description: "Venues, suppliers and schedules are booked, checked and kept on track.",
  },
  {
    title: "Your day, unhurried",
    description: "We run the day itself so you can simply be there for it.",
  },
];

const faqs = [
  {
    q: "How far ahead should we get in touch?",
    a: "Ideally 9–12 months before the day, but we have helped couples with far less. Get in touch and we will tell you honestly what is possible.",
  },
  {
    q: "Do you only work in the Cotswolds?",
    a: "The Cotswolds is home, but we travel. Tell us where you are dreaming of and we will take it from there.",
  },
  {
    q: "Can we hire you for just the wedding day?",
    a: "Yes. Our on-the-day coordination covers timings, suppliers and guests so you can relax.",
  },
  {
    q: "How is pricing worked out?",
    a: "It depends on the service, guest count and the amount of support you need. We will give you a clear quote after our first conversation.",
  },
];

const moments = [
  { id: "photo-1522673607200-164d1b6ce486", alt: "A bride and groom in a windswept veil, in black and white", cls: "moment-a" },
  { id: "photo-1465495976277-4387d4b0b4c6", alt: "Clasped hands with wedding rings and a peach bouquet", cls: "moment-b" },
  { id: "photo-1519741497674-611481863552", alt: "A bouquet held beside a groom in a suit", cls: "moment-c" },
  { id: "photo-1469371670807-013ccf25f16a", alt: "A garden aisle lined with flower arrangements", cls: "moment-d" },
  { id: "photo-1460978812857-470ed1c77af0", alt: "Two chairs dressed with flowers on a lawn", cls: "moment-e" },
  { id: "photo-1525258946800-98cfd641d0de", alt: "A peach and white rose bridal bouquet", cls: "moment-f" },
  { id: "photo-1529636798458-92182e662485", alt: "A floral arch draped in soft fabric", cls: "moment-g" },
  { id: "photo-1606800052052-a08af7148866", alt: "Two gold wedding rings resting together", cls: "moment-h" },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Maison & Marrow home">
          <span className="wordmark-symbol">M<span>·</span>M</span>
          <span className="wordmark-name">MAISON &amp; MARROW</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#weddings">Portfolio</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="mailto:hello@maisonandmarrow.com">
          Enquire now
        </a>
        <details className="mobile-menu">
          <summary aria-label="Open menu">
            <span /><span /><span />
          </summary>
          <nav className="mobile-menu-panel" aria-label="Mobile navigation">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#weddings">Portfolio</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a className="button button-dark" href="mailto:hello@maisonandmarrow.com">Enquire now</a>
          </nav>
        </details>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">WEDDINGS, WITH THE PRESSURE TAKEN OFF</p>
            <h1>All the feeling.<br /><em>None of the fuss.</em></h1>
            <p className="hero-description">
              A day that feels like the two of you — not a checklist someone
              else wrote. We&apos;ll mind the details and leave room for the good bits.
            </p>
            <a className="button button-dark" href="mailto:hello@maisonandmarrow.com">
              Tell us what you&apos;re planning <ArrowRight />
            </a>
          </div>
          <div className="hero-caption">A GARDEN CELEBRATION · THE COTSWOLDS</div>
          <a href="#about" className="scroll-cue" aria-label="Scroll to discover">
            <span />
          </a>
        </section>

        <section className="promise-section" id="about">
          <p className="eyebrow">A NOTE ON HOW WE WORK</p>
          <h2>A good day isn&apos;t <em>a performance.</em></h2>
          <p className="promise-intro">
            It should feel like your people, your place, your pace. We&apos;ll help
            you make the decisions that matter, then take the running order off your hands.
          </p>
          <div className="promise-grid">
            {promises.map((promise) => (
              <article className="promise-item" key={promise.title}>
                <span className="promise-icon" aria-hidden="true">{promise.icon}</span>
                <h3>{promise.title}</h3>
                <p>{promise.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-title">
            <p className="eyebrow">PICK THE HELP YOU NEED</p>
            <h2>Ways to work <em>together</em></h2>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <a className={`service-card ${service.image}`} href="mailto:hello@maisonandmarrow.com" key={service.name}>
                <span className="service-number">0{index + 1}</span>
                <div className="service-copy">
                  <h3>{service.name}</h3>
                  <p>{service.detail}</p>
                  <span className="service-link">LEARN MORE <ArrowRight /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="process-section" id="process">
          <div className="section-title">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>From hello to <em>happily ever after</em></h2>
          </div>
          <ol className="process-grid">
            {steps.map((step, index) => (
              <li className="process-step" key={step.title}>
                <span className="process-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="featured-section" id="weddings">
          <div className="featured-copy">
            <p className="eyebrow">FROM THE PHOTO ALBUM</p>
            <h2>The days we<br /><em>still talk about.</em></h2>
            <p>
              Garden vows, long tables, a dance floor that stayed full. A few
              glimpses of celebrations, each one its own kind of lovely.
            </p>
            <a className="button button-dark" href="mailto:hello@maisonandmarrow.com">
              View our portfolio <ArrowRight />
            </a>
          </div>
          <div className="featured-gallery" aria-label="A selection of wedding celebrations">
            <div className="gallery-photo gallery-main" role="img" aria-label="Newlyweds celebrating in a garden" />
            <div className="gallery-photo gallery-side-one" role="img" aria-label="Candlelit outdoor wedding dinner" />
            <div className="gallery-photo gallery-side-two" role="img" aria-label="An elegant wedding table with flowers" />
            <div className="gallery-controls" aria-hidden="true"><span>‹</span><span>›</span></div>
          </div>
        </section>

        <section className="moments-section" id="moments">
          <div className="section-title">
            <p className="eyebrow">THE LITTLE THINGS</p>
            <h2>Moments, <em>kept close</em></h2>
          </div>
          <div className="moments-grid">
            {moments.map((m) => (
              <div
                className={`moment ${m.cls}`}
                role="img"
                aria-label={m.alt}
                key={m.id}
                style={{ backgroundImage: `url(https://images.unsplash.com/${m.id}?auto=format&fit=crop&w=900&q=80)` }}
              />
            ))}
          </div>
        </section>

        <section className="testimonial-section" id="testimonials">
          <p className="eyebrow">THE SHORT VERSION</p>
          <span className="quote-mark" aria-hidden="true">“</span>
          <blockquote>
            We won&apos;t plan our idea of a perfect wedding. We&apos;ll help you make
            yours — then make sure you&apos;re there for every minute of it.
          </blockquote>
          <p className="quote-credit">MAISON &amp; MARROW <span>·</span> INDEPENDENT PLANNERS</p>
          <div className="quote-dots" aria-hidden="true"><i /><i /><i /></div>
        </section>

        <section className="faq-section" id="faq">
          <div className="section-title">
            <p className="eyebrow">GOOD TO KNOW</p>
            <h2>Questions, <em>answered</em></h2>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details className="faq-item" key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-image" role="img" aria-label="A bride and groom sharing a quiet moment on their wedding day" />
          <div className="contact-copy">
            <p className="eyebrow">NO BIG PITCH. JUST A CHAT.</p>
            <h2>So, what are<br /><em>you dreaming up?</em></h2>
            <p>
              Tell us what you know so far — even if it&apos;s only a date and a
              feeling. We&apos;ll take it from there, together.
            </p>
            <a className="button button-dark" href="mailto:hello@maisonandmarrow.com">
              Get in touch <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <a className="footer-wordmark" href="#home">MAISON <i>&amp;</i> MARROW</a>
          <p>Independent wedding planning.<br />Cotswolds &amp; wherever you take us.</p>
          <div className="social-links"><a href="#contact" aria-label="Instagram">ig</a><a href="#contact" aria-label="Pinterest">p</a></div>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <a href="#about">Our approach</a>
          <a href="#services">Services</a>
          <a href="#weddings">Portfolio</a>
          <a href="#testimonials">Our promise</a>
        </div>
        <div className="footer-column">
          <h2>Services</h2>
          <a href="#services">Full wedding planning</a>
          <a href="#services">Partial planning</a>
          <a href="#services">On-the-day coordination</a>
        </div>
        <div className="footer-column footer-contact">
          <h2>Get in touch</h2>
          <a href="mailto:hello@maisonandmarrow.com">hello@maisonandmarrow.com</a>
          <a href="tel:+441234567890">+44 (0) 1234 567 890</a>
          <span>Cotswolds &amp; beyond</span>
        </div>
        <div className="footer-bottom">
          <span>© MAISON &amp; MARROW 2025</span>
          <span>Made with care, always.</span>
          <a href="#home">Privacy policy</a>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href="https://wa.me/441234567890?text=Hello%20Maison%20%26%20Marrow%2C%20we%27d%20love%20to%20chat%20about%20our%20wedding."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </>
  );
}
