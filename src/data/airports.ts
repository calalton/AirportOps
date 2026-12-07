import type { Airport } from "../components/molecules/AirportField";

export const airports: readonly Airport[] = [
  { code: "LHR", name: "Heathrow", city: "London" },
  { code: "LGW", name: "Gatwick", city: "London" },
  { code: "MAN", name: "Manchester", city: "Manchester" },
  { code: "EDI", name: "Edinburgh", city: "Edinburgh" },
  { code: "BHX", name: "Birmingham", city: "Birmingham" },
  { code: "DUB", name: "Dublin", city: "Dublin" },
  { code: "CDG", name: "Charles de Gaulle", city: "Paris" },
  { code: "AMS", name: "Schiphol", city: "Amsterdam" },
  { code: "FRA", name: "Frankfurt", city: "Frankfurt" },
  { code: "JFK", name: "John F. Kennedy", city: "New York" },
  { code: "DXB", name: "Dubai International", city: "Dubai" },
  { code: "SIN", name: "Changi", city: "Singapore" },
];
