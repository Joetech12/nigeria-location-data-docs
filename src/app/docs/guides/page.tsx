import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { Callout, DocSection, DocTitle } from "@/components/prose";
import { autocompleteGuide, fctGuide, fieldGuide, placesGuide, postcodeGuide, reactGuide, submitGuide, zoneGuide } from "@/lib/reference";

export const metadata: Metadata = {
  title: "Guides",
  description: "State and LGA selects, then familiar locations from getPlaces and placeLabel, plus postcode recipes.",
};

export default function GuidesPage() {
  return (
    <>
      <DocTitle
        kicker="Guides"
        title="Patterns you can paste into a form."
        lede="Start with the state and the LGA, then the location a shopper already names. getPlaces('Lagos') returns 299 of those names, and placeLabel is the dropdown text."
      />

      <div className="mt-12 space-y-14">
        <DocSection id="places" title="Lagos, as a checkout dropdown">
          <p>
            <code>getPlaces(&quot;Lagos&quot;)</code> returns 299 relatable locations, the kind of names top ecommerce platforms
            in Nigeria already put in a location field. <code>placeLabel</code> turns Allen Avenue into Ikeja (Allen
            Avenue), Banana Island into Ikoyi (Banana Island), and 4th Avenue into Festac Town (4th Avenue). A Lekki
            search starts with Lekki, Lekki Phase 1, Admiralty Way, and Fola Osibo.
          </p>
          <CodeBlock title="places.ts" code={placesGuide} />
          <Callout title="Where a border town sits">
            Agbara, Magboro, Ogijo, Alagbado, and Ibese are in Ogun. Mararaba is in Nasarawa. Nyanya and the FCT
            district called Karu stay in Abuja. A name in this list is a checkout location, not one store&apos;s delivery route.
          </Callout>
        </DocSection>

        <DocSection id="react" title="State and LGA selects">
          <p>
            Keep the state code in React state. Derive the LGA list from that code. When the state changes, move the LGA
            selection onto a name that exists in the new list.
          </p>
          <CodeBlock title="address-fields.tsx" code={reactGuide} />
          <Callout title="Why the code, not the name">
            Codes are stable two-letter values and unique. Names work too, because <code>getLGAs</code> accepts either.
            Codes are the better value to store on a form.
          </Callout>
        </DocSection>

        <DocSection id="zones" title="Zones and alphabetical lists">
          <p>
            <code>getStates</code> keeps dataset order unless you pass <code>sort</code>.{" "}
            <code>getStatesByZone</code> returns one of the six zones. North Central includes Abuja.
          </p>
          <CodeBlock title="zones.ts" code={zoneGuide} />
        </DocSection>

        <DocSection id="autocomplete" title="LGA autocomplete">
          <p>
            <code>searchLGAs</code> matches a substring of the LGA name across the whole country. Hyphens and spaces are
            the same, and <code>Egbado</code> still finds the Yewa LGAs in Ogun. Show the state beside the name so Ikeja
            and Ikere do not look like the same place.
          </p>
          <CodeBlock title="autocomplete.ts" code={autocompleteGuide} />
        </DocSection>

        <DocSection id="fields" title="One field at a time">
          <p>
            <code>getLGA</code> checks the LGA before the postcode is filled. <code>nextAddress</code> stores the state
            code and clears the LGA when it does not belong to the new state.
          </p>
          <CodeBlock title="fields.ts" code={fieldGuide} />
        </DocSection>

        <DocSection id="submit" title="Check the form on submit">
          <p>
            <code>checkAddress</code> returns the stored state and LGA, plus a parsed postcode. An LGA from another
            state fails. A six-digit code is only a shape, so the result does not say that the code belongs to that LGA.
          </p>
          <CodeBlock title="submit.ts" code={submitGuide} />
        </DocSection>

        <DocSection id="postcode" title="A postcode field">
          <p>
            Treat a failed check as “this is not 6 digits”, not as “this postcode does not exist”. The package cannot
            tell those apart.
          </p>
          <CodeBlock title="postcode.ts" code={postcodeGuide} />
        </DocSection>

        <DocSection id="fct" title="Abuja and the FCT">
          <p>
            People type Abuja, FCT, and Federal Capital Territory. <code>getStateByName</code> and <code>getLGAs</code>{" "}
            accept all three. <code>getStateByCode</code> only accepts <code>FC</code>.
          </p>
          <CodeBlock title="fct.ts" code={fctGuide} />
        </DocSection>
      </div>
    </>
  );
}
