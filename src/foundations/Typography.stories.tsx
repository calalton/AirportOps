import preview from "../../.storybook/preview";
import { expect } from "storybook/test";
import { fontFamilies, textSizes } from "./typography";
import { testOnly } from "../../.storybook/testOnly";

const sample = "Gate 14 · BA 117 · London to New York";

function Typography() {
  return (
    <div className="space-y-12 p-8">
      <header>
        <h1 className="font-display text-headline font-semibold text-ink">Typography</h1>
        <p className="mt-1 text-on-light-secondary">
          Two families and one size scale, all tokens in <code>globals.css</code>. Use the classes (
          <code>font-display</code>, <code>text-title</code>, <code>font-bold</code>, <code>italic</code>), never raw
          sizes.
        </p>
      </header>

      <section aria-labelledby="families" className="space-y-6">
        <h2 id="families" className="font-display text-subtitle font-semibold text-ink">
          Families
        </h2>
        {fontFamilies.map((family) => (
          <article key={family.token} className="rounded-2xl p-5 ring-1 ring-outline-subtle">
            <p className="text-label text-on-light-muted">
              {family.role} · <code>{family.token}</code> · <code>{family.utility}</code>
            </p>
            <p className={`${family.utility} mt-1 text-display text-ink`}>{family.name}</p>
            <p className="mt-1 text-label text-on-light-secondary">{family.usage}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
              {family.weights.flatMap(({ label, utility }) =>
                (["", "italic"] as const).map((style) => (
                  <li key={`${label}-${style}`} className="rounded-xl bg-paper-hover p-3">
                    <p className={`${family.utility} ${utility} ${style} text-title text-ink`}>Aa 0123</p>
                    <p className="mt-1 text-caption text-on-light-muted">
                      {label}
                      {style && " italic"} · <code>{utility}{style && " italic"}</code>
                    </p>
                  </li>
                )),
              )}
            </ul>
            <p className={`${family.utility} mt-4 text-body text-ink`}>{sample}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="sizes">
        <h2 id="sizes" className="mb-4 font-display text-subtitle font-semibold text-ink">
          Sizes
        </h2>
        <ul className="divide-y divide-outline-faint">
          {textSizes.map(({ utility, size, lineHeight, usage }) => (
            <li key={utility} className="grid items-baseline gap-x-6 gap-y-1 py-3 md:grid-cols-[14rem_1fr]">
              <p className="text-label text-on-light-muted">
                <code>{utility}</code> · {size} / {lineHeight}
                <br />
                {usage}
              </p>
              <p className={`${utility} font-display text-ink`}>{sample}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const meta = preview.meta({
  component: Typography,
  parameters: { layout: "fullscreen" },
});

export const AllTypography = meta.story({
  name: "All typography",
  play: testOnly(async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Typography" })).toBeVisible();
    await expect(canvas.getAllByRole("article")).toHaveLength(2);
    await expect(canvas.getAllByText(/^Gate 14/).length).toBeGreaterThan(5);
  }),
});
