import { useState } from "react";
import preview from "../../.storybook/preview";
import { expect } from "storybook/test";
import { colorGroups, colorPairs } from "./colors";
import { testOnly } from "../../.storybook/testOnly";

function readToken(name: string) {
  const declared = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const probe = document.createElement("span");
  probe.style.color = `var(${name})`;
  document.body.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  const nums = resolved.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];
  return { declared, rgb: nums.slice(0, 3), alpha: nums[3] ?? 1 };
}

const luminance = ([r, g, b]: number[]) => {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
};
const contrast = (a: number[], b: number[]) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Translucent tokens are shown over both a light and a dark half so they are visible either way.
const backdrop = "bg-[linear-gradient(90deg,var(--color-paper)_50%,var(--color-ink)_50%)]";

function Colours() {
  // Storybook renders on the client only, so the stylesheet is already loaded here.
  const [values] = useState<Record<string, ReturnType<typeof readToken>>>(() =>
    Object.fromEntries(colorGroups.flatMap((g) => g.tokens.map((t) => [t.name, readToken(t.name)]))),
  );

  return (
    <div className="space-y-12 p-8">
      <header>
        <h1 className="font-display text-headline font-semibold text-ink">Colours</h1>
        <p className="mt-1 text-on-light-secondary">
          Every colour token. Use the class (for example <code>bg-ink</code>, <code>text-on-dark-muted</code>,{" "}
          <code>ring-outline-subtle</code>) or the CSS variable. Values are defined in <code>globals.css</code>.
        </p>
      </header>

      {colorGroups.map((group) => (
        <section key={group.title} aria-labelledby={`g-${group.title}`}>
          <h2 id={`g-${group.title}`} className="mb-4 font-display text-subtitle font-semibold text-ink">
            {group.title}
          </h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4">
            {group.tokens.map(({ name, usage }) => {
              const v = values[name];
              return (
                <li key={name} className="overflow-hidden rounded-2xl ring-1 ring-outline-subtle">
                  <div className={`h-20 ${backdrop}`}>
                    <div className="h-full" style={{ background: `var(${name})` }} />
                  </div>
                  <div className="space-y-1 p-3">
                    <p className="font-mono text-sm font-semibold text-ink">{name.replace("--color-", "")}</p>
                    <p className="font-mono text-xs text-on-light-muted">
                      {name} · {v?.declared ?? "…"}
                    </p>
                    <p className="text-sm text-on-light-secondary">{usage}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section aria-labelledby="pairs">
        <h2 id="pairs" className="mb-4 font-display text-subtitle font-semibold text-ink">
          Contrast pairings
        </h2>
        <table className="w-full max-w-3xl text-left text-sm">
          <thead>
            <tr className="border-b border-outline-subtle text-on-light-secondary">
              <th className="py-2">Sample</th>
              <th>Foreground on background</th>
              <th>Used for</th>
              <th>Ratio</th>
            </tr>
          </thead>
          <tbody>
            {colorPairs.map(({ fg, bg, use, min }) => {
              const f = values[fg];
              const b = values[bg];
              const ratio = f && b ? contrast(f.rgb, b.rgb) : null;
              return (
                <tr key={`${fg}-${bg}`} className="border-b border-outline-faint">
                  <td className="py-2 pr-3">
                    <span
                      className="inline-block rounded-md px-3 py-1 font-semibold"
                      style={{ color: `var(${fg})`, background: `var(${bg})` }}
                    >
                      Aa
                    </span>
                  </td>
                  <td className="pr-3 font-mono text-xs">
                    {fg.replace("--color-", "")} on {bg.replace("--color-", "")}
                  </td>
                  <td className="pr-3">{use}</td>
                  <td className="whitespace-nowrap">
                    {ratio ? (
                      <>
                        {ratio.toFixed(2)}:1{" "}
                        <span className={ratio >= min ? "text-ink" : "font-semibold text-ink underline"}>
                          {ratio >= min ? `✓ ${min === 3 ? "3:1" : "AA"}` : `✗ below ${min}:1`}
                        </span>
                      </>
                    ) : (
                      "…"
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const meta = preview.meta({
  component: Colours,
  parameters: { layout: "fullscreen" },
});

export const AllColours = meta.story({
  name: "All colours",
  play: testOnly(async ({ canvas }) => {
    await expect(await canvas.findByText("--color-ink · #1a1a1a")).toBeVisible();
    await expect(canvas.getAllByRole("listitem").length).toBeGreaterThan(15);
  }),
});
