import type { UsageProviderKind } from "@t3tools/contracts";

import { PROVIDER_DISPLAY_NAMES, ProviderDriverKind } from "@t3tools/contracts";

import type { UsageMetric } from "./usageShortcuts";

type UsageProviderPresentation = {
  readonly label: string;
  readonly color: string;
  readonly driverKind: ProviderDriverKind;
};

export const PROVIDER_PRESENTATION = {
  codex: {
    label: "Codex",
    color: "var(--contrast-foreground)",
    driverKind: ProviderDriverKind.make("codex"),
  },
  claude: {
    label: "Claude Code",
    color: "#d97757",
    driverKind: ProviderDriverKind.make("claudeAgent"),
  },
  grok: {
    label: PROVIDER_DISPLAY_NAMES[ProviderDriverKind.make("grok")] ?? "Grok",
    color: "color-mix(in oklab, var(--contrast-foreground) 72%, var(--background))",
    driverKind: ProviderDriverKind.make("grok"),
  },
  cursor: {
    label: PROVIDER_DISPLAY_NAMES[ProviderDriverKind.make("cursor")] ?? "Grok Build",
    color: "#8b8b8b",
    driverKind: ProviderDriverKind.make("cursor"),
  },
  opencode: {
    label: "OpenCode",
    color: "#5b9bbd",
    driverKind: ProviderDriverKind.make("opencode"),
  },
  antigravity: {
    label: "Antigravity",
    color: "#8c7bd1",
    driverKind: ProviderDriverKind.make("antigravity"),
  },
  pi: {
    label: "Pi",
    color: "#4d9f8a",
    driverKind: ProviderDriverKind.make("pi"),
  },
  muse: {
    label: "Muse Code",
    color: "#0866ff",
    driverKind: ProviderDriverKind.make("muse"),
  },
} satisfies Record<UsageProviderKind, UsageProviderPresentation>;

export const PROVIDER_ORDER = Object.keys(PROVIDER_PRESENTATION) as UsageProviderKind[];

export function providersWithUsage(
  totals: readonly {
    readonly provider: UsageProviderKind;
    readonly costUsd: number;
    readonly totalTokens: number;
  }[],
): readonly UsageProviderKind[] {
  const active = new Set(
    totals
      .filter((entry) => entry.totalTokens > 0 || entry.costUsd > 0)
      .map((entry) => entry.provider),
  );
  return PROVIDER_ORDER.filter((provider) => active.has(provider));
}

export function rankProvidersByMetric(
  providers: readonly UsageProviderKind[],
  totals: readonly {
    readonly provider: UsageProviderKind;
    readonly costUsd: number;
    readonly totalTokens: number;
  }[],
  metric: UsageMetric,
): readonly UsageProviderKind[] {
  const field = metric === "cost" ? "costUsd" : "totalTokens";
  const value = (provider: UsageProviderKind) =>
    totals.find((entry) => entry.provider === provider)?.[field] ?? 0;
  return providers.toSorted((left, right) => value(right) - value(left));
}

// # DPALUCH - changes BEGIN [account-usage]: Split Usage cost and tokens by provider account.
export interface UsageVisibility {
  readonly hiddenProviders: readonly UsageProviderKind[];
  readonly hiddenSources: readonly string[];
}

/**
 * Shows or hides one account of a provider. A provider with every account
 * hidden is stored as a hidden provider, so it stays hidden when it gets a new
 * account.
 */
export function setUsageAccountVisible(
  visibility: UsageVisibility,
  provider: UsageProviderKind,
  accountKeys: readonly string[],
  key: string,
  visible: boolean,
): UsageVisibility {
  const otherSources = visibility.hiddenSources.filter((entry) => !accountKeys.includes(entry));
  const hiddenAccounts = visibility.hiddenProviders.includes(provider)
    ? accountKeys
    : visibility.hiddenSources.filter((entry) => accountKeys.includes(entry));
  const nextHidden = visible
    ? hiddenAccounts.filter((entry) => entry !== key)
    : [...new Set([...hiddenAccounts, key])];
  const otherProviders = visibility.hiddenProviders.filter((entry) => entry !== provider);
  return accountKeys.every((entry) => nextHidden.includes(entry))
    ? { hiddenProviders: [...otherProviders, provider], hiddenSources: otherSources }
    : { hiddenProviders: otherProviders, hiddenSources: [...otherSources, ...nextHidden] };
}
// # DPALUCH - changes END [account-usage]
