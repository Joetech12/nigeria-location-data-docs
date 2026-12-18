import { getPackageInfo } from "nigeria-location-data";

const packageVersion = getPackageInfo().replace("nigeria-location-data is ready. Version ", "");

export const quickStart = `import { getPlaces, placeLabel, searchPlaces } from "nigeria-location-data";

const lagos = getPlaces("Lagos");
lagos.length; // 299

placeLabel(lagos.find((place) => place.name === "Allen Avenue"));
// "Ikeja (Allen Avenue)"

placeLabel(lagos.find((place) => place.name === "Banana Island"));
// "Ikoyi (Banana Island)"

placeLabel(lagos.find((place) => place.name === "4th Avenue"));
// "Festac Town (4th Avenue)"

searchPlaces("lekki", { state: "LA" }).slice(0, 4).map(placeLabel);
// ["Lekki", "Lekki (Lekki Phase 1)", "Lekki (Admiralty Way)", "Lekki (Fola Osibo)"]

searchPlaces("yaba", { state: "Lagos" }).slice(0, 4).map(placeLabel);
// ["Yaba", "Yaba (Sabo)", "Yaba (Tejuosho)", "Yaba (Alagomeji)"]

searchPlaces("sabo", { state: "LA" }).map(placeLabel);
// ["Yaba (Sabo)", "Ikorodu (Sabo)"]`;

export const commonJs = `const { getPlaces, placeLabel, searchPlaces } = require("nigeria-location-data");

const lagos = getPlaces("Lagos");
placeLabel(lagos.find((place) => place.name === "Allen Avenue"));
// "Ikeja (Allen Avenue)"

searchPlaces("sabo", { state: "LA" }).map(placeLabel);
// ["Yaba (Sabo)", "Ikorodu (Sabo)"]`;

export const dropdowns = `import { getLGAs, getPlaces, getStates, placeLabel } from "nigeria-location-data";

const placeOptions = getPlaces("Lagos").map((place) => ({
  label: placeLabel(place),
  value: placeLabel(place),
  lga: place.lga,
}));
// "Ikeja", "Ikeja (Allen Avenue)", "Yaba (Sabo)", "Lekki (Lekki Phase 1)", ...

const stateOptions = getStates({ sort: "name" }).map((state) => ({
  label: \`\${state.name} (\${state.code})\`,
  value: state.code,
}));

const lgaOptions = getLGAs("LA").map((lga) => lga.name);`;

export const placesGuide = `import { getPlaces, placeLabel, searchPlaces } from "nigeria-location-data";

const lagos = getPlaces("Lagos");
lagos.length; // 299

placeLabel(lagos.find((place) => place.name === "Allen Avenue"));
// "Ikeja (Allen Avenue)"
// { name: "Allen Avenue", area: "Ikeja", lga: "Ikeja", state: "Lagos", stateCode: "LA" }

placeLabel(lagos.find((place) => place.name === "Banana Island"));
// "Ikoyi (Banana Island)"

placeLabel(lagos.find((place) => place.name === "4th Avenue"));
// "Festac Town (4th Avenue)"

searchPlaces("lekki", { state: "LA" }).slice(0, 4).map(placeLabel);
// ["Lekki", "Lekki (Lekki Phase 1)", "Lekki (Admiralty Way)", "Lekki (Fola Osibo)"]

searchPlaces("yaba", { state: "Lagos" }).slice(0, 4).map(placeLabel);
// ["Yaba", "Yaba (Sabo)", "Yaba (Tejuosho)", "Yaba (Alagomeji)"]

searchPlaces("sabo", { state: "LA" }).map(placeLabel);
// ["Yaba (Sabo)", "Ikorodu (Sabo)"]

const options = lagos.map((place) => ({
  label: placeLabel(place),
  value: placeLabel(place),
}));`;

