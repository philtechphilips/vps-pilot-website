"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { LpIcon } from "./icons";

// Installs the control plane (dashboard, API, database, HTTPS) on Ubuntu/Debian.
export const INSTALL_COMMAND =
  "curl -fsSL https://raw.githubusercontent.com/philtechphilips/VPS-PIlot-BE/main/deploy/install.sh | sudo bash -s -- --domain pilot.example.com";

/** Copies `text`, then reports success for `ms` milliseconds. */
function useCopy(ms: number) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard can be blocked (insecure origin); still show feedback.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), ms);
  };
  return [copied, copy] as const;
}

/** Hero install chip: the short command, copied in full. */
export function CopyChip({ className, style }: { className?: string; style?: CSSProperties }) {
  const [copied, copy] = useCopy(1600);
  return (
    <div className={`lp-chip ${className ?? ""}`} style={style} data-copied={copied || undefined}>
      <code>
        <span className="lp-chip-dollar">$</span> curl -fsSL …/install.sh | sudo bash
      </code>
      <button type="button" className="lp-chip-btn" onClick={() => copy(INSTALL_COMMAND)} aria-label="Copy the install command">
        <LpIcon name={copied ? "check" : "copy"} size={16} />
        <span className="lp-chip-label" aria-live="polite">
          {copied ? "Copied" : ""}
        </span>
      </button>
    </div>
  );
}

// The footer command, coloured as in the design. Characters light up three at
// a time (12 steps, the line break counts as one), like the Figma prototype.
const CMD_CHARS = (
  [
    ["#4a4a52", "$ "],
    ["#fff", "curl -fsSL "],
    ["#6e6e78", "…/install.sh"],
    ["", "\n"],
    ["#4a4a52", "|"],
    ["#fff", " sudo bash"],
  ] as const
).flatMap(([color, text]) => [...text].map((ch) => ({ ch, color })))
  .map((c, i) => ({ ...c, step: Math.min(Math.floor(i / 3), 11) }));

/**
 * Footer command: typed in once it scrolls into view (the section's
 * data-reveal), then click anywhere on it to copy.
 */
export function FooterCommand() {
  const [copied, copy] = useCopy(1800);
  return (
    <button type="button" className="lp-cmd" onClick={() => copy(INSTALL_COMMAND)} aria-label="Copy the install command">
      <span className="lp-cmd-text" aria-hidden="true">
        {CMD_CHARS.map((c, i) =>
          c.ch === "\n" ? (
            <br key={i} />
          ) : (
            <span
              key={i}
              className={i === CMD_CHARS.length - 1 ? "lp-cmd-ch lp-cmd-last" : "lp-cmd-ch"}
              style={{ "--c": c.color, "--s": c.step } as CSSProperties}
            >
              {c.ch}
              {i === CMD_CHARS.length - 1 && <span className="lp-cmd-cursor" />}
            </span>
          ),
        )}
      </span>
      <span className="lp-cmd-hint" data-copied={copied || undefined} aria-live="polite">
        {copied ? "{ Copied to clipboard }" : "{ Click to copy }"}
      </span>
    </button>
  );
}
