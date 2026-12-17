import { CopyButton } from "@/components/copy-button";

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#1d3b2c] bg-code text-[#e7f6ee]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
        <figcaption className="truncate font-mono text-xs text-[#b7d7c6]">
          {title ?? "TypeScript"}
        </figcaption>
        <CopyButton value={code} tone="dark" />
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-6">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
