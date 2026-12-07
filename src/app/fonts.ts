import { Barlow, Saira } from "next/font/google";

export const display = Saira({
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-saira",
  display: "swap",
});

export const sans = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

export const fontVariables = `${display.variable} ${sans.variable}`;
