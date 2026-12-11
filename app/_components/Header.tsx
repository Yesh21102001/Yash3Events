"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ENQUIRY_MESSAGE, waLink } from "../_lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#moments", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);
  const enquiry = waLink(ENQUIRY_MESSAGE);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${hidden && !open ? " is-hidden" : ""}`}>
      <Link className="wordmark" href="/" aria-label="Maison & Marrow home" onClick={close}>
        <span className="wordmark-symbol">M<span>·</span>M</span>
        <span className="wordmark-name">MAISON &amp; MARROW</span>
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>

      <a className="header-cta" href={enquiry} target="_blank" rel="noopener noreferrer">
        Enquire now
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>

      <nav
        id="mobile-panel"
        className={`mobile-panel${open ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={close}
            tabIndex={open ? 0 : -1}
            style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
          >
            {l.label}
          </Link>
        ))}
        <a
          className="button button-dark"
          href={enquiry}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={open ? 0 : -1}
          onClick={close}
        >
          Enquire on WhatsApp
        </a>
      </nav>
    </header>
  );
}
