export function DocTitle({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="max-w-3xl">
      <p className="font-mono text-xs tracking-[0.16em] text-green uppercase">{kicker}</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">{lede}</p>
    </header>
  );
}

export function DocSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-serif text-3xl tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 text-[15.5px] leading-7">{children}</div>
    </section>
  );
}

export function Callout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <aside className="rounded-2xl border border-line bg-card px-4 py-3">
      <p className="font-medium text-green-deep">{title}</p>
      <div className="mt-1 text-sm leading-6 text-muted">{children}</div>
    </aside>
  );
}
