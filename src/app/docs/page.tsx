import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { InstallCommand } from "@/components/install-command";
import { Callout, DocSection, DocTitle } from "@/components/prose";
import { commonJs, dropdowns, quickStart } from "@/lib/reference";

export const metadata: Metadata = {
  title: "Getting started",
  description: "Install nigeria-location-data and look up states, LGAs, and postcode format.",
};

export default function DocsPage() {
  return (
    <>
      <DocTitle
        kicker="Getting started"
        title="Install it, then ask for a place."
        lede="The package is a small typed dataset with lookup helpers. It runs in Node, and in the browser after a bundler such as Vite, Webpack, or Next.js."
      />

      <div className="mt-12 space-y-14">
        <DocSection id="install" title="Install">
          <InstallCommand />
          <p>
            The published package has no runtime dependencies. TypeScript declarations ship in the package, so you do
            not install a separate <code>@types</code> package.
          </p>
        </DocSection>

        <DocSection id="import" title="Import">
          <p>The package publishes both ESM and CommonJS. Use whichever your project already uses.</p>
          <CodeBlock title="esm.ts" code={quickStart} />
          <CodeBlock title="commonjs.js" code={commonJs} />
        </DocSection>

        <DocSection id="shape" title="What a record looks like">
          <p>
            States and LGAs are separate lists. A state does not contain its LGAs. Join them with{" "}
            <code>getLGAs(state.name)</code> or <code>getLGAs(state.code)</code>.
          </p>
          <CodeBlock
            title="shapes.ts"
            code={`import { getLGAs, getStateByCode } from "nigeria-location-data";

const state = getStateByCode("LA");
const view = state && {
  ...state,
  lgas: getLGAs(state.code).map((lga) => lga.name),
};
// { name: "Lagos", capital: "Ikeja", code: "LA", lgas: ["Agege", "..."] }`}
          />
        </DocSection>

        <DocSection id="rules" title="Lookup rules">
          <ul className="list-disc space-y-2 pl-5">
            <li>Searches trim whitespace and ignore case.</li>
            <li>
              <code>getStateByCode</code> accepts the two-letter code only. <code>LA</code> is Lagos. <code>FC</code> is
              Abuja.
            </li>
            <li>
              <code>getStateByName</code> and <code>getLGAs</code> accept a state name, a code, or an FCT alias:{" "}
              <code>FCT</code> and <code>Federal Capital Territory</code>.
            </li>
            <li>
              The FCT is stored as <code>Abuja</code>, code <code>FC</code>. Its six rows are area councils, not LGAs
              with a different shape.
            </li>
            <li>
              A miss is quiet. <code>getStateByCode</code> and <code>getStateByName</code> return <code>undefined</code>.{" "}
              <code>getLGAs</code> and <code>searchLGAs</code> return <code>[]</code>.
            </li>
            <li>
              <code>Lagos State</code> does not match. The stored name is <code>Lagos</code>.
            </li>
          </ul>
          <Callout title="Copies, not live references">
            Every helper returns a new array and new objects. You can sort or edit what you received. The next call
            still returns the original data.
          </Callout>
        </DocSection>

        <DocSection id="dropdowns" title="Dropdowns">
          <p>Map the records into whatever shape your select component expects.</p>
          <CodeBlock title="options.ts" code={dropdowns} />
        </DocSection>

        <DocSection id="limits" title="What this package does not include">
          <ul className="list-disc space-y-2 pl-5">
            <li>No towns, cities, wards, or streets.</li>
            <li>No postcode-to-place directory. The postcode helper checks the 6-digit shape only.</li>
            <li>No coordinates, geo-political zones, or population figures.</li>
          </ul>
          <p>
            Those limits are deliberate. The dataset stays small, the types stay stable, and a caller can tell exactly
            what a function is promising.
          </p>
        </DocSection>
      </div>
    </>
  );
}
