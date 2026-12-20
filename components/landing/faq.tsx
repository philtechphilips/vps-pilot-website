"use client";

import { type CSSProperties, useState } from "react";

const FAQS = [
  {
    q: "Where does VPSPilot run?",
    a: "On a server you own. The installer sets up the dashboard, API, database and HTTPS on one Ubuntu or Debian machine, and that machine can host apps too.",
  },
  {
    q: "Do I need to open any ports on my servers?",
    a: "No. The agent on each server makes outbound HTTPS requests to your control plane and never listens for connections.",
  },
  {
    q: "What can I deploy?",
    a: "Anything with a Dockerfile or a Compose file. Without one, Node.js, Bun, Python, Go, Rust, Laravel and static sites are detected and built for you, and Node.js and Python apps can also run natively under systemd.",
  },
  {
    q: "What happens if the control plane goes down?",
    a: "Your apps keep running. Agents retry quietly and catch up when the control plane is back, and each job is checked against the server's real state.",
  },
  {
    q: "Is it free?",
    a: "Yes. VPSPilot is open source under the Apache License 2.0 and self-hosted, so you only pay for the servers you already rent.",
  },
];

/** Accordion; the first answer starts open. Items reveal one after another (see landing.css). */
export function FaqList() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  return (
    <div className="lp-faq-list">
      {FAQS.map((f, i) => {
        const isOpen = open.has(i);
        return (
          <div key={f.q} className="lp-faq-item lp-r" data-open={isOpen || undefined} style={{ "--d": `${1.53 + i * 0.36}s`, "--t": "0.35s", "--ry": "22px" } as CSSProperties}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                className="lp-faq-q"
                onClick={() =>
                  setOpen((s) => {
                    const next = new Set(s);
                    if (next.has(i)) next.delete(i);
                    else next.add(i);
                    return next;
                  })
                }
              >
                <span>{f.q}</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4583" strokeLinecap="round" aria-hidden="true" className="lp-faq-icon">
                  <path d="M4.17 10h11.66" />
                  <path d="M10 4.17v11.66" className="lp-faq-v" />
                </svg>
              </button>
            </h3>
            <div id={`faq-${i}`} className="lp-faq-a" role="region" aria-hidden={!isOpen}>
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
