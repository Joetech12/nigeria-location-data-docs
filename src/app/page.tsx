import Link from "next/link";
import { Explorer } from "@/components/explorer";
import { InstallCommand } from "@/components/install-command";
import { CodeBlock } from "@/components/code-block";
import { getLGAs, getPackageInfo, getPlaces, getStates } from "@/lib/location";
import { apiEntries, quickStart } from "@/lib/reference";
import { site } from "@/lib/site";

export default function HomePage() {
  const states = getStates();
  const lgaCount = states.reduce((total, state) => total + getLGAs(state.name).length, 0);
  const placeCount = getPlaces().length;
  const version = getPackageInfo().replace("nigeria-location-data is ready. Version ", "");

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-green uppercase">Version {version}</p>
          <h1 className="mt-4 max-w-xl font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl">
            The state, the LGA, and the place.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">{site.description}</p>
          <div className="mt-8">
            <InstallCommand />
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-3">
          {[
            ["37", "States, including the FCT"],
            [String(lgaCount), "LGAs and area councils"],
            [String(placeCount), "Familiar locations"],
            ["299", "Of them in Lagos"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-line bg-card px-4 py-4">
              <dt className="font-serif text-3xl tracking-tight">{value}</dt>
              <dd className="mt-1 text-sm leading-6 text-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl tracking-tight">Try the data</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              This explorer calls the same helpers your app will call. Filter by zone, pick a state, search an LGA or a checkout location, or check a postcode.
            </p>
          </div>
          <Link href="/explorer" className="shrink-0 text-sm text-green-deep underline-offset-4 hover:underline">
            Open the full explorer
          </Link>
        </div>
        <Explorer compact />
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
            <h2 className="font-serif text-3xl tracking-tight">Then the location field</h2>
          <p className="mt-3 text-sm leading-7 text-muted">
            After the state and LGA, getPlaces fills the location select. Lagos returns 299 names shoppers already
            pick: Ikeja (Allen Avenue), Yaba (Sabo), Lekki (Lekki Phase 1). The same helpers cover every other state.
          </p>
          <Link
            href="/docs"
            className="mt-6 inline-flex rounded-full bg-green px-4 py-2 text-sm text-[#f3efe6]"
          >
            Read the getting started guide
          </Link>
        </div>
        <CodeBlock title="quick-start.ts" code={quickStart} />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8">
        <h2 className="font-serif text-3xl tracking-tight">Helpers</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {apiEntries.map((entry) => (
            <Link
              key={entry.name}
              href={`/docs/api#${entry.name}`}
              className="rounded-2xl border border-line bg-card px-4 py-4 hover:border-green"
            >
              <p className="font-mono text-sm text-green-deep">{entry.name}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{entry.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
