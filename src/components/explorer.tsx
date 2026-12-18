"use client";

import { useMemo, useState } from "react";
import {
  ZONES,
  getLGAs,
  getPlaces,
  getStateByCode,
  getStates,
  getStatesByZone,
  isValidPostcode,
  placeLabel,
  searchLGAs,
  searchPlaces,
  type Place,
} from "@/lib/location";

function placeSearchPlaceholder(places: Place[]): string {
  const ranked = [...places].sort((left, right) => Number(Boolean(left.area)) - Number(Boolean(right.area)));
  const names: string[] = [];
  for (const place of ranked) {
    const name = place.name.toLowerCase();
    if (names.includes(name) || name.length > 22) continue;
    names.push(name);
    if (names.length === 3) break;
  }
  if (names.length === 0) return "Search this state";
  if (names.length === 1) return `Try ${names[0]}`;
  if (names.length === 2) return `Try ${names[0]} or ${names[1]}`;
  return `Try ${names[0]}, ${names[1]}, or ${names[2]}`;
}

export function Explorer({ compact = false }: { compact?: boolean }) {
  const [zone, setZone] = useState("");
  const states = useMemo(() => (zone ? getStatesByZone(zone) : getStates()), [zone]);
  const [stateQuery, setStateQuery] = useState("");
  const [selectedCode, setSelectedCode] = useState("LA");
  const [lgaQuery, setLgaQuery] = useState("ike");
  const [placeQuery, setPlaceQuery] = useState("allen");
  const [postcode, setPostcode] = useState("100001");
  const [limitSearch, setLimitSearch] = useState(false);

  const visibleStates = states.filter((state) => {
    const query = stateQuery.trim().toLowerCase();
    if (!query) return true;
    return [state.name, state.code, state.iso, state.zone].some((value) =>
      value.toLowerCase().includes(query),
    );
  });

  const selected = getStateByCode(selectedCode);
  const lgas = selected ? getLGAs(selected.code) : [];
  const statePlaces = selected ? getPlaces(selected.code) : [];
  const placeResults = searchPlaces(placeQuery, selected ? { state: selected.code } : undefined);
  const placeMatches = placeResults.slice(0, compact ? 4 : 8);
  const lgaResults = searchLGAs(lgaQuery, limitSearch && selected ? { state: selected.code } : undefined);
  const lgaMatches = lgaResults.slice(0, compact ? 6 : 12);
  const lgaMatchCount = lgaResults.length;
  const postcodeOk = postcode.trim() === "" ? null : isValidPostcode(postcode);

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
        <div className="rounded-2xl border border-line bg-card p-3">
          <label htmlFor="state-filter" className="font-mono text-xs tracking-wide text-muted uppercase">
            States
          </label>
          <select
            id="zone-filter"
            value={zone}
            onChange={(event) => {
              const nextZone = event.target.value;
              const nextStates = nextZone ? getStatesByZone(nextZone) : getStates();
              setZone(nextZone);
              if (!nextStates.some((state) => state.code === selectedCode)) {
                setSelectedCode(nextStates[0]?.code ?? selectedCode);
              }
            }}
            aria-label="Geopolitical zone"
            className="mt-2 w-full rounded-xl border border-line bg-background px-3 py-2 text-sm outline-none focus:border-green"
          >
            <option value="">All zones</option>
            {ZONES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <input
            id="state-filter"
            value={stateQuery}
            onChange={(event) => setStateQuery(event.target.value)}
            placeholder="Name, code, or ISO"
            className="mt-2 w-full rounded-xl border border-line bg-background px-3 py-2 text-sm outline-none focus:border-green"
          />
          <ul className={`mt-3 space-y-1 overflow-auto pr-1 ${compact ? "max-h-64" : "max-h-[28rem]"}`}>
            {visibleStates.length === 0 ? (
              <li className="px-2 py-3 text-sm text-muted">No state matches that filter.</li>
            ) : (
              visibleStates.map((state) => {
                const active = state.code === selectedCode;
                return (
                  <li key={state.code}>
                    <button
                      type="button"
                      onClick={() => setSelectedCode(state.code)}
                      aria-pressed={active}
                      className={`flex w-full items-center justify-between rounded-xl px-2 py-1.5 text-left text-sm ${
                        active ? "bg-green text-[#f3efe6]" : "hover:bg-background"
                      }`}
                    >
                      <span>{state.name}</span>
                      <span className={`font-mono text-xs ${active ? "text-[#d7eee2]" : "text-muted"}`}>
                        {state.code}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5">
          {selected ? (
            <>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-xs tracking-wide text-green uppercase">
                    {selected.code === "FC" ? "Federal Capital Territory" : "State"}
                  </p>
                  <h3 className="mt-1 font-serif text-4xl tracking-tight">{selected.name}</h3>
                </div>
                <p className="font-mono text-sm text-muted">{selected.code}</p>
              </div>
              <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-background px-3 py-3">
                  <dt className="text-xs text-muted">Capital</dt>
                  <dd className="mt-1 font-medium">{selected.capital}</dd>
                </div>
                <div className="rounded-xl bg-background px-3 py-3">
                  <dt className="text-xs text-muted">ISO</dt>
                  <dd className="mt-1 font-mono text-sm">{selected.iso}</dd>
                </div>
                <div className="rounded-xl bg-background px-3 py-3">
                  <dt className="text-xs text-muted">Zone</dt>
                  <dd className="mt-1 font-medium">{selected.zone}</dd>
                </div>
                <div className="rounded-xl bg-background px-3 py-3">
                  <dt className="text-xs text-muted">{selected.code === "FC" ? "Area councils" : "LGAs"}</dt>
                  <dd className="mt-1 font-medium">{lgas.length}</dd>
                </div>
              </dl>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {lgas.map((lga) => (
                  <li key={lga.name} className="rounded-xl border border-line px-3 py-2 text-sm">
                    {lga.name}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-5">
                <label htmlFor="place-search" className="font-serif text-2xl tracking-tight">
                  Familiar locations
                </label>
                <p className="mt-1 text-sm leading-6 text-muted">
                  {statePlaces.length} names shoppers already use in {selected.name}.{" "}
                  <code className="font-mono text-green-deep">placeLabel</code> is the dropdown text.
                </p>
                <input
                  id="place-search"
                  value={placeQuery}
                  onChange={(event) => setPlaceQuery(event.target.value)}
                  placeholder={placeSearchPlaceholder(statePlaces)}
                  className="mt-4 w-full rounded-xl border border-line bg-background px-3 py-2 text-sm outline-none focus:border-green"
                />
                <p className="mt-3 font-mono text-xs text-muted">
                  {placeQuery.trim() === ""
                    ? "Waiting for a query"
                    : `${placeResults.length} match${placeResults.length === 1 ? "" : "es"}`}
                </p>
                <ul className="mt-3 space-y-2">
                  {placeMatches.map((place) => (
                    <li
                      key={`${place.area ?? ""}-${place.name}`}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <span>{placeLabel(place)}</span>
                      <span className="text-muted">{place.lga ?? selected.code}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <p className="text-sm text-muted">Pick a state to see its capital and LGAs.</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-card p-5">
          <label htmlFor="lga-search" className="font-serif text-2xl tracking-tight">
            Search LGAs
          </label>
          <p className="mt-1 text-sm leading-6 text-muted">
            Same behavior as <code className="font-mono text-green-deep">searchLGAs</code>. Names that start with the query come first.
          </p>
          <label className="mt-3 flex items-center gap-2 text-sm text-muted">
            <input
              type="checkbox"
              checked={limitSearch}
              onChange={(event) => setLimitSearch(event.target.checked)}
            />
            Only {selected?.name ?? "the selected state"}
          </label>
          <input
            id="lga-search"
            value={lgaQuery}
            onChange={(event) => setLgaQuery(event.target.value)}
            placeholder="Try ike, aba-north, or egbado"
            className="mt-4 w-full rounded-xl border border-line bg-background px-3 py-2 text-sm outline-none focus:border-green"
          />
          <p className="mt-3 font-mono text-xs text-muted">
            {lgaQuery.trim() === ""
              ? "Waiting for a query"
              : `${lgaMatchCount} match${lgaMatchCount === 1 ? "" : "es"}`}
          </p>
          <ul className="mt-3 space-y-2">
            {lgaMatches.map((lga) => (
              <li key={`${lga.state}-${lga.name}`} className="flex items-center justify-between text-sm">
                <span>{lga.name}</span>
                <span className="text-muted">
                  {lga.state} · {lga.stateCode}
                </span>
              </li>
            ))}
          </ul>
          {lgaMatchCount > lgaMatches.length ? (
            <p className="mt-3 text-xs text-muted">Showing the first {lgaMatches.length}.</p>
          ) : null}
        </section>

        <section className="rounded-2xl border border-line bg-card p-5">
          <label htmlFor="postcode" className="font-serif text-2xl tracking-tight">
            Postcode format
          </label>
          <p className="mt-1 text-sm leading-6 text-muted">
            <code className="font-mono text-green-deep">isValidPostcode</code> accepts exactly six digits. It does not look up a real code.
          </p>
          <input
            id="postcode"
            value={postcode}
            onChange={(event) => setPostcode(event.target.value)}
            inputMode="numeric"
            placeholder="100001"
            className="mt-4 w-full rounded-xl border border-line bg-background px-3 py-2 font-mono text-sm outline-none focus:border-green"
          />
          <p
            className={`mt-4 rounded-xl px-3 py-3 text-sm ${
              postcodeOk === null
                ? "bg-background text-muted"
                : postcodeOk
                  ? "bg-[#e5f5eb] text-green-deep"
                  : "bg-[#f8efe4] text-[#7a4b12]"
            }`}
            role="status"
          >
            {postcodeOk === null
              ? "Enter a postcode to check the shape."
              : postcodeOk
                ? `${postcode.trim()} is a valid 6-digit shape.`
                : "This is not exactly 6 digits."}
          </p>
        </section>
      </div>
    </div>
  );
}
