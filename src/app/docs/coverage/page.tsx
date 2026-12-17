import type { Metadata } from "next";
import { CoverageTable } from "@/components/coverage-table";
import { DocTitle } from "@/components/prose";
import { getLGAs, getStates } from "@/lib/location";

export const metadata: Metadata = {
  title: "Coverage",
  description: "All 36 states, the FCT, capitals, codes, and LGA counts.",
};

export default function CoveragePage() {
  const states = getStates();
  const rows = states.map((state) => ({
    name: state.name,
    code: state.code,
    capital: state.capital,
    lgas: getLGAs(state.name).length,
  }));
  const total = rows.reduce((sum, row) => sum + row.lgas, 0);

  return (
    <>
      <DocTitle
        kicker="Coverage"
        title={`${rows.length} records, ${total} local areas.`}
        lede="Thirty-six states plus Abuja. Abuja’s six rows are the FCT area councils: Abaji, Abuja Municipal, Bwari, Gwagwalada, Kuje, and Kwali. Counts come from the installed nigeria-location-data package."
      />
      <div className="mt-10">
        <CoverageTable rows={rows} total={total} />
      </div>
    </>
  );
}
