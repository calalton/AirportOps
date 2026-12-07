import preview from "../../../../.storybook/preview";
import { expect } from "storybook/test";
import { AirlineLogo } from "../../atoms/AirlineLogo";
import { FlightCard, type FlightStatus } from "./FlightCard";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: FlightCard,
  args: {
    airline: "British Airways",
    logo: <AirlineLogo iata="BA" />,
    flightNumber: "BA 117",
    status: "on-time",
    departure: {
      code: "LHR",
      city: "London",
      at: "2026-08-26T19:30:00Z",
      timeZone: "Europe/London",
      terminal: "5",
      gate: "B32",
    },
    arrival: {
      code: "JFK",
      city: "New York",
      at: "2026-08-27T03:05:00Z",
      timeZone: "America/New_York",
      terminal: "7",
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["dark", "light"] },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={`p-6 ${args.variant === "light" ? "bg-ink" : "bg-paper"}`}
      >
        <Story />
      </div>
    ),
  ],
});

export const Dark = meta.story({
  play: testOnly(async ({ canvas }) => {
    await expect(
      canvas.getByRole("article", { name: "British Airways, LHR to JFK" }),
    ).toBeVisible();
    await expect(canvas.getByText("Aug 26, 8:30 PM")).toBeVisible();
    await expect(canvas.getByText("Aug 26, 11:05 PM")).toBeVisible();
    await expect(canvas.getByText("BA 117")).toBeVisible();
    await expect(canvas.getByText("On time")).toBeVisible();
    await expect(canvas.getByText("Terminal 5 · Gate B32")).toBeVisible();
  }),
});

export const Delayed = meta.story({
  args: {
    status: "delayed",
    delayMinutes: 25,
    departure: {
      code: "LHR",
      city: "London",
      at: "2026-08-26T19:30:00Z",
      estimatedAt: "2026-08-26T19:55:00Z",
      timeZone: "Europe/London",
      terminal: "5",
      gate: "B32",
    },
    arrival: {
      code: "JFK",
      city: "New York",
      at: "2026-08-27T03:05:00Z",
      estimatedAt: "2026-08-27T03:30:00Z",
      timeZone: "America/New_York",
      terminal: "7",
    },
  },
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByText("Delayed 25 min")).toBeVisible();
    await expect(canvas.getByText("8:55 PM")).toBeVisible();
  }),
});

export const Cancelled = meta.story({
  args: { variant: "light", status: "cancelled" },
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByText("Cancelled")).toBeVisible();
    await expect(canvas.getByText("Aug 26, 8:30 PM")).toHaveClass(
      "line-through",
    );
  }),
});

export const Light = meta.story({
  args: {
    variant: "light",
    airline: "Gulf Air",
    flightNumber: "GF 5",
    logo: <AirlineLogo iata="GF" />,
  },
  play: testOnly(async ({ canvas }) => {
    await expect(
      canvas.getByRole("article", { name: "Gulf Air, LHR to JFK" }),
    ).toBeVisible();
  }),
});

export const ActiveDark = meta.story({
  args: { active: true },
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByRole("article")).toHaveAttribute(
      "aria-current",
      "true",
    );
  }),
});

export const ActiveLight = meta.story({
  args: {
    variant: "light",
    active: true,
    airline: "Gulf Air",
    flightNumber: "GF 5",
    logo: <AirlineLogo iata="GF" />,
  },
});

type Example = {
  iata: string;
  airline: string;
  flight: string;
  status: FlightStatus;
  delay?: number;
  from: [string, string, string, string];
  to: [string, string, string, string];
};