export const reactGuide = `"use client";

import { useMemo, useState } from "react";
import { getLGAs, getStates } from "nigeria-location-data";

export function AddressFields() {
  const states = useMemo(() => getStates({ sort: "name" }), []);
  const [code, setCode] = useState("LA");
  const lgas = useMemo(() => getLGAs(code), [code]);
  const [lga, setLga] = useState(lgas[0]?.name ?? "");

  function onStateChange(nextCode: string) {
    const nextLgas = getLGAs(nextCode);
    setCode(nextCode);
    setLga(nextLgas[0]?.name ?? "");
  }

  return (
    <form>
      <label>
        State
        <select value={code} onChange={(event) => onStateChange(event.target.value)}>
          {states.map((state) => (
            <option key={state.code} value={state.code}>
              {state.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Local government
        <select value={lga} onChange={(event) => setLga(event.target.value)}>
          {lgas.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </label>
    </form>
  );
}`;

export const autocompleteGuide = `import { searchLGAs } from "nigeria-location-data";

function onLgaInput(value: string) {
  // Empty and whitespace queries return [] on purpose.
  return searchLGAs(value).slice(0, 8).map((lga) => ({
    label: \`\${lga.name}, \${lga.state}\`,
    value: lga.name,
    state: lga.state,
  }));
}`;

export const postcodeGuide = `import { isValidPostcode } from "nigeria-location-data";

function postcodeError(value: string) {
  if (value.trim() === "") return "Enter a postcode.";
  if (!isValidPostcode(value)) return "Use exactly 6 digits, for example 100001.";
  return "";
}`;

export const fctGuide = `import { getLGAs, getStateByCode, getStateByName } from "nigeria-location-data";

getStateByName("Abuja");
getStateByName("FCT");
getStateByName("Federal Capital Territory");
getStateByCode("FC");
// all four return { name: "Abuja", capital: "Abuja", code: "FC", iso: "NG-FC", zone: "North Central" }

getStateByCode("FCT"); // undefined — codes are two letters, and the code is FC

getLGAs("FCT").map((lga) => lga.name);
// ["Abaji", "Abuja Municipal", "Bwari", "Gwagwalada", "Kuje", "Kwali"]`;

export const fieldGuide = `import { getLGA, nextAddress } from "nigeria-location-data";

const picked = getLGA("Lagos State", "ikeja");
picked.lga?.name; // "Ikeja"

const cleared = nextAddress({ state: "LA", lga: "Ikeja" }, { state: "Ogun" });
// { state: "OG", lga: "" }`;

export const submitGuide = `import { checkAddress } from "nigeria-location-data";

const result = checkAddress({
  state: "Lagos State",
  lga: "ikeja",
  postcode: "100001",
});

if (!result.ok) {
  // result.issues is a list of { field, code }
  // wrong-state, ambiguous, unknown, missing, invalid
}

result.lga?.stateCode; // "LA"
result.postcode?.system; // "legacy" — not a claim that 100001 is Ikeja`;

export const zoneGuide = `import { getStates, getStatesByZone } from "nigeria-location-data";

getStates({ sort: "name" }).map((state) => state.name);
// Abia, Abuja, Adamawa, ...

getStatesByZone("South West").map((state) => state.code);
// ["EK", "LA", "OG", "ON", "OS", "OY"]

getStatesByZone("south-west").length; // 6
getStatesByZone("Not a zone"); // []`;

export type ApiEntry = {
  name: string;
  signature: string;
  summary: string;
  returns: string;
  notes: string[];
  example: string;
};

