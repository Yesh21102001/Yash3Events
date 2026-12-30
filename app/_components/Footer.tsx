import Link from "next/link";
import Logo from "./Logo";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./Icons";
import { COPYRIGHT_YEAR, EMAIL, FULL_ADDRESS, INSTAGRAM_URL, PHONE_NUMBERS } from "../_lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link className="footer-wordmark" href="/"><Logo /></Link>
        <p>Event management, exhibitions<br />and live entertainment.</p>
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
        <Link href="/services/conferences">Conferences &amp; product launches</Link>
        <Link href="/services/concerts">Concerts &amp; entertainment</Link>
        <Link href="/services/exhibitions">Exhibitions &amp; promotions</Link>
        <Link href="/services/wedding-planners">Sangeeth &amp; weddings</Link>
        <Link href="/services/birthday-parties">Birthdays &amp; parties</Link>
      </div>
      <div className="footer-column footer-contact">
        <h2>Get in touch</h2>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        {PHONE_NUMBERS.slice(0, 1).map((phone) => (
          <a href={phone.href} key={phone.display}>{phone.display}</a>
        ))}
        <span>{FULL_ADDRESS}</span>
        <div className="social-links">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://www.facebook.com/sankar.tamada.58?rdid=avfH9EZ3q9DUbpz1&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CadtFzWe2%2F#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FacebookIcon />
          </a>
          <a
            href="https://youtube.com/@madhavaraotamada4714?si=-TAL10XQPoFffCE-"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
          >
            <YouTubeIcon />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © Yash3Events {COPYRIGHT_YEAR} | Designed and developed by{" "}
          <a className="footer-credit" href="https://hosthive.online" target="_blank" rel="noopener noreferrer">Host Hive</a>
        </span>
      </div>
    </footer>
  );
}
