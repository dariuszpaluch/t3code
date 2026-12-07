import { describe, expect, it } from "vite-plus/test";

// # DPALUCH - changes BEGIN [account-usage]: Split Usage cost and tokens by provider account.
/* oxlint-disable t3code/no-low-value-comments -- Fork policy keeps the previous implementation here. */
// import { rankProvidersByMetric } from "./usageProviders";
/* oxlint-enable t3code/no-low-value-comments */
import { setUsageAccountVisible } from "./usageProviders";
// # DPALUCH - changes END [account-usage]

// # DPALUCH - changes BEGIN [account-usage]: Split Usage cost and tokens by provider account.
describe("setUsageAccountVisible", () => {
  const keys = ["work", "personal"];
  const none = { hiddenProviders: [], hiddenSources: [] };

  it("hides one account and keeps the provider visible", () => {
    expect(setUsageAccountVisible(none, "claude", keys, "personal", false)).toEqual({
      hiddenProviders: [],
      hiddenSources: ["personal"],
    });
  });

  it("hides the provider when its last account is hidden", () => {
    const onlyWork = { hiddenProviders: [], hiddenSources: ["personal", "codex-home"] };
    expect(setUsageAccountVisible(onlyWork, "claude", keys, "work", false)).toEqual({
      hiddenProviders: ["claude"],
      hiddenSources: ["codex-home"],
    });
  });

  it("shows only the chosen account of a hidden provider", () => {
    const hidden = { hiddenProviders: ["claude" as const], hiddenSources: [] };
    expect(setUsageAccountVisible(hidden, "claude", keys, "work", true)).toEqual({
      hiddenProviders: [],
      hiddenSources: ["personal"],
    });
  });
});
// # DPALUCH - changes END [account-usage]
