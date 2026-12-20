"use client";

import { type CSSProperties, useState } from "react";

// Token colours from the design.
const C = { prompt: "#9a9aa4", cmd: "#a79fff", flag: "#7dc4f5", str: "#f2be7c" };
type Token = [string, string?];
type Line = Token[] | string; // a string is a comment line

const TABS: { label: string; lines: Line[] }[] = [
  {
    label: "Install",
    lines: [
      [["$", C.prompt], [" "], ["curl", C.cmd], [" "], ["-fsSL", C.flag], [" \\"]],
      [["    "], ["https://raw.githubusercontent.com/philtechphilips/VPS-PIlot-BE/main/deploy/install.sh", C.str], [" \\"]],
      [["    | "], ["sudo", C.cmd], [" "], ["bash", C.cmd], [" "], ["-s -- --domain", C.flag], [" "], ["pilot.example.com", C.str]],
      [],
      "# Then open https://pilot.example.com, create the owner",
      "# account and add each server with a single-use token.",
    ],
  },
  {
    label: "Add a server",
    lines: [
      "# Dashboard → Servers → Enroll Server, then copy the",
      "# single-use command and run it on the new server:",
      [],
      [["$", C.prompt], [" "], ["curl", C.cmd], [" "], ["-fsSL", C.flag], [" "], ["https://pilot.example.com/agent/install.sh", C.str], [" \\"]],
      [["    | "], ["sudo", C.cmd], [" "], ["bash", C.cmd], [" "], ["-s", C.flag], [" -- …"]],
      [],
      "# The agent dials out over HTTPS. No inbound ports.",
    ],
  },
  {
    label: "Deploy an app",
    lines: [
      "# Dashboard → Applications → New Application.",
      "# Pick a GitHub repo or any Git URL, and a server.",
      [],
      [["$", C.prompt], [" "], ["git", C.cmd], [" push "], ["origin main", C.str]],
      [],
      "# VPSPilot builds it, runs the health check, then switches",
      "# traffic. The last release stays for one-click rollback.",
    ],
  },
];

/**
 * Code window with three tabs. The first tab types itself in line by line
 * once the install section is revealed (CSS, keyed off data-reveal); the
 * other tabs show in full.
 */
export function InstallCode() {
  const [tab, setTab] = useState(0);
  // Types in only the first time; coming back to a tab shows it in full.
  const [switched, setSwitched] = useState(false);
  const { lines } = TABS[tab];

  return (
    <div className="lp-code" data-typing={!switched || undefined}>
      <div className="lp-code-tabs" role="tablist" aria-label="Getting started">
        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            aria-selected={i === tab}
            onClick={() => {
              setTab(i);
              setSwitched(true);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={tab} className="lp-code-body">
        {lines.map((line, i) => (
          <div key={i} className="lp-code-line" style={{ "--l": i } as CSSProperties}>
            <span className="lp-code-n">{i + 1}</span>
            <span className="lp-code-text">
              {typeof line === "string" ? (
                <span className="lp-code-comment">{line}</span>
              ) : (
                line.map(([text, color], j) => (
                  <span key={j} style={color ? { color } : undefined}>
                    {text}
                  </span>
                ))
              )}
              <span className="lp-code-cursor" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
