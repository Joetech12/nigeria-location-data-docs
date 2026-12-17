export const quickStart = `import {
  getStates,
  getStateByCode,
  getLGAs,
  searchLGAs,
  isValidPostcode,
} from "nigeria-location-data";

const states = getStates();
// 37 records. First item:
// { name: "Abia", capital: "Umuahia", code: "AB" }

const lagos = getStateByCode("la");
// { name: "Lagos", capital: "Ikeja", code: "LA" }

const lagosLGAs = getLGAs("Lagos");
// 20 LGAs, each { name, state }

const matches = searchLGAs("ike");
// dataset order: Ikere (Ekiti), Ikeduru (Imo), Ikeja (Lagos), Ikenne (Ogun)

isValidPostcode("100001"); // true
isValidPostcode("12345"); // false`;

export const commonJs = `const { getStateByCode, getLGAs } = require("nigeria-location-data");

getStateByCode("KN");
// { name: "Kano", capital: "Kano", code: "KN" }

getLGAs("Kano").length; // 44`;

export const dropdowns = `import { getLGAs, getStates } from "nigeria-location-data";

const stateOptions = getStates().map((state) => ({
  label: \`\${state.name} (\${state.code})\`,
  value: state.code,
  capital: state.capital,
}));

const lgaOptions = getLGAs("LA").map((lga) => lga.name);`;

export const reactGuide = `"use client";

import { useMemo, useState } from "react";
import { getLGAs, getStates } from "nigeria-location-data";

export function AddressFields() {
  const states = useMemo(() => getStates(), []);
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
// all four return { name: "Abuja", capital: "Abuja", code: "FC" }

getStateByCode("FCT"); // undefined — codes are two letters, and the code is FC

getLGAs("FCT").map((lga) => lga.name);
// ["Abaji", "Abuja Municipal", "Bwari", "Gwagwalada", "Kuje", "Kwali"]`;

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
    name: "getStates",
    signature: "getStates(): State[]",
    summary: "Returns every state, including the FCT stored as Abuja.",
    returns: "37 new state objects, in dataset order. Abia is first. Abuja is last.",
    notes: [
      "Each call returns a new array and new objects. Sorting or editing the result does not change the next call.",
      "There is no parameter. Filter the array yourself if you need a subset.",
    ],
    example: `import { getStates } from "nigeria-location-data";

const states = getStates();
states.length; // 37
states[0];
// { name: "Abia", capital: "Umuahia", code: "AB" }`,
  },
  {
    name: "getStateByCode",
    signature: "getStateByCode(code: string): State | undefined",
    summary: "Finds one state by its two-letter code.",
    returns: "The matching state, or undefined when nothing matches.",
    notes: [
      "The search trims whitespace and ignores case. \"la\" and \" LA \" both resolve to Lagos.",
      "Only the stored code works. \"FC\" is Abuja. \"FCT\" is not a code, so it returns undefined.",
    ],
    example: `import { getStateByCode } from "nigeria-location-data";

getStateByCode("la");
// { name: "Lagos", capital: "Ikeja", code: "LA" }

getStateByCode("FC");
// { name: "Abuja", capital: "Abuja", code: "FC" }

getStateByCode("ZZ"); // undefined`,
  },
  {
    name: "getStateByName",
    signature: "getStateByName(name: string): State | undefined",
    summary: "Finds one state by its stored name, its code, or an FCT alias.",
    returns: "The matching state, or undefined when nothing matches.",
    notes: [
      "\"Lagos\", \"LA\", \"FCT\", and \"Federal Capital Territory\" all resolve.",
      "The stored FCT name is \"Abuja\", not \"Federal Capital Territory\".",
      "\"Lagos State\" does not match. The stored name is \"Lagos\".",
    ],
    example: `import { getStateByName } from "nigeria-location-data";

getStateByName(" rivers ");
// { name: "Rivers", capital: "Port Harcourt", code: "RI" }

getStateByName("FCT");
// { name: "Abuja", capital: "Abuja", code: "FC" }

getStateByName("Lagos State"); // undefined`,
  },
  {
    name: "getLGAs",
    signature: "getLGAs(stateName: string): LGA[]",
    summary: "Returns the LGAs for a state, or the six FCT area councils for Abuja.",
    returns: "A new array of { name, state } objects. An unknown state returns [].",
    notes: [
      "Accepts a state name, a two-letter code, or an FCT alias.",
      "It does not throw. Check length if you need to know the lookup missed.",
      "Kano has 44 LGAs. Lagos has 20. Abia has 17. Abuja has 6 area councils.",
    ],
    example: `import { getLGAs } from "nigeria-location-data";

getLGAs("Lagos").length; // 20
getLGAs("la").length; // 20
getLGAs("Not A State"); // []

getLGAs("FCT").map((lga) => lga.name);
// ["Abaji", "Abuja Municipal", "Bwari", "Gwagwalada", "Kuje", "Kwali"]`,
  },
  {
    name: "searchLGAs",
    signature: "searchLGAs(query: string): LGA[]",
    summary: "Finds LGAs whose name contains the query. Useful for autocomplete.",
    returns: "Matching LGAs in dataset order. An empty or whitespace query returns [].",
    notes: [
      "The match is case-insensitive and matches anywhere in the name, not only the start.",
      "Results include the parent state, so \"Ikeja\" and \"Ikere\" stay distinct.",
      "Limit the list in your UI. A short query such as \"a\" matches many names.",
    ],
    example: `import { searchLGAs } from "nigeria-location-data";

searchLGAs("ike").map((lga) => \`\${lga.name}, \${lga.state}\`);
// ["Ikere, Ekiti", "Ikeduru, Imo", "Ikeja, Lagos", "Ikenne, Ogun"]

searchLGAs(""); // []
searchLGAs("   "); // []`,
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
    returns: 'A string like "nigeria-location-data is ready. Version 0.3.1".',
    notes: [
      "The version is read from package.json at build time, so it stays aligned with the release.",
      "Use it as a smoke check after install. It is not a lookup helper.",
    ],
    example: `import { getPackageInfo } from "nigeria-location-data";

getPackageInfo();
// "nigeria-location-data is ready. Version 0.3.1"`,
  },
];

export const stateShape = `type State = {
  name: string;
  capital: string;
  code: string;
};`;

export const lgaShape = `type LGA = {
  name: string;
  state: string;
};`;
