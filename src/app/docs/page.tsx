import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { InstallCommand } from "@/components/install-command";
import { Callout, DocSection, DocTitle } from "@/components/prose";
import { commonJs, dropdowns, quickStart } from "@/lib/reference";

export const metadata: Metadata = {
  title: "Getting started",
  description: "Install nigeria-location-data, resolve a state and LGA, then load familiar locations such as Ikeja (Allen Avenue).",
};

export default function DocsPage() {
  return (
    <>
      <DocTitle
        kicker="Getting started"
        title="State, LGA, then the place."
        lede="Resolve the state from a name, a code, or an ISO code, and keep the LGA inside it. getPlaces, searchPlaces, and placeLabel then fill the location field with names shoppers already use. Lagos has 299 of them."
      />

      <div className="mt-12 space-y-14">
        <DocSection id="install" title="Install">
          <InstallCommand />
          <p>
            The published package has no runtime dependencies. TypeScript declarations ship in the package, so you do
            not install a separate <code>@types</code> package.
          </p>
        </DocSection>

        <DocSection id="import" title="The location field">
          <p>
            <code>getPlaces(&quot;Lagos&quot;)</code> is 299 records. <code>placeLabel</code> is the text in the select. A Lekki
            search inside Lagos starts with Lekki, Lekki Phase 1, Admiralty Way, and Fola Osibo. A Sabo search returns
            Yaba (Sabo) and Ikorodu (Sabo), so two neighborhoods with the same name stay distinct.
          </p>
          <CodeBlock title="places.ts" code={quickStart} />
          <CodeBlock title="commonjs.js" code={commonJs} />
        </DocSection>

        <DocSection id="shape" title="What a record looks like">
          <p>
            A checkout location carries the dropdown name, the wider area, and the LGA when that LGA is the only one
            it sits in. States and LGAs stay in their own lists.
          </p>
          <CodeBlock
            title="place.ts"
            code={`import { getPlaces } from "nigeria-location-data";

getPlaces("LA").find((place) => place.name === "Allen Avenue");
// {
//   name: "Allen Avenue",
//   area: "Ikeja",
//   lga: "Ikeja",
//   state: "Lagos",
//   stateCode: "LA",
// }`}
          />
          <p>
            Each state has a name, capital, two-letter code, ISO code, and geopolitical zone. Join a state to its LGAs
            with <code>getStateWithLGAs</code>, or with <code>getLGAs(state.code)</code>.
          </p>
          <CodeBlock
            title="shapes.ts"
            code={`import { getStateWithLGAs } from "nigeria-location-data";

const lagos = getStateWithLGAs("LA");
// {
//   name: "Lagos",
//   capital: "Ikeja",
//   code: "LA",
//   iso: "NG-LA",
//   zone: "South West",
//   lgas: ["Agege", "..."],
// }`}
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
              <code>getStateByName</code>, <code>getLGAs</code>, and <code>getStateWithLGAs</code> accept a state name,
              a trailing <code>State</code>, a hyphenated name, a two-letter code, an ISO code such as <code>NG-LA</code>
              , or an FCT alias: <code>FCT</code> and <code>Federal Capital Territory</code>.
            </li>
            <li>
              The FCT is stored as <code>Abuja</code>, code <code>FC</code>, ISO <code>NG-FC</code>, zone North Central.
              Its six rows are area councils.
            </li>
            <li>
              A miss is quiet. State lookups return <code>undefined</code>. <code>getPlaces</code>,{" "}
              <code>searchPlaces</code>, <code>getLGAs</code>, <code>getStatesByZone</code>, and <code>searchLGAs</code>{" "}
              return <code>[]</code>.
            </li>
            <li>
              Ogun stores <code>Yewa North</code> and <code>Yewa South</code>. Search still finds them from{" "}
              <code>Egbado North</code>, <code>Egbado South</code>, and <code>Egbado</code>.
            </li>
          </ul>
          <Callout title="Copies, not live references">
            Every helper returns a new array and new objects. You can sort or edit what you received. The next call
            still returns the original data.
          </Callout>
        </DocSection>

        <DocSection id="dropdowns" title="Dropdowns">
          <p>
            Build the place select from <code>placeLabel</code>. State and LGA selects stay available beside it.
          </p>
          <CodeBlock title="options.ts" code={dropdowns} />
        </DocSection>

        <DocSection id="json" title="JSON Data Exports">
          <p>
            If you need the raw data for seeding a database or using in a non-JavaScript environment,{" "}
            <code>nigeria-location-data</code> exports the underlying data as JSON files.
          </p>
          <CodeBlock
            title="json-exports.ts"
            code={`import states from "nigeria-location-data/data/states.json" with { type: "json" };
import lgas from "nigeria-location-data/data/lgas.json" with { type: "json" };
import places from "nigeria-location-data/data/places.json" with { type: "json" };

console.log(states[0].name); // "Abia"`}
          />
        </DocSection>

        <DocSection id="limits" title="What this package does not include">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              No street, ward, or village register. These are the city, area, estate, and neighborhood names shoppers
              already pick, kept separate from the 774 LGAs.
            </li>
            <li>No postcode-to-place directory. The postcode helper checks the 6-digit shape only.</li>
            <li>No coordinates or population figures. Zones and ISO codes are included.</li>
            <li>
              A name here is a checkout location, not one store&apos;s delivery map. Agbara and Magboro are listed in
              Ogun. Mararaba is listed in Nasarawa.
            </li>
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
