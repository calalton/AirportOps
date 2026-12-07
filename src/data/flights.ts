import type { FlightCardProps } from "../components/organisms/FlightCard";

export type Flight = Pick<FlightCardProps, "airline" | "flightNumber" | "status" | "delayMinutes" | "departure" | "arrival"> & {
  id: string;
  /** IATA code of the airline, for its logo. */
  iata: string;
};

const LON = "Europe/London";

/** Sample flights for the homepage until a real feed exists. */
export const flights: readonly Flight[] = [
  { id: "ba117", iata: "BA", airline: "British Airways", flightNumber: "BA 117", status: "boarding",
    departure: { code: "LHR", city: "London", at: "2026-12-07T17:30:00Z", timeZone: LON, terminal: "5", gate: "B32" },
    arrival: { code: "JFK", city: "New York", at: "2026-12-08T01:05:00Z", timeZone: "America/New_York", terminal: "7" } },
  { id: "ek8", iata: "EK", airline: "Emirates", flightNumber: "EK 8", status: "on-time",
    departure: { code: "LHR", city: "London", at: "2026-12-07T09:15:00Z", timeZone: LON, terminal: "3", gate: "A14" },
    arrival: { code: "DXB", city: "Dubai", at: "2026-12-07T18:45:00Z", timeZone: "Asia/Dubai", terminal: "3" } },
  { id: "lh901", iata: "LH", airline: "Lufthansa", flightNumber: "LH 901", status: "delayed", delayMinutes: 40,
    departure: { code: "LHR", city: "London", at: "2026-12-07T11:40:00Z", estimatedAt: "2026-12-07T12:20:00Z", timeZone: LON, terminal: "2", gate: "C7" },
    arrival: { code: "FRA", city: "Frankfurt", at: "2026-12-07T13:55:00Z", estimatedAt: "2026-12-07T14:35:00Z", timeZone: "Europe/Berlin", terminal: "1" } },
  { id: "vs3", iata: "VS", airline: "Virgin Atlantic", flightNumber: "VS 3", status: "cancelled",
    departure: { code: "LHR", city: "London", at: "2026-12-07T10:30:00Z", timeZone: LON, terminal: "3" },
    arrival: { code: "JFK", city: "New York", at: "2026-12-07T18:35:00Z", timeZone: "America/New_York", terminal: "4" } },
  { id: "sq317", iata: "SQ", airline: "Singapore Airlines", flightNumber: "SQ 317", status: "departed",
    departure: { code: "LHR", city: "London", at: "2026-12-07T08:50:00Z", timeZone: LON, terminal: "2", gate: "D2" },
    arrival: { code: "SIN", city: "Singapore", at: "2026-12-08T07:25:00Z", timeZone: "Asia/Singapore", terminal: "3" } },
  { id: "af1681", iata: "AF", airline: "Air France", flightNumber: "AF 1681", status: "on-time",
    departure: { code: "LHR", city: "London", at: "2026-12-07T07:05:00Z", timeZone: LON, terminal: "4", gate: "E11" },
    arrival: { code: "CDG", city: "Paris", at: "2026-12-07T09:20:00Z", timeZone: "Europe/Paris", terminal: "2E" } },
  { id: "ba112", iata: "BA", airline: "British Airways", flightNumber: "BA 112", status: "landed",
    departure: { code: "JFK", city: "New York", at: "2026-12-06T22:00:00Z", timeZone: "America/New_York", terminal: "7" },
    arrival: { code: "LHR", city: "London", at: "2026-12-07T06:10:00Z", timeZone: LON, terminal: "5" } },
  { id: "kl1000", iata: "KL", airline: "KLM", flightNumber: "KL 1000", status: "scheduled",
    departure: { code: "AMS", city: "Amsterdam", at: "2026-12-07T13:10:00Z", timeZone: "Europe/Amsterdam", terminal: "1" },
    arrival: { code: "LHR", city: "London", at: "2026-12-07T13:25:00Z", timeZone: LON, terminal: "4" } },
  { id: "ei154", iata: "EI", airline: "Aer Lingus", flightNumber: "EI 154", status: "delayed", delayMinutes: 25,
    departure: { code: "DUB", city: "Dublin", at: "2026-12-07T15:00:00Z", estimatedAt: "2026-12-07T15:25:00Z", timeZone: "Europe/Dublin", terminal: "2" },
    arrival: { code: "LHR", city: "London", at: "2026-12-07T16:20:00Z", estimatedAt: "2026-12-07T16:45:00Z", timeZone: LON, terminal: "2" } },
];
