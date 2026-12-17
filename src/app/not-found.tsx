import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24">
      <p className="font-mono text-xs tracking-[0.16em] text-green uppercase">404</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tight">That page does not exist.</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        The docs, the API reference, and the explorer are the pages that exist.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="rounded-full bg-green px-4 py-2 text-sm text-[#f3efe6]">
          Home
        </Link>
        <Link href="/docs" className="rounded-full border border-line bg-card px-4 py-2 text-sm">
          Docs
        </Link>
      </div>
    </main>
  );
}
