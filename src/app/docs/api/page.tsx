import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { DocSection, DocTitle } from "@/components/prose";
import { apiEntries, lgaShape, stateShape } from "@/lib/reference";

export const metadata: Metadata = {
  title: "API",
  description: "Function reference for nigeria-location-data.",
};

export default function ApiPage() {
  return (
    <>
      <DocTitle
        kicker="API"
        title={`${apiEntries.length} helpers.`}
        lede="State, LGA, and postcode helpers sit alongside getPlaces, searchPlaces, and placeLabel. Those three fill the location field with names used on Nigerian ecommerce checkouts. getPlaces('Lagos') is 299 records, and placeLabel turns Allen Avenue into Ikeja (Allen Avenue)."
      />

      <div className="mt-10 flex flex-wrap gap-2">
        {apiEntries.map((entry) => (
          <a
            key={entry.name}
            href={`#${entry.name}`}
            className="rounded-full border border-line bg-card px-3 py-1 font-mono text-xs hover:border-green"
          >
            {entry.name}
          </a>
        ))}
      </div>

      <div className="mt-12 space-y-14">
        <DocSection id="types" title="Types">
          <CodeBlock title="state.ts" code={stateShape} />
          <CodeBlock title="lga.ts" code={lgaShape} />
          <CodeBlock
            title="import-types.ts"
            code={`import type { LGA, State, StateWithLGAs } from "nigeria-location-data";`}
          />
        </DocSection>

        {apiEntries.map((entry) => (
          <DocSection key={entry.name} id={entry.name} title={entry.name}>
            <p className="font-mono text-sm text-green-deep">{entry.signature}</p>
            <p>{entry.summary}</p>
            <p>
              <span className="font-medium">Returns. </span>
              {entry.returns}
            </p>
            <ul className="list-disc space-y-2 pl-5">
              {entry.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            <CodeBlock title={`${entry.name}.ts`} code={entry.example} />
          </DocSection>
        ))}
      </div>
    </>
  );
}
