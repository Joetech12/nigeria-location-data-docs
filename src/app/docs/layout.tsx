import { DocsNav } from "@/components/docs-nav";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[200px_1fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">On this site</p>
        <DocsNav />
      </aside>
      <article className="min-w-0">{children}</article>
    </div>
  );
}
