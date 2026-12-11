import type { Metadata } from "next";
import ContactForm from "../_components/ContactForm";
import { faqs } from "../_lib/content";
import { EMAIL, ENQUIRY_MESSAGE, PHONE_DISPLAY, PHONE_HREF, stagger, waLink } from "../_lib/site";

export const metadata: Metadata = {
  title: "Contact | Maison & Marrow",
  description: "Tell us about your wedding. Message us on WhatsApp, email or phone.",
};

export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow" data-reveal>CONTACT</p>
        <h1 data-reveal style={stagger(1)}>Tell us what you&apos;re <em>dreaming up.</em></h1>
        <p className="lede" data-reveal style={stagger(2)}>
          No big pitch. Share what you know so far, even if it&apos;s only a date
          and a feeling, and we&apos;ll take it from there.
        </p>
      </section>

      <section className="section contact-page">
        <div className="contact-layout">
          <aside className="contact-details" data-reveal>
            <h2>Say hello</h2>
            <ul>
              <li>
                <span>WhatsApp</span>
                <a href={waLink(ENQUIRY_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  Message us
                </a>
              </li>
              <li>
                <span>Email</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <span>Phone</span>
                <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              </li>
              <li>
                <span>Based in</span>
                The Cotswolds, travelling anywhere
              </li>
            </ul>
          </aside>
          <div className="contact-form-wrap" data-reveal style={stagger(1)}>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="faq-section contact-faq">
        <div className="section-title" data-reveal>
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>Before you <em>write</em></h2>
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
    </>
  );
}
