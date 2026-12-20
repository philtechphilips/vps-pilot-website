"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function CopyButton({ value, className, label = "Copy to clipboard" }: { value: string; className?: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          // Clipboard can be blocked (insecure origin); still show feedback.
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1400);
      }}
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-ink/[0.08] hover:text-fg",
        className,
      )}
    >
      <Icon name={copied ? "check" : "copy"} size={14} className={copied ? "text-ok" : undefined} />
    </button>
  );
}
