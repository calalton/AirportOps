import { Fredoka, Nunito } from "next/font/google";

export const display = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

export const sans = Nunito({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-nunito",
  display: "swap",
});

export const fontVariables = `${display.variable} ${sans.variable}`;
