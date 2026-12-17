"use client";

import { useMemo, useState } from "react";

export type CoverageRow = {
  name: string;
  code: string;
  iso: string;
  zone: string;
  capital: string;
  lgas: number;
};

export function CoverageTable({ rows, total }: { rows: CoverageRow[]; total: number }) {
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return rows;
    return rows.filter((row) =>
      [row.name, row.code, row.iso, row.zone, row.capital].some((value) => value.toLowerCase().includes(search)),
    );
  }, [query, rows]);

  return (
    <div>
      <label htmlFor="coverage-filter" className="font-mono text-xs tracking-wide text-muted uppercase">
        Filter states · {total} LGAs in this table
      </label>
      <input
        id="coverage-filter"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="State, code, ISO, zone, or capital"
        className="mt-2 w-full max-w-md rounded-xl border border-line bg-card px-3 py-2 text-sm outline-none focus:border-green"
      />
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead className="bg-card text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">State</th>
              <th className="px-4 py-3 font-medium">Code</th>
              <th className="px-4 py-3 font-medium">ISO</th>
              <th className="px-4 py-3 font-medium">Zone</th>
              <th className="px-4 py-3 font-medium">Capital</th>
              <th className="px-4 py-3 text-right font-medium">LGAs</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-muted">
                  Nothing matches that filter.
                </td>
              </tr>
            ) : (
              visible.map((row) => (
                <tr key={row.code} className="border-t border-line">
                  <td className="px-4 py-3 font-medium">
                    {row.name}
                    {row.code === "FC" ? <span className="ml-2 text-muted">FCT</span> : null}
                  </td>
                  <td className="px-4 py-3 font-mono">{row.code}</td>
                  <td className="px-4 py-3 font-mono">{row.iso}</td>
                  <td className="px-4 py-3">{row.zone}</td>
                  <td className="px-4 py-3">{row.capital}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{row.lgas}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
