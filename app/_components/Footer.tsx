import Link from "next/link";
import { COPYRIGHT_YEAR, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "../_lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link className="footer-wordmark" href="/">MAISON <i>&amp;</i> MARROW</Link>
        <p>Independent wedding planning.<br />Cotswolds &amp; wherever you take us.</p>
        <div className="social-links">
          <Link href="/contact" aria-label="Instagram">ig</Link>
          <Link href="/contact" aria-label="Pinterest">p</Link>
        </div>
      </div>
      <div className="footer-column">
        <h2>Explore</h2>
        <Link href="/about">About us</Link>
        <Link href="/#services">Services</Link>
        <Link href="/#moments">Portfolio</Link>
        <Link href="/#faq">FAQ</Link>
      </div>
      <div className="footer-column">
        <h2>Services</h2>
        <Link href="/#services">Full wedding planning</Link>
        <Link href="/#services">Partial planning</Link>
        <Link href="/#services">On-the-day coordination</Link>
      </div>
      <div className="footer-column footer-contact">
        <h2>Get in touch</h2>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
        <Link href="/contact">Contact page</Link>
      </div>
      <div className="footer-bottom">
        <span>© MAISON &amp; MARROW {COPYRIGHT_YEAR}</span>
        <span>Made with care, always.</span>
        <Link href="/">Privacy policy</Link>
      </div>
    </footer>
  );
}
