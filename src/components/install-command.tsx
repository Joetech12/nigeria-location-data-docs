"use client";

import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { installCommands } from "@/lib/site";

export function InstallCommand() {
  const [active, setActive] = useState<(typeof installCommands)[number]["id"]>("npm");
  const current = installCommands.find((item) => item.id === active) ?? installCommands[0];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1d3b2c] bg-code text-[#e7f6ee]">
      <div className="flex flex-wrap items-center gap-1 border-b border-white/10 px-2 py-2">
        {installCommands.map((item) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={`rounded-full px-3 py-1 font-mono text-xs ${
                selected ? "bg-[#e7f6ee] text-code" : "text-[#b7d7c6] hover:bg-white/10"
              }`}
              aria-pressed={selected}
            >
              {item.id}
            </button>
          );
        })}
        <div className="ml-auto">
          <CopyButton value={current.command} tone="dark" />
        </div>
      </div>
      <pre className="overflow-x-auto px-4 py-4 text-sm leading-6">
        <code>{current.command}</code>
      </pre>
    </div>
  );
}
