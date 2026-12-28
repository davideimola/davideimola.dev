"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useState } from "react";

interface CopyIconButtonProps {
  value: string;
  /** What the button says to assistive technology, e.g. "Copy the command". */
  label: string;
}

/** Copies `value`: the icon turns into a tick for two seconds when it is done. */
export function CopyIconButton({ value, label }: CopyIconButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard refused: the text is still there to select.
    }
  }

  const Icon = copied ? IconCheck : IconCopy;
  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="shrink-0 size-11 inline-flex items-center justify-center text-fg-subtle hover:text-fg transition-colors duration-150 cursor-pointer"
      >
        <Icon size={18} stroke={1.75} aria-hidden="true" />
      </button>
      <span className="sr-only" role="status">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}
