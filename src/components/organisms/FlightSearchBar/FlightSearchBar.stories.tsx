import { useState } from "react";
import preview from "../../../../.storybook/preview";
import { expect, fn } from "storybook/test";
import {
  FlightSearchBar,
  emptyFilters,
  type FlightFilters,
} from "./FlightSearchBar";
import { testOnly } from "../../../../.storybook/testOnly";

const meta = preview.meta({
  component: FlightSearchBar,
  args: {
    onChange: fn(),
    onSearch: fn(),
    value: emptyFilters,
    airports: [
      { code: "LHR", name: "Heathrow", city: "London" },
      { code: "MAN", name: "Manchester", city: "Manchester" },
      { code: "JFK", name: "John F. Kennedy", city: "New York" },
      { code: "DXB", name: "Dubai International", city: "Dubai" },
    ],
    airlines: [
      { iata: "BA", name: "British Airways" },
      { iata: "EK", name: "Emirates" },
      { iata: "LH", name: "Lufthansa" },
      { iata: "VS", name: "Virgin Atlantic" },
    ],
    terminals: ["2", "3", "4", "5"],
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className={`p-6 ${args.variant === "dark" ? "bg-paper-hover" : "bg-ink"}`}
      >
        <Story />
      </div>
    ),
  ],
});

export const Light = meta.story({
  render: (args) => {
    const [value, setValue] = useState<FlightFilters>(args.value);
    return <FlightSearchBar {...args} value={value} onChange={setValue} />;
  },
  play: testOnly(async ({ canvas, userEvent, args }) => {
    await expect(
      canvas.getByRole("search", { name: "Flight search" }),
    ).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Clear" })).toBeDisabled();

    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    await expect(canvas.getByRole("combobox", { name: "Airport" })).toBeInvalid();
    await expect(args.onSearch).not.toHaveBeenCalled();

    await userEvent.type(
      canvas.getByRole("combobox", { name: "Airport" }),
      "LHR",
    );
    await userEvent.click(canvas.getByRole("radio", { name: "Arrivals" }));
    await userEvent.selectOptions(
      canvas.getByRole("combobox", { name: "Airline" }),
      "BA",
    );
    await userEvent.selectOptions(
      canvas.getByRole("combobox", { name: "Terminal" }),
      "5",
    );
    await userEvent.type(canvas.getByLabelText("From"), "0600AM");

    await expect(canvas.getByRole("radio", { name: "Arrivals" })).toBeChecked();
    await expect(canvas.getByRole("combobox", { name: "Airline" })).toHaveValue(
      "BA",
    );
    await expect(
      canvas.getByRole("combobox", { name: "Terminal" }),
    ).toHaveValue("5");

    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    await expect(args.onSearch).toHaveBeenCalledWith(
      expect.objectContaining({
        airport: "LHR",
        direction: "arrivals",
        airline: "BA",
        terminal: "5",
        from: "06:00",
      }),
    );

    await userEvent.click(canvas.getByRole("button", { name: "Clear" }));
    await expect(canvas.getByRole("combobox", { name: "Airline" })).toHaveValue(
      "",
    );
    await expect(
      canvas.getByRole("combobox", { name: "Terminal" }),
    ).toHaveValue("");
    await expect(canvas.getByLabelText("From")).toHaveValue("");
    await expect(canvas.getByRole("radio", { name: "Arrivals" })).toBeChecked();
    await expect(canvas.getByRole("button", { name: "Clear" })).toBeDisabled();
  }),
});

export const Dark = Light.extend({ args: { variant: "dark" } });
