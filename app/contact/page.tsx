import type { Metadata } from "next";
import { Fragment } from "react";
import JsonLd from "../_components/JsonLd";
import { breadcrumbs, pageMetadata } from "../_lib/seo";
import ContactForm from "../_components/ContactForm";
import { faqs } from "../_lib/content";
import { EMAIL, ENQUIRY_MESSAGE, FULL_ADDRESS, PHONE_NUMBERS, stagger, waLink } from "../_lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Event Planners in Visakhapatnam | Yash3Events",
  description:
    "Contact Yash3Events in Madhuravada, Visakhapatnam. Message us on WhatsApp, email or call 9390333310 about your event.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Contact", path: "/contact" }])} />
      <section className="page-hero">
        <p className="eyebrow" data-reveal>CONTACT</p>
        <h1 data-reveal style={stagger(1)}>Tell us about <em>your event.</em></h1>
        <p className="lede" data-reveal style={stagger(2)}>
          Share your preferred date, location and guest count. If you’re still exploring options, tell us what you have in mind.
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
                <div>
                  {PHONE_NUMBERS.map((phone, index) => (
                    <Fragment key={phone.display}>
                      {index > 0 ? ", " : ""}
                      <a href={phone.href}>{phone.display}</a>
                    </Fragment>
                  ))}
                </div>
              </li>
              <li>
                <span>Address</span>
                {FULL_ADDRESS}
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
