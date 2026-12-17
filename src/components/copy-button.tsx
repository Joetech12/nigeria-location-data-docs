"use client";

import { useState } from "react";

export function CopyButton({
  value,
  label = "Copy",
  tone = "light",
}: {
  value: string;
  label?: string;
  tone?: "light" | "dark";
}) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const toneClass =
    tone === "dark"
      ? "border-white/15 text-[#d7eee2] hover:bg-white/10"
      : "border-line bg-card text-foreground hover:border-green";

  return (
    <button
      type="button"
      onClick={onCopy}
      className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${toneClass}`}
    >
      {copied ? "Copied" : label}
    </button>
  );
}
