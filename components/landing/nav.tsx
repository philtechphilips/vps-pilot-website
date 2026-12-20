"use client";

import Link from "next/link";
import { useState } from "react";
import { PROJECT_URL } from "@/lib/site";
import { LpIcon, LpMark } from "./icons";

export const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Docs", href: "/docs" },
  { label: "Install", href: "#install" },
  { label: "FAQ", href: "#faq" },
  { label: "Changelog", href: `${PROJECT_URL}/commits/main`, external: true },
];

/** Floating pill nav, fixed over the page. Slides down once on load. */
export function LandingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="lp-nav" data-open={open || undefined}>
      <div className="lp-nav-bar">
        <Link href="/" aria-label="VPSPilot home" className="lp-nav-logo">
          <LpMark size={30} />
        </Link>
        <nav aria-label="Main" className="lp-nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="lp-link" {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="lp-nav-end">
          <a href={PROJECT_URL} target="_blank" rel="noreferrer" aria-label="VPSPilot on GitHub" className="lp-nav-gh">
            <LpIcon name="github" size={20} />
          </a>
          <a href="#install" className="lp-nav-cta">
            Get started
          </a>
          <button type="button" className="lp-nav-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Main" className="lp-nav-sheet">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
