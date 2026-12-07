"use client";

import { useState } from "react";
import { AirlineLogo } from "../components/atoms/AirlineLogo";
import { FlightCard } from "../components/organisms/FlightCard";
import {
  FlightSearchBar,
  emptyFilters,
  type FlightFilters,
} from "../components/organisms/FlightSearchBar";
import {
  FlightStatusSummary,
  type FlightStatusKey,
} from "../components/organisms/FlightStatusSummary";
import { airlines } from "../data/airlines";
import { airports } from "../data/airports";
import { flights, type Flight } from "../data/flights";
import { useColorScheme } from "./useColorScheme";

const airlineOptions = [
  ...new Map(
    airlines
      .filter((a) => a.iata && !a.slug.endsWith("-cargo"))
      .map((a) => [a.iata!, { iata: a.iata!, name: a.name }]),
  ).values(),
].sort((a, b) => a.name.localeCompare(b.name));

const terminals = ["1", "2", "3", "4", "5"];

const statusGroup: Record<NonNullable<Flight["status"]>, FlightStatusKey> = {
  scheduled: "scheduled",
  "on-time": "scheduled",
  boarding: "inFlight",
  departed: "inFlight",
  delayed: "delayed",
  landed: "landed",
  cancelled: "cancelled",
};

const groupOf = (flight: Flight): FlightStatusKey =>
  statusGroup[flight.status ?? "scheduled"];

function localTime(at: string, timeZone?: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(new Date(at));
}

function matches(flight: Flight, f: FlightFilters) {
  const stop = f.direction === "arrivals" ? flight.arrival : flight.departure;
  if (f.airport && stop.code !== f.airport) return false;
  if (f.airline && flight.iata !== f.airline) return false;
  if (f.terminal && stop.terminal !== f.terminal) return false;
  const time = localTime(stop.at, stop.timeZone);
  if (f.from && time < f.from) return false;
  if (f.to && time > f.to) return false;
  return true;
}

export function FlightBoard() {
  const [filters, setFilters] = useState<FlightFilters>(emptyFilters);
  const [applied, setApplied] = useState<FlightFilters>(emptyFilters);
  const [status, setStatus] = useState<FlightStatusKey | null>(null);
  const variant = useColorScheme();

  const found = flights.filter((f) => matches(f, applied));
  const counts = {
    inFlight: 0,
    scheduled: 0,
    delayed: 0,
    landed: 0,
    cancelled: 0,
  };
  for (const f of found) counts[groupOf(f)] += 1;
  const shown = status ? found.filter((f) => groupOf(f) === status) : found;

  return (
    <div className="space-y-6">
      <FlightSearchBar
        variant={variant}
        value={filters}
        onChange={(next) => {
          setFilters(next);
          if (
            next.airport === null &&
            next.airline === null &&
            next.terminal === null &&
            !next.from &&
            !next.to
          )
            setApplied(next);
        }}
        onSearch={setApplied}
        airports={airports}
        airlines={airlineOptions}
        terminals={terminals}
      />

      <section
        aria-label="Flights"
        className="mt-4 grid items-start gap-4 lg:grid-cols-[1fr_17.75rem]"
      >
        <div>
          {shown.length > 0 ? (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(17rem,1fr))] gap-4">
              {shown.map((flight) => (
                <li key={flight.id}>
                  <FlightCard
                    variant={variant}
                    className="w-full!"
                    airline={flight.airline}
                    logo={<AirlineLogo iata={flight.iata} />}
                    flightNumber={flight.flightNumber}
                    status={flight.status}
                    delayMinutes={flight.delayMinutes}
                    departure={flight.departure}
                    arrival={flight.arrival}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <p
              className={`text-body ${variant === "dark" ? "text-on-dark-secondary" : "text-on-light-secondary"}`}
            >
              No flights match these filters.
            </p>
          )}
        </div>
        <FlightStatusSummary
          variant={variant}
          counts={counts}
          selected={status}
          onSelect={setStatus}
          className="order-first w-full! lg:order-none"
        />
      </section>
    </div>
  );
}