export const apiEntries: ApiEntry[] = [
  {
    name: "getPlaces",
    signature: "getPlaces(state?: string): Place[]",
    summary: "Relatable locations used on Nigerian ecommerce checkouts. Lagos returns 299.",
    returns: "875 places when the state is omitted. The places in one state otherwise. An unknown state returns [].",
    notes: [
      "Lagos, Lagos State, LA, and NG-LA all return the same 299 records.",
      "Allen Avenue comes back as { name: \"Allen Avenue\", area: \"Ikeja\", lga: \"Ikeja\", state: \"Lagos\", stateCode: \"LA\" }.",
      "lga is set only when the place sits in that one LGA. The list is the checkout vocabulary, not every street and not one store's delivery map.",
    ],
    example: `import { getPlaces, placeLabel } from "nigeria-location-data";

const lagos = getPlaces("Lagos");
lagos.length; // 299

placeLabel(lagos.find((place) => place.name === "Allen Avenue"));
// "Ikeja (Allen Avenue)"

placeLabel(lagos.find((place) => place.name === "Banana Island"));
// "Ikoyi (Banana Island)"

placeLabel(lagos.find((place) => place.name === "4th Avenue"));
// "Festac Town (4th Avenue)"

getPlaces("Nope"); // []`,
  },
  {
    name: "searchPlaces",
    signature: "searchPlaces(query: string, options?: { state?: string }): Place[]",
    summary: "Finds those familiar locations by name or area. Lekki in Lagos returns the corridor.",
    returns: "Prefix matches first, then other matches. An empty query returns [].",
    notes: [
      "The match looks at the place name, the area, and the dropdown label.",
      "searchPlaces(\"lekki\", { state: \"LA\" }) starts with Lekki, then Lekki Phase 1, Admiralty Way, and Fola Osibo.",
      "searchPlaces(\"sabo\", { state: \"LA\" }) returns Yaba (Sabo) and Ikorodu (Sabo).",
    ],
    example: `import { placeLabel, searchPlaces } from "nigeria-location-data";

searchPlaces("lekki", { state: "LA" }).slice(0, 4).map(placeLabel);
// ["Lekki", "Lekki (Lekki Phase 1)", "Lekki (Admiralty Way)", "Lekki (Fola Osibo)"]

searchPlaces("yaba", { state: "Lagos" }).slice(0, 4).map(placeLabel);
// ["Yaba", "Yaba (Sabo)", "Yaba (Tejuosho)", "Yaba (Alagomeji)"]

searchPlaces("sabo", { state: "LA" }).map(placeLabel);
// ["Yaba (Sabo)", "Ikorodu (Sabo)"]

searchPlaces("magboro", { state: "Lagos" }); // []`,
  },
  {
    name: "placeLabel",
    signature: "placeLabel(place: { name: string; area?: string }): string",
    summary: "The dropdown text: Ikeja (Allen Avenue), Yaba (Sabo), Ikoyi (Banana Island).",
    returns: "The area and name when both are set and they differ. Otherwise the name.",
    notes: [
      "Ikeja alone stays \"Ikeja\". Allen Avenue becomes \"Ikeja (Allen Avenue)\".",
      "The function does not look anything up. Pass it a place from getPlaces or searchPlaces.",
    ],
    example: `import { getPlaces, placeLabel } from "nigeria-location-data";

const lagos = getPlaces("LA");

placeLabel(lagos.find((place) => place.name === "Ikeja"));
// "Ikeja"

placeLabel(lagos.find((place) => place.name === "Allen Avenue"));
// "Ikeja (Allen Avenue)"

placeLabel(lagos.find((place) => place.area === "Yaba" && place.name === "Sabo"));
// "Yaba (Sabo)"`,
  },
  {
    name: "getStates",
    signature: "getStates(options?: { sort?: \"name\" | \"code\" }): State[]",
    summary: "Returns every state, including the FCT stored as Abuja.",
    returns: "37 new state objects. Abia is first and Abuja is last when sort is omitted.",
    notes: [
      "Omit sort for dataset order. sort: \"name\" and sort: \"code\" sort ascending.",
      "Each call returns a new array and new objects. Sorting or editing the result does not change the next call.",
    ],
    example: `import { getStates } from "nigeria-location-data";

const states = getStates();
states.length; // 37
states[0];
// { name: "Abia", capital: "Umuahia", code: "AB", iso: "NG-AB", zone: "South East" }

getStates({ sort: "name" })[1].name; // "Abuja"`,
  },
  {
    name: "getStatesByZone",
    signature: "getStatesByZone(zone: string): State[]",
    summary: "Returns the states in one of the six geopolitical zones.",
    returns: "Matching states in dataset order. An unknown zone returns [].",
    notes: [
      "South West is Ekiti, Lagos, Ogun, Ondo, Osun, and Oyo.",
      "North Central includes Abuja. \"south-west\" and \"southwest\" match the same zone.",
    ],
    example: `import { getStatesByZone } from "nigeria-location-data";

getStatesByZone("South West").map((state) => state.name);
// ["Ekiti", "Lagos", "Ogun", "Ondo", "Osun", "Oyo"]

getStatesByZone("Middle Belt"); // []`,
  },
  {
    name: "getStateByCode",
    signature: "getStateByCode(code: string): State | undefined",
    summary: "Finds one state by its two-letter code.",
    returns: "The matching state, or undefined when nothing matches.",
    notes: [
      "The search trims whitespace and ignores case. \"la\" and \" LA \" both resolve to Lagos.",
      "Only the stored two-letter code works. \"FC\" is Abuja. \"FCT\" and \"NG-FC\" return undefined.",
    ],
    example: `import { getStateByCode } from "nigeria-location-data";

getStateByCode("la");
// { name: "Lagos", capital: "Ikeja", code: "LA", iso: "NG-LA", zone: "South West" }

getStateByCode("FC");
// { name: "Abuja", capital: "Abuja", code: "FC", iso: "NG-FC", zone: "North Central" }

getStateByCode("NG-LA"); // undefined
getStateByCode("ZZ"); // undefined`,
  },
  {
    name: "getStateByName",
    signature: "getStateByName(name: string): State | undefined",
    summary: "Finds one state by name, code, ISO code, or an FCT alias.",
    returns: "The matching state, or undefined when nothing matches.",
    notes: [
      "\"Lagos\", \"Lagos State\", \"LA\", \"NG-LA\", \"FCT\", and \"Federal Capital Territory\" all resolve.",
      "Hyphens are treated as spaces, so \"Akwa-Ibom\" resolves to Akwa Ibom.",
      "The stored FCT name is \"Abuja\".",
    ],
    example: `import { getStateByName } from "nigeria-location-data";

getStateByName("Lagos State")?.code; // "LA"
getStateByName("NG-LA")?.name; // "Lagos"
getStateByName("Akwa-Ibom")?.name; // "Akwa Ibom"

getStateByName("FCT");
// { name: "Abuja", capital: "Abuja", code: "FC", iso: "NG-FC", zone: "North Central" }`,
  },
  {
    name: "getStateWithLGAs",
    signature: "getStateWithLGAs(query: string): StateWithLGAs | undefined",
    summary: "Returns one state plus the names of its LGAs.",
    returns: "The state fields and lgas: string[]. Undefined when nothing matches.",
    notes: [
      "Accepts the same queries as getStateByName.",
      "lgas are names only, in dataset order. Use getLGAs when you also need the parent state on each row.",
    ],
    example: `import { getStateWithLGAs } from "nigeria-location-data";

const lagos = getStateWithLGAs("LA");
lagos?.lgas.length; // 20
lagos?.lgas.includes("Ikeja"); // true

getStateWithLGAs("Nope"); // undefined`,
  },
  {
    name: "getLGAs",
    signature: "getLGAs(stateName: string): LGA[]",
    summary: "Returns the LGAs for a state, or the six FCT area councils for Abuja.",
    returns: "A new array of { name, state } objects. An unknown state returns [].",
    notes: [
      "Accepts a state name, \"Lagos State\", a hyphenated name, a two-letter code, an ISO code, or an FCT alias.",
      "It does not throw. Check length if you need to know the lookup missed.",
      "Kano has 44 LGAs. Lagos has 20. Abia has 17. Abuja has 6 area councils.",
    ],
    example: `import { getLGAs } from "nigeria-location-data";

getLGAs("Lagos State").length; // 20
getLGAs("NG-LA").length; // 20
getLGAs("Not A State"); // []

getLGAs("FCT").map((lga) => lga.name);
// ["Abaji", "Abuja Municipal", "Bwari", "Gwagwalada", "Kuje", "Kwali"]`,
  },
  {
    name: "searchLGAs",
    signature: "searchLGAs(query: string, options?: { state?: string }): LGA[]",
    summary: "Finds LGAs whose name contains the query. Useful for autocomplete.",
    returns: "Prefix matches first, then other matches. Dataset order within each rank. An empty query returns [].",
    notes: [
      "The match is case-insensitive. Hyphens and spaces are the same, so \"Aba-North\" finds \"Aba North\".",
      "Pass state to stay inside one state: searchLGAs(\"ikeja\", { state: \"LA\" }). An unknown state returns [].",
      "Each result includes stateCode. Irepodun exists in more than one state, and the code tells them apart.",
      "\"Egbado North\" and \"Egbado\" find Yewa North and Yewa South. Those are the stored Ogun names.",
    ],
    example: `import { searchLGAs } from "nigeria-location-data";

searchLGAs("ike").map((lga) => \`\${lga.name}, \${lga.state}\`);
// ["Ikere, Ekiti", "Ikeduru, Imo", "Ikeja, Lagos", "Ikenne, Ogun"]

searchLGAs("Egbado North").map((lga) => lga.name);
// ["Yewa North"]

searchLGAs(""); // []
searchLGAs("   "); // []`,
  },
  {
    name: "getLGA",
    signature: "getLGA(state: string, name: string): LGAResult",
    summary: "Resolves one LGA inside a state while a form is still being filled.",
    returns: "ok, the state, and the LGA when one record matches. Otherwise code is missing, unknown, wrong-state, or ambiguous.",
    notes: [
      "\"Lagos State\" and \"ikeja\" return Ikeja with stateCode LA.",
      "\"Egbado North\" returns the stored name Yewa North. \"Egbado\" alone is ambiguous.",
      "An LGA that exists only in another state is wrong-state.",
    ],
    example: `import { getLGA } from "nigeria-location-data";

getLGA("Lagos State", "ikeja").lga?.stateCode; // "LA"
getLGA("Ogun", "Egbado North").lga?.name; // "Yewa North"
getLGA("Ogun", "Egbado").code; // "ambiguous"
getLGA("Lagos", "Irepodun").code; // "wrong-state"`,
  },
  {
    name: "nextAddress",
    signature: "nextAddress(current: { state: string; lga: string }, change?: { state?: string; lga?: string }): { state: string; lga: string }",
    summary: "Returns the state code and LGA name to store after a select changes.",
    returns: "The canonical state code, and the stored LGA name when it belongs to that state. The LGA is empty when it does not.",
    notes: [
      "Changing Lagos to Ogun clears Ikeja.",
      "Staying in Lagos keeps Ikeja.",
      "Egbado North is stored as Yewa North. Egbado alone is cleared because it names two LGAs.",
    ],
    example: `import { nextAddress } from "nigeria-location-data";

nextAddress({ state: "LA", lga: "Ikeja" }, { state: "Ogun" });
// { state: "OG", lga: "" }

nextAddress({ state: "OG", lga: "" }, { lga: "Egbado North" });
// { state: "OG", lga: "Yewa North" }`,
  },
  {
    name: "checkAddress",
    signature: "checkAddress(input: { state: string; lga: string; postcode: string }): AddressCheck",
    summary: "Checks a state, an LGA, and a postcode the way a form submit should.",
    returns: "ok, the canonical state and LGA when they resolve, the parsed postcode, and a list of issues.",
    notes: [
      "\"Lagos State\" and \"ikeja\" resolve. An LGA from another state is wrong-state.",
      "\"Egbado\" matches two Ogun LGAs, so it is ambiguous. \"Egbado North\" resolves to Yewa North.",
      "A 6-digit code or a 5-segment NIPOST code parses. The result does not claim the code belongs to that LGA.",
    ],
    example: `import { checkAddress } from "nigeria-location-data";

const result = checkAddress({
  state: "Lagos State",
  lga: "ikeja",
  postcode: "100001",
});
result.ok; // true
result.lga?.stateCode; // "LA"
result.postcode?.system; // "legacy"`,
  },
  {
    name: "parsePostcode",
    signature: "parsePostcode(value: string): PostcodeInfo | undefined",
    summary: "Reads a 6-digit code or NIPOST's 5-segment code.",
    returns: "A description of the code, or undefined when the shape does not match either grammar.",
    notes: [
      "100001 is a legacy code. Its fourth digit says facility, rural, or urban.",
      "LA-11-W06-TC-10 returns state Lagos and lgaNumber \"11\". That number is not an LGA name.",
      "There is no directory behind this function.",
    ],
    example: `import { parsePostcode } from "nigeria-location-data";

parsePostcode("100001");
// { system: "legacy", code: "100001", regionDigit: "1", outward: "100", delivery: "facility" }

parsePostcode("LA-11-W06-TC-10")?.system; // "nipost"`,
  },
  {
    name: "createNipostClient",
    signature: "createNipostClient({ apiKey, baseUrl?, fetch? })",
    summary: "Looks up a postcode through NIPOST using your own API key.",
    returns: "A client whose lookup(code) returns the state, LGA, and locality NIPOST sends back.",
    notes: [
      "The package does not include NIPOST's directory. You pass the key at runtime.",
      "listLgas(\"LA\") returns NIPOST's LGA numbers and names. listDistricts(\"LA\", \"11\") returns district codes with no names.",
      "lookup is still the only call that returns a locality. An HTTP error throws NipostRequestError.",
    ],
    example: `import { createNipostClient } from "nigeria-location-data";

const nipost = createNipostClient({ apiKey: process.env.NIPOST_API_KEY ?? "" });
const lgas = await nipost.listLgas("LA");
const districts = await nipost.listDistricts("LA", lgas[0].code);
const place = await nipost.lookup("LA-11-W06-TC-10");
place.locality;`,
  },
  {
    name: "isValidPostcode",
    signature: "isValidPostcode(postcode: string): boolean",
    summary: "Checks that a value is exactly six digits, which is the Nigerian postcode shape.",
    returns: "true when the trimmed value is six digits. Otherwise false.",
    notes: [
      "This is a format check only. It does not know whether that code is assigned to a street or an LGA.",
      "Spaces around the code are ignored. Spaces inside the code are not.",
      "The package does not include a postcode directory.",
    ],
    example: `import { isValidPostcode } from "nigeria-location-data";

isValidPostcode("100001"); // true
isValidPostcode(" 100001 "); // true
isValidPostcode("12345"); // false
isValidPostcode("1000011"); // false
isValidPostcode("10000A"); // false`,
  },
  {
    name: "getPackageInfo",
    signature: "getPackageInfo(): string",
    summary: "Returns a short readiness string that includes the installed version.",
    returns: `A string like "nigeria-location-data is ready. Version ${packageVersion}".`,
    notes: [
      "The version is read from package.json at build time, so it stays aligned with the release.",
      "Use it as a smoke check after install. It is not a lookup helper.",
    ],
    example: `import { getPackageInfo } from "nigeria-location-data";

getPackageInfo();
// "nigeria-location-data is ready. Version ${packageVersion}"`,
  },
];

export const stateShape = `type State = {
  name: string;
  capital: string;
  code: string;
  iso: string;
  zone:
    | "North Central"
    | "North East"
    | "North West"
    | "South East"
    | "South South"
    | "South West";
};`;

export const lgaShape = `type LGA = {
  name: string;
  state: string;
  stateCode: string;
};`;
