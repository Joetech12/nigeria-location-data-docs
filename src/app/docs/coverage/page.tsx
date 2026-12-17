import type { Metadata } from "next";
import { CoverageTable } from "@/components/coverage-table";
import { DocTitle } from "@/components/prose";
import { getLGAs, getStates } from "@/lib/location";

export const metadata: Metadata = {
  title: "Coverage",
  description: "All 36 states, the FCT, capitals, codes, ISO codes, geopolitical zones, and LGA counts.",
};

export default function CoveragePage() {
  const states = getStates();
  const rows = states.map((state) => ({
    name: state.name,
    code: state.code,
    iso: state.iso,
    zone: state.zone,
    capital: state.capital,
    lgas: getLGAs(state.name).length,
  }));
  const total = rows.reduce((sum, row) => sum + row.lgas, 0);

  return (
    <>
      <DocTitle
        kicker="Coverage"
        title={`${rows.length} records, ${total} local areas.`}
        lede="Thirty-six states plus Abuja, each with an ISO 3166-2 code and a geopolitical zone. Abuja’s six rows are the FCT area councils. Ogun lists Yewa North and Yewa South. Counts come from the installed package."
      />
      <div className="mt-10">
        <CoverageTable rows={rows} total={total} />
      </div>
    </>
  );
}
