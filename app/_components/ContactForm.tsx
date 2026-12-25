"use client";

import { useState } from "react";
import { WhatsAppIcon } from "./Icons";
import { ENQUIRY_MESSAGE, waLink } from "../_lib/site";
import { services } from "../_lib/content";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const lines = [
      ENQUIRY_MESSAGE,
      "",
      `Name: ${get("names")}`,
      get("date") ? `Date: ${get("date")}` : "",
      get("venue") ? `Location / venue: ${get("venue")}` : "",
      get("service") ? `Interested in: ${get("service")}` : "",
      "",
      get("message"),
    ].filter((line, i, all) => line !== "" || (all[i - 1] !== "" && i !== all.length - 1));
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="names">Your name</label>
          <input id="names" name="names" type="text" autoComplete="name" required placeholder="e.g. Priya Rao" />
        </div>
        <div className="field">
          <label htmlFor="date">Event date</label>
          <input id="date" name="date" type="text" placeholder="Or a rough idea, e.g. June 2027" />
        </div>
        <div className="field">
          <label htmlFor="venue">Location or venue</label>
          <input id="venue" name="venue" type="text" placeholder="City or venue name" />
        </div>
        <div className="field">
          <label htmlFor="service">Service of interest</label>
          <select id="service" name="service" defaultValue="">
            <option value="">Not sure yet</option>
            {services.map((service) => (
              <option key={service.name}>{service.name}</option>
            ))}
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="message">Event details</label>
          <textarea id="message" name="message" rows={5} required placeholder="Tell us about your event, expected attendance and the support you need." />
        </div>
      </div>
      <button className="button button-whatsapp" type="submit">
        <WhatsAppIcon /> Send on WhatsApp
      </button>
      <p className="form-note" role="status">
        {sent
          ? "WhatsApp should have opened with your message ready. Just press send."
          : "This opens WhatsApp with your message ready to send."}
      </p>
    </form>
  );
}
