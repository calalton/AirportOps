type Env = { MODE?: string; VITEST?: string };

const env = (import.meta as unknown as { env?: Env }).env;
const inTestRun =
  Boolean(env?.VITEST) || env?.MODE === "test" || "__vitest_browser__" in globalThis || "__vitest_worker__" in globalThis;

/** Runs a play function only in the test run, so the canvas does not flash focus rings as each story loads. */
export const testOnly =
  <Context>(play: (context: Context) => Promise<void> | void) =>
  async (context: Context) => {
    if (inTestRun) await play(context);
  };
