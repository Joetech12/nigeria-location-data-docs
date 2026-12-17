import type { Metadata } from "next";
import { Explorer } from "@/components/explorer";
import { DocTitle } from "@/components/prose";

export const metadata: Metadata = {
  title: "Explorer",
  description: "Browse Nigerian states and LGAs and check a postcode format.",
};

export default function ExplorerPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <DocTitle
        kicker="Explorer"
        title="Browse the dataset before you integrate it."
        lede="Selecting a state calls getStateByCode and getLGAs. The search box calls searchLGAs. The postcode box calls isValidPostcode. Nothing here is sample data."
      />
      <div className="mt-10">
        <Explorer />
      </div>
    </main>
  );
}
