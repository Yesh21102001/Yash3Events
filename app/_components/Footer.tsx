import Link from "next/link";
import Logo from "./Logo";
import { COPYRIGHT_YEAR, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "../_lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link className="footer-wordmark" href="/"><Logo /></Link>
        <p>Event management, exhibitions<br />and live entertainment.</p>
        <div className="social-links">
          <Link href="/contact" aria-label="Instagram">ig</Link>
          <Link href="/contact" aria-label="Pinterest">p</Link>
        </div>
      </div>
      <div className="footer-column">
        <h2>Explore</h2>
        <Link href="/about">About us</Link>
        <Link href="/services">Services</Link>
        <Link href="/#moments">Portfolio</Link>
        <Link href="/#faq">FAQ</Link>
      </div>
      <div className="footer-column">
        <h2>Services</h2>
        <Link href="/services">Conferences &amp; product launches</Link>
        <Link href="/services">Concerts &amp; entertainment</Link>
        <Link href="/services">Exhibitions &amp; promotions</Link>
        <Link href="/services">Sangeeth &amp; weddings</Link>
        <Link href="/services">Birthdays &amp; parties</Link>
      </div>
      <div className="footer-column footer-contact">
        <h2>Get in touch</h2>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
        <Link href="/contact">Contact page</Link>
      </div>
      <div className="footer-bottom">
        <span>© Yash3Events {COPYRIGHT_YEAR}</span>
        <span>Made with care, always.</span>
        <Link href="/">Privacy policy</Link>
      </div>
    </footer>
  );
}
