import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { PROJECT_URL } from "@/lib/site";
import { CopyChip, FooterCommand } from "./copy";
import { FaqList } from "./faq";
import { LpIcon, type LpIconName, LpMark } from "./icons";
import { InstallCode } from "./install-code";
import { Showcase } from "./showcase";
import databases from "./shots/databases.jpg";
import deployments from "./shots/deployments.jpg";
import monitoring from "./shots/monitoring.jpg";
import overview from "./shots/overview.jpg";
import { STARS } from "./stars";

/*
 * The landing page, built from the Figma file "VPS PIlot" (page "VPSPilot —
 * Home (Nest style)"). Sizes, colours and timings are the design's. Sections
 * reveal step by step once scrolled into view: MotionRoot sets
 * data-reveal="in", and each .lp-r child fades up after its --d delay, which
 * chains the steps the way the prototype does (each starts as the previous
 * one ends).
 */

/** Reveal timing: delay and duration in seconds, rise in px. */
const r = (d: number, t = 0.45, ry = 24) => ({ "--d": `${d}s`, "--t": `${t}s`, "--ry": `${ry}px` }) as CSSProperties;

const GITHUB = PROJECT_URL;
const DOCS = {
  install: "/docs/getting-started/install",
  firstDeploy: "/docs/getting-started/first-deploy",
  architecture: "/docs/concepts/architecture",
  security: "/docs/concepts/security",
};

function Eyebrow({ children, className, style }: { children: string; className?: string; style?: CSSProperties }) {
  return (
    <p className={`lp-eyebrow ${className ?? ""}`} style={style}>
      {`{ ${children} }`}
    </p>
  );
}