const examples: Example[] = [
  {
    iata: "EK",
    flight: "EK 8",
    status: "on-time",
    airline: "Emirates",
    from: ["LHR", "London", "2026-08-26T09:15:00Z", "Europe/London"],
    to: ["DXB", "Dubai", "2026-08-26T18:45:00Z", "Asia/Dubai"],
  },
  {
    iata: "LH",
    flight: "LH 901",
    status: "delayed",
    delay: 40,
    airline: "Lufthansa",
    from: ["LHR", "London", "2026-08-26T11:40:00Z", "Europe/London"],
    to: ["FRA", "Frankfurt", "2026-08-26T13:55:00Z", "Europe/Berlin"],
  },
  {
    iata: "QR",
    flight: "QR 38",
    status: "boarding",
    airline: "Qatar Airways",
    from: ["MAN", "Manchester", "2026-08-26T14:20:00Z", "Europe/London"],
    to: ["DOH", "Doha", "2026-08-26T22:50:00Z", "Asia/Qatar"],
  },
  {
    iata: "AF",
    flight: "AF 1681",
    status: "on-time",
    airline: "Air France",
    from: ["LHR", "London", "2026-08-26T07:05:00Z", "Europe/London"],
    to: ["CDG", "Paris", "2026-08-26T09:20:00Z", "Europe/Paris"],
  },
  {
    iata: "VS",
    flight: "VS 3",
    status: "cancelled",
    airline: "Virgin Atlantic",
    from: ["LHR", "London", "2026-08-26T10:30:00Z", "Europe/London"],
    to: ["JFK", "New York", "2026-08-26T18:35:00Z", "America/New_York"],
  },
  {
    iata: "SQ",
    flight: "SQ 317",
    status: "departed",
    airline: "Singapore Airlines",
    from: ["LHR", "London", "2026-08-26T21:50:00Z", "Europe/London"],
    to: ["SIN", "Singapore", "2026-08-27T21:25:00Z", "Asia/Singapore"],
  },
  {
    iata: "DL",
    flight: "DL 1",
    status: "delayed",
    delay: 15,
    airline: "Delta Air Lines",
    from: ["LHR", "London", "2026-08-26T12:10:00Z", "Europe/London"],
    to: ["ATL", "Atlanta", "2026-08-26T20:30:00Z", "America/New_York"],
  },
  {
    iata: "TK",
    flight: "TK 1980",
    status: "landed",
    airline: "Turkish Airlines",
    from: ["LHR", "London", "2026-08-26T13:35:00Z", "Europe/London"],
    to: ["IST", "Istanbul", "2026-08-26T19:15:00Z", "Europe/Istanbul"],
  },
];

const shift = (iso: string, minutes = 0) =>
  new Date(new Date(iso).getTime() + minutes * 60_000).toISOString();

export const MoreAirlines = meta.story({
  parameters: { layout: "fullscreen" },
  decorators: [],
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(20rem,1fr))] gap-px bg-outline-subtle">
      {examples.map((e, i) => {
        const variant = i % 2 === 0 ? "dark" : "light";
        return (
          <div
            key={e.iata}
            className={`flex items-start justify-center p-5 ${variant === "light" ? "bg-ink" : "bg-paper"}`}
          >
            <FlightCard
              variant={variant}
              airline={e.airline}
              flightNumber={e.flight}
              status={e.status}
              delayMinutes={e.delay}
              logo={<AirlineLogo iata={e.iata} />}
              departure={{
                code: e.from[0],
                city: e.from[1],
                at: e.from[2],
                timeZone: e.from[3],
                terminal: "2",
                gate: "A12",
                ...(e.status === "delayed" && {
                  estimatedAt: shift(e.from[2], e.delay),
                }),
              }}
              arrival={{
                code: e.to[0],
                city: e.to[1],
                at: e.to[2],
                timeZone: e.to[3],
                ...(e.status === "delayed" && {
                  estimatedAt: shift(e.to[2], e.delay),
                }),
              }}
            />
          </div>
        );
      })}
    </div>
  ),
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getAllByRole("article")).toHaveLength(8);
    await expect(
      canvas.getByRole("article", { name: "Emirates, LHR to DXB" }),
    ).toBeVisible();
  }),
});