function LightButton({ href, children, small }: { href: string; children: ReactNode; small?: boolean }) {
  const external = href.startsWith("http");
  return (
    <a href={href} className={small ? "lp-btn-light lp-btn-sm" : "lp-btn-light"} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

function DarkButton({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="lp-btn-dark">
      {children}
      <LpIcon name="arrow-up-right" size={16} />
    </Link>
  );
}

function GitHubLink() {
  return (
    <a href={GITHUB} target="_blank" rel="noreferrer" className="lp-gh">
      <LpIcon name="github" size={18} />
      Star on GitHub
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function Hero() {
  return (
    <section className="lp-hero">
      <div className="lp-hero-bg" aria-hidden="true">
        <div className="lp-hero-glow" />
        <div className="lp-hero-shade" />
      </div>
      <div className="lp-hero-navspace" />
      <div className="lp-hero-head">
        <h1 className="lp-hero-h1">
          <span className="lp-mask">
            <span style={{ "--d": "0.35s" } as CSSProperties}>Put your servers</span>
          </span>
          <span className="lp-mask">
            <span style={{ "--d": "1.26s" } as CSSProperties}>on autopilot</span>
          </span>
        </h1>
        <p className="lp-hero-sub lp-in" style={r(2.17, 0.6)}>
          The open-source control plane for the servers you already own. Deploy apps, watch every server and run your databases from one dashboard
          you host yourself.
        </p>
        <div className="lp-ctas lp-in" style={r(2.78, 0.55)}>
          <LightButton href="#install">
            Get started
            <LpIcon name="arrow-right" size={16} />
          </LightButton>
          <GitHubLink />
        </div>
      </div>
      <div className="lp-hero-bottom lp-in" style={r(3.34, 0.6)}>
        <CopyChip />
        <dl className="lp-hero-facts">
          <div>
            <dt>License</dt>
            <dd>Apache-2.0</dd>
          </div>
          <div>
            <dt>Install</dt>
            <dd>One command</dd>
          </div>
          <div>
            <dt>Inbound ports</dt>
            <dd>None</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stack, what it is, feature cards                                    */
/* ------------------------------------------------------------------ */

const TECH = ["Ubuntu", "Debian", "Docker", "Node.js", "Next.js", "Bun", "Python", "FastAPI", "Go", "Rust", "PostgreSQL", "MySQL", "MariaDB", "Redis"];

export function Stack() {
  return (
    <section className="lp-stack" data-reveal>
      <Eyebrow className="lp-r" style={r(0, 0.45, 20)}>
        Runs the stack you already use
      </Eyebrow>
      <ul className="lp-stack-grid">
        {TECH.map((t, i) => (
          // Columns come in left to right, both rows of a column together.
          <li key={t} className="lp-r" style={r(0.46 + (i % 7) * 0.36, 0.35, 20)}>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function WhatIs() {
  return (
    <section className="lp-what" data-reveal>
      <div className="lp-wrap lp-split">
        <div className="lp-split-l">
          <Eyebrow className="lp-r" style={r(0, 0.45, 28)}>
            Why VPSPilot
          </Eyebrow>
          <h2 className="lp-h2 lp-r" style={r(0.46, 0.6, 28)}>
            One dashboard for the servers you already pay for, <span className="lp-dim">from one VPS to the whole fleet</span>
          </h2>
        </div>
        <p className="lp-lead lp-split-r lp-r" style={r(1.07, 0.5, 28)}>
          SSH sessions, crontabs, hand-copied nginx configs, backup scripts nobody checks and a passwords file. VPSPilot puts all of it in one dashboard
          you host yourself, with every change in the audit log.
        </p>
      </div>
    </section>
  );
}

// Final spot, the stacked spot they fan out from, and tilt (design px, degrees).
const CARDS: { title: string; icon: LpIconName; x: number; y: number; sx: number; sy: number; rot: number }[] = [
  { title: "Push to deploy", icon: "branch", x: 42, y: 58, sx: 572, sy: 69, rot: -3 },
  { title: "Health-checked releases", icon: "activity", x: 214, y: 47, sx: 578, sy: 66, rot: 4 },
  { title: "Pull request previews", icon: "pr", x: 412, y: 76, sx: 584, sy: 63, rot: -2 },
  { title: "One-click rollback", icon: "undo", x: 588, y: 55, sx: 590, sy: 60, rot: 3 },
  { title: "Alert rules", icon: "bell", x: 787, y: 62, sx: 596, sy: 63, rot: -4 },
  { title: "Encrypted backups", icon: "archive", x: 962, y: 44, sx: 602, sy: 66, rot: 2 },
  { title: "Outbound-only agents", icon: "arrow-up-right", x: 1158, y: 54, sx: 608, sy: 69, rot: -3 },
];

/** Seven tilted cards: they fade in as a stacked deck, then fan out. */
export function FeatureCards() {
  return (
    <section className="lp-cards-wrap" data-reveal aria-label="Features">
      <ul className="lp-cards">
        {CARDS.map((c) => (
          <li
            key={c.title}
            className="lp-card"
            style={{ "--x": c.x, "--y": c.y, "--dx": c.sx - c.x, "--dy": c.sy - c.y, "--rot": `${c.rot}deg` } as CSSProperties}
          >
            <div className="lp-card-face">
              <LpIcon name={c.icon} size={44} stroke={1.25} className="lp-card-icon" />
              <span className="lp-card-title">{c.title}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Statement and the stacked product cards                             */
/* ------------------------------------------------------------------ */

const STATEMENT = ["From a dozen terminals", "to one control plane"];
// "control plane" stays lit after the sweep; the index counts the line break.
const LIT_FROM = STATEMENT[0].length + 1 + "to one ".length;

// Lines -> words -> characters, each with its index in the whole text (the
// sweep lights three characters per step, like the prototype).
const STATEMENT_LINES = (() => {
  let i = 0;
  return STATEMENT.map((line, li) => {
    if (li > 0) i++; // the line break
    return line.split(" ").map((word, wi, all) => [...(wi < all.length - 1 ? `${word} ` : word)].map((ch) => ({ ch, i: i++ })));
  });
})();

function Statement() {
  const lines = STATEMENT_LINES.map((words, li) => (
    <span key={li} className="lp-statement-line">
      {words.map((chars, wi) => (
        <span key={wi} className="lp-word">
          {chars.map(({ ch, i }) => (
            <span key={i} className={i >= LIT_FROM ? "lp-ch lp-ch-keep" : "lp-ch"} style={{ "--s": Math.floor(i / 3) } as CSSProperties}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  ));

  return (
    <section className="lp-statement lp-sticky" style={{ "--h": "820px" } as CSSProperties} data-reveal>
      <div className="lp-stars" aria-hidden="true">
        {STARS.map(([x, y, size, a, b], k) => (
          <span
            key={k}
            style={
              {
                left: `${(x / 1440) * 100}%`,
                top: `${(y / 820) * 100}%`,
                width: size,
                height: size,
                "--a": a,
                "--b": b,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="lp-statement-text">
        <h2 className="lp-statement-h" aria-label={STATEMENT.join(" ")}>
          <span aria-hidden="true">{lines}</span>
        </h2>
        <p className="lp-statement-sub">
          Servers, deploys, domains, logs, backups and secrets in one place you control. No more hopping between boxes to find out what changed.
        </p>
      </div>
    </section>
  );
}

export function Product() {
  return (
    <div className="lp-deck">
      <Statement />
      <div id="product" className="lp-slot lp-sticky" style={{ "--h": "759px", "--pt": "72px" } as CSSProperties}>
        <Showcase
          tone="graphite"
          title="Control plane"
          sub="Every server, app, database and backup on one screen, hosted on a server you own."
          shot={overview}
          alt="The VPSPilot overview: servers, applications, databases, backups and a fleet map."
          tabs={[
            { title: "Fleet at a glance", body: "Servers, applications, databases and backups with their live status.", view: { x: 0, y: 0, w: 900 } },
            { title: "Agents that dial out", body: "Each server runs a small agent that connects over HTTPS. No inbound ports.", view: { x: -658, y: 0, w: 1558 } },
            { title: "Every app in one list", body: "Each application with its repository, status and the server it runs on.", view: { x: -90, y: -120, w: 1350 } },
          ]}
        />
      </div>
      <div id="deploy" className="lp-slot lp-sticky" style={{ "--h": "795px", "--pt": "84px" } as CSSProperties}>
        <Showcase
          tone="indigo"
          title="Push to deploy"
          sub="Builds, health-checks and releases your apps on servers you already pay for."
          shot={deployments}
          alt="The VPSPilot deployments list with each release's status, commit and author."
          tabs={[
            {
              title: "Build from any repository",
              body: "Connect GitHub or any Git URL. Node.js, Bun, Python, Go, Rust, Laravel and static sites are detected, or your Dockerfile is used.",
              view: { x: 0, y: 0, w: 900 },
            },
            { title: "Releases without downtime", body: "A new release takes traffic only after its health check passes.", view: { x: -113, y: -96, w: 1446 } },
            { title: "Roll back in one click", body: "Earlier releases stay on the server, so going back takes seconds.", view: { x: -546, y: -96, w: 1446 } },
          ]}
        />
      </div>
      <div id="monitor" className="lp-slot lp-sticky" style={{ "--h": "783px", "--pt": "96px" } as CSSProperties}>
        <Showcase
          tone="slate"
          title="Know before your users do"
          sub="Every server reports its health. Set a rule once and hear about it the moment it trips."
          shot={monitoring}
          alt="VPSPilot monitoring: CPU, memory and disk charts for each server."
          tabs={[
            { title: "Live metrics and logs", body: "CPU, memory, disk and network for every server, and app logs you can search.", view: { x: 0, y: 0, w: 900 } },
            { title: "Alert rules", body: "A disk filling up, an app logging errors, a site failing its uptime check.", view: { x: -90, y: -210, w: 1350 } },
            { title: "A weekly report", body: "Uptime, deploys, errors, security findings and disk growth in one email.", view: { x: -90, y: 0, w: 1350 } },
          ]}
        />
      </div>
      <div id="databases" className="lp-slot lp-sticky" style={{ "--h": "821px", "--pt": "108px" } as CSSProperties}>
        <Showcase
          tone="graphite"
          title="Your databases, in one tab"
          sub="Create or register PostgreSQL, MySQL, MariaDB and Redis, and keep backups that are restored to prove they work."
          shot={databases}
          alt="VPSPilot databases: PostgreSQL, MySQL and Redis instances with their status and server."
          tabs={[
            { title: "Query and browse", body: "Run SQL from the browser, with read-only roles for people who only need to look.", view: { x: 0, y: 0, w: 900 } },
            { title: "Backups that restore", body: "Encrypted, on your schedule, to S3, R2, Backblaze or Google Drive.", view: { x: -96, y: -32, w: 1446 } },
            { title: "Users and access", body: "Create logins, scope them to one database and rotate passwords in a click.", view: { x: -546, y: -96, w: 1446 } },
          ]}
        />
      </div>
      <div className="lp-deck-end" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Security                                                            */
/* ------------------------------------------------------------------ */

const SECURITY: { title: string; body: string; icon: LpIconName }[] = [
  { title: "Outbound-only agents", body: "Agents dial out over HTTPS. Your servers open no new port.", icon: "arrow-up-right" },
  { title: "Typed jobs, never a shell", body: "Every action is a fixed operation with checked inputs, run by a small root helper.", icon: "terminal" },
  { title: "Two-factor and roles", body: "Authenticator or email codes, recovery codes, and admin and viewer roles.", icon: "key" },
  { title: "An audit log of everything", body: "Who did what, to which server or app, and how it went.", icon: "file" },
  { title: "Secrets encrypted at rest", body: "Environment values, database passwords and backup keys, encrypted with your key.", icon: "lock" },
  { title: "Vulnerability checks", body: "Every app’s dependencies and OS packages, checked daily against OSV.dev.", icon: "shield" },
];

export function Security() {
  return (
    <section id="security" className="lp-security" data-reveal>
      <div className="lp-wrap lp-split lp-split-end">
        <div className="lp-split-l">
          <Eyebrow className="lp-r" style={r(0, 0.45)}>
            Security
          </Eyebrow>
          <h2 className="lp-h2 lp-r" style={r(0.46, 0.6)}>
            Secure by default. <span className="lp-dim">It holds the keys to every server, so it is built like it.</span>
          </h2>
        </div>
        <div className="lp-split-r lp-security-r lp-r" style={r(1.07, 0.45)}>
          <p className="lp-lead">Agents only dial out, every action is a typed job with checked inputs, and every change lands in the audit log.</p>
          <DarkButton href={DOCS.security}>Read the threat model</DarkButton>
        </div>
      </div>
      <ul className="lp-wrap lp-sec-grid">
        {SECURITY.map((s, i) => (
          <li key={s.title} className="lp-sec-cell lp-r" style={r(1.53 + i * 0.36, 0.35)}>
            <span className="lp-sec-icon">
              <LpIcon name={s.icon} size={22} stroke={1.5} />
            </span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Install, numbers, FAQ                                               */
/* ------------------------------------------------------------------ */

export function Install() {
  return (
    <section id="install" className="lp-install" data-reveal>
      <div className="lp-install-glow" aria-hidden="true" />
      <div className="lp-wrap lp-install-row">
        <div className="lp-install-l">
          <Eyebrow className="lp-r" style={r(0, 0.45)}>
            Install
          </Eyebrow>
          <h2 className="lp-h2 lp-h2-lg lp-r" style={r(0.46, 0.6)}>
            One command,
            <br />
            five minutes
          </h2>
          <p className="lp-lead lp-r" style={r(1.07, 0.45)}>
            Install the control plane on a fresh Ubuntu or Debian server, create the owner account, then add each server with a single-use token.
          </p>
          <div className="lp-r" style={r(1.53, 0.4)}>
            <DarkButton href={DOCS.install}>Read the install guide</DarkButton>
          </div>
        </div>
        <div className="lp-install-r lp-r" style={r(1.94, 0.8)}>
          <InstallCode />
        </div>
      </div>
    </section>
  );
}

// Each number rolls up through 0-9 and stops on its value.
const NUMBERS = [
  { value: 0, label: "Inbound ports" },
  { value: 1, label: "Command to install" },
  { value: 4, label: "Database engines" },
  { value: 7, label: "Stacks without a Dockerfile" },
];

export function Numbers() {
  return (
    <section className="lp-numbers-wrap" data-reveal>
      <div className="lp-numbers">
        <div className="lp-numbers-bg" aria-hidden="true">
          <div className="lp-numbers-glow" />
        </div>
        <div className="lp-numbers-l">
          <h2 className="lp-numbers-h lp-r" style={r(0, 0.6)}>
            Your servers,
            <br />
            your rules.
          </h2>
          <p className="lp-r" style={r(0.61, 0.45)}>
            Open source and self-hosted, on servers you control. Apache-2.0 licensed.
          </p>
          <div className="lp-ctas lp-r" style={r(1.07, 0.4)}>
            <LightButton href="#install">
              Get started
              <LpIcon name="arrow-right" size={16} />
            </LightButton>
            <GitHubLink />
          </div>
        </div>
        <dl className="lp-numbers-grid">
          {NUMBERS.map((n) => {
            const reel = Array.from({ length: 10 + n.value + 1 }, (_, k) => k % 10);
            return (
              // The label is first for the dl's sake; CSS puts the number on top.
              <div key={n.label}>
                <dt className="lp-r" style={r(1.48, 1.8)}>
                  {n.label}
                </dt>
                <dd className="lp-reel" aria-label={String(n.value)}>
                  <span aria-hidden="true" style={{ "--n": reel.length - 1 } as CSSProperties}>
                    {reel.map((k, j) => (
                      <span key={j}>{k}</span>
                    ))}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="lp-faq" data-reveal>
      <div className="lp-wrap lp-faq-row">
        <div className="lp-faq-l">
          <Eyebrow className="lp-r" style={r(0, 0.45, 22)}>
            FAQ
          </Eyebrow>
          <h2 className="lp-h2 lp-h2-lg lp-r" style={r(0.46, 0.6, 22)}>
            Questions,
            <br />
            answered
          </h2>
          <p className="lp-lead lp-r" style={r(1.07, 0.45, 22)}>
            Something else?{" "}
            <Link href="/docs" className="lp-inline-link">
              Read the docs
            </Link>{" "}
            or{" "}
            <a href={`${GITHUB}/issues`} target="_blank" rel="noreferrer" className="lp-inline-link">
              open an issue on GitHub
            </a>
            .
          </p>
        </div>
        <FaqList />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

const FOOTER: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Deployments", href: "#deploy" },
      { label: "Monitoring", href: "#monitor" },
      { label: "Databases", href: "#databases" },
      { label: "Security", href: "#security" },
    ],
  },
  {
    title: "Docs",
    links: [
      { label: "Install guide", href: DOCS.install },
      { label: "First deploy", href: DOCS.firstDeploy },
      { label: "Agent protocol", href: DOCS.architecture },
      { label: "Threat model", href: DOCS.security },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: GITHUB },
      { label: "Releases", href: `${GITHUB}/releases` },
      { label: "Changelog", href: `${GITHUB}/commits/main` },
      { label: "Security policy", href: `${GITHUB}/security` },
      { label: "License", href: `${GITHUB}/blob/main/LICENSE` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="lp-footer-wrap" data-reveal>
      <div className="lp-footer">
        <FooterCommand />
        <div className="lp-footer-links">
          <div className="lp-footer-brand">
            <Link href="/" className="lp-wordmark" aria-label="VPSPilot home">
              <LpMark size={28} />
              <span>
                <b>VPS</b>Pilot
              </span>
            </Link>
            <p>The open-source control plane for the servers you already own.</p>
            <LightButton href={GITHUB} small>
              <LpIcon name="github" size={16} />
              Star on GitHub
            </LightButton>
          </div>
          <div className="lp-footer-nav">
            <div className="lp-footer-cols">
              {FOOTER.map((col) => (
                <div key={col.title}>
                  <h3>{col.title}</h3>
                  <ul>
                    {col.links.map((l) => {
                      const external = l.href.startsWith("http");
                      return (
                        <li key={l.label}>
                          <a href={l.href} className="lp-link" {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
                            {l.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <p className="lp-footer-legal">
              <span>Released under Apache-2.0</span> &nbsp; / &nbsp; <span>© 2026 VPSPilot</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
