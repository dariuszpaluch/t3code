<!-- # DPALUCH - changes BEGIN [fork-traceability]: Record what changed in this fork and why. -->

# Dpaluch fork changelog

Record new fork-specific changes here. Use a stable change ID shared with the source comments. Keep entries newest first.

<!-- Historical changes before this policy are a separate backfill task. This file does not claim to contain their complete history. -->

Changes before 2026-11-17 were marked later, in the `fork-backfill` entry. Upstream pull request code that this branch merges is not marked, except the copied `server.priceUsage` code.

<!-- # DPALUCH - changes BEGIN [nightly-20261210]: Update nightly while keeping the useful fork features and removing the unused Jira shortcut. -->

## 2026-12-10

### nightly-20261210

- **Area:** nightly integration, sidebar filters and desktop build.
- **Change:** merge upstream `v0.1.16-nightly.20261210.6004` (`06d197ab25d0`) into `dpaluch-nightly`. Remove the Jira branch shortcut at the owner's request.
- **Why:** use the current nightly without maintaining an unused shortcut.
- **Compatibility:** retain Obsidian note links, session cost and cache, per-account Usage and the Claude monthly reset assumption. Move machine filtering into upstream's isolated, virtualized project menu. Keep the upstream used/remaining limit preference. Keep project-folder actions and the scoped New action on the selected machine.
- **Cleanup:** remove the Jira link component, helper, tests, toolbar slot and build declarations. Stop syncing closed PR `30730`; its machine-filter implementation stays in this branch.
- **Files:** `apps/web/src/components/Sidebar.tsx`, `Sidebar.logic.ts`, `Sidebar.browser.test.tsx`, `sidebar/SidebarProjectScopeMenu.tsx`, `chat/ThreadDetailsUsage.tsx`, `ChatView.tsx`, `BranchToolbar.tsx`, `chat/WorkJiraTicketLink.tsx` (deleted), `apps/web/src/lib/workJiraTicket.ts` and its test (deleted), `apps/web/src/vite-env.d.ts`, `apps/web/src/i18n/translations/*.json`, `dpaluch/prs.txt`, and this changelog. Other merged changes come from upstream.
- **Traceability:** retain the upstream menu function as inactive comments before its replacement. Restoring the toolbar and build declarations to upstream removes the retired Jira markers from those files.
- **JSON record:** regenerate web translation catalogs from merged source. Preserve existing translations and remove the retired Jira label. JSON does not permit inline markers.
- **Validation:** all 234 focused tests pass, including the existing menu performance test after its placeholder and row count follow the retained machine filters. Changed-file checks pass formatting, lint, unused-code and patch checks, GraphQL generation, translation catalogs, typechecks in 54 packages, tests in 37 files and React Compiler checks in 18 files. macOS arm64 packaging and payload validation pass. Build `v0.1.16-nightly.20261210.6004-dpaluch.local-bebb0c3388` is signed and staged for the existing installer, which waits for the running app to close. No new permanent tests or interactive app pass.

<!-- # DPALUCH - changes END [nightly-20261210] -->

<!-- # DPALUCH - changes BEGIN [obsidian-click-ipc]: Restore note opening after desktop popup restrictions. -->

## 2026-12-07

### obsidian-click-ipc

- **Area:** Markdown links in the desktop app.
- **Change:** send validated Obsidian note links through desktop IPC on primary and middle clicks, including clicks with modifier keys.
- **Why:** upstream's popup handler now accepts only web URLs. Letting Chromium open an Obsidian link in a new window silently drops it.
- **Files:** `apps/web/src/components/ChatMarkdown.tsx`.
- **Compatibility:** retain the existing Obsidian navigation validator and desktop shell checks. Browser and mobile link handling is unchanged.
- **Proof:** a temporary adaptation of the existing Markdown permissions test fails before the fix and passes after it. Primary, modified and middle clicks reach the desktop shell with the original URL. Restore the original test after verification; no permanent callback-wiring test is added.
- **Validation:** all 71 focused Markdown, Obsidian validator and desktop shell tests pass. Changed-file checks pass, including all 441 tests, typechecks in 54 packages, translations and React Compiler checks. macOS arm64 packaging, payload validation and signature verification pass. Build `v0.1.15-nightly.20261207.5851-dpaluch.obsidian-808f2ada84` is staged for the existing installer to apply after the app closes. Opening the Obsidian application itself was not tested.

<!-- # DPALUCH - changes END [obsidian-click-ipc] -->

<!-- # DPALUCH - changes BEGIN [nightly-20261207]: Keep fork features on the latest upstream nightly. -->

## 2026-12-07

### nightly-20261207

- **Area:** nightly integration and desktop build.
- **Change:** merge upstream `v0.1.15-nightly.20261207.5851` (`c058b67914`) into `dpaluch-nightly`.
- **Why:** update the app while keeping the fork customizations.
- **Compatibility:** retain Obsidian links, session cost and cache, machine filtering with upstream search changes, and account filters with upstream's set comparison fix. Keep fork regression coverage while accepting upstream's deliberate test cleanup.
- **Files:** `apps/mobile/src/lib/markdownLinks.ts` and its test; `apps/server/src/usage/UsageService.test.ts`; `apps/web/src/components/ChatMarkdown.browser.test.tsx`, `ChatView.tsx`, `Sidebar.tsx`, `Sidebar.logic.test.ts`, `usage/UsagePage.tsx`, `usage/usagePagePreferences.test.ts`, `usage/usageProviders.test.ts`; `apps/web/src/state/usage.ts`, `apps/web/src/uiStateStore.test.ts`, `packages/shared/src/usageMerge.test.ts`, and web translation catalogs. Other merged changes come from upstream.
- **JSON record:** regenerate web translation catalogs from merged source, preserving upstream and fork messages. JSON does not permit inline markers.
- **Validation:** dependency installation, formatting, lint, unused-code checks, patch validation, GraphQL generation, translation catalogs, typechecks in 54 packages, all 441 tests across 38 files, and React Compiler checks pass. macOS arm64 packaging, payload validation and signature verification pass. Build `v0.1.15-nightly.20261207.5851-dpaluch.local-47bc3586b5` is staged with the existing installer, which waits for the running app to close. Fork whitespace checks pass. No interactive UI pass was run.

<!-- # DPALUCH - changes END [nightly-20261207] -->

<!-- # DPALUCH - changes BEGIN [nightly-20261204]: Keep fork features on the latest upstream nightly. -->

## 2026-12-04

### nightly-20261204

- **Area:** nightly integration and desktop build.
- **Change:** merge upstream `v0.1.14-nightly.20261204.5690` (`a86306b39d`) into `dpaluch-nightly`.
- **Why:** update the app while keeping the fork customizations.
- **Compatibility:** retain account ownership for provider transcripts, including retired Grok sources. Keep machine filtering with route reveal and project controls. Add session cost and cache to the movable details card. Convert fork UI messages to upstream's tagged translation syntax.
- **Files:** `apps/server/src/usage/UsageService.ts`, `apps/web/src/state/usage.ts`, `apps/web/src/components/Sidebar.tsx`, `components/usage/UsagePage.tsx`, `components/chat/ThreadDetailsPanel.tsx`, `ThreadDetailsUsage.tsx`, `threadDetailsItems.ts`, `threadDetailsItems.test.ts`, and `WorkJiraTicketLink.tsx`. Other merged changes come from upstream.
- **JSON record:** regenerate web translation catalogs from merged source, preserving upstream and fork messages. JSON does not permit inline markers.
- **Validation:** dependency installation, formatting, lint, unused-code checks, patch validation, GraphQL generation, typechecks in 44 packages, all 819 tests across 44 files, and React Compiler checks pass. Web, mobile and desktop translation catalogs match source. macOS arm64 packaging, payload validation and signature verification pass. Build `v0.1.14-nightly.20261204.5690-dpaluch.local-52120bb7cb` is staged with the existing installer, which waits for the running app to close. Fork whitespace checks pass. No interactive UI pass was run.

<!-- # DPALUCH - changes END [nightly-20261204] -->

<!-- # DPALUCH - changes BEGIN [nightly-20261129]: Retain fork features on current upstream main. -->

## 2026-11-29

### nightly-20261129

- **Area:** upstream integration and desktop build.
- **Change:** merge upstream main at `5a6be7105c` into `dpaluch-nightly`.
- **Why:** update the app while keeping the fork customizations.
- **Conflicts:** retain machine filters with upstream favicon fallbacks, session costs beside tasks and machine load, both Markdown test groups, and Obsidian links beside sandbox URLs. Use upstream's usage guide with the account-filter instructions retained.
- **Files:** `apps/web/src/components/Sidebar.tsx`, `ChatMarkdown.browser.test.tsx`, `ChatView.tsx`, `apps/web/src/components/chat/ThreadDetailsPanel.tsx`, `ThreadDetailsUsage.tsx`, `threadDetailsItems.ts`, `packages/contracts/src/usage.ts`, `packages/shared/src/markdownHast.ts`, `docs/user/usage.md`, `apps/server/src/usage/UsageService.test.ts` and web translation catalogs. Other merged changes come from upstream.
- **JSON record:** regenerate web translation catalogs from merged source, preserving upstream translations and fork labels. JSON does not permit inline markers.
- **Compatibility:** update the existing account-ownership test for upstream's approved-instance history scope. The default home is no longer read after an instance moves to a custom home.
- **Validation:** dependency installation, format, lint, knip, unused-patch validation, GraphQL generation, typechecks in 44 packages, all 745 tests across 41 files and React Compiler checks pass. Translation catalogs match source in web, mobile and desktop. The focused UsageService and ChatView run also passes all 103 tests. macOS arm64 packaging, payload validation and signature verification pass. The signed app is staged with the existing installer, which waits for the running app to close. Fork-only whitespace checks pass.

<!-- # DPALUCH - changes END [nightly-20261129] -->

<!-- # DPALUCH - changes BEGIN [nightly-20261124]: Retain fork customizations on current upstream main. -->

## 2026-11-24

### nightly-20261124

- **Area:** upstream integration and desktop build.
- **Change:** merge upstream main at `4cff209428` into `dpaluch-nightly`.
- **Why:** update the app while keeping the fork customizations.
- **Conflicts:** retain machine filters beside upstream project creation and preferred-machine selection. Keep the persisted machine filter and Jira build settings. Move the Obsidian scheme to upstream's extracted Markdown sanitizer.
- **Files:** `apps/web/src/components/Sidebar.tsx`, `Sidebar.logic.ts`, `apps/web/src/uiStateStore.ts`, `apps/web/src/vite-env.d.ts`, `packages/shared/src/markdownPipeline.ts`, `packages/shared/src/markdownHast.ts` and web translation catalogs. Other merged changes come from upstream.
- **JSON record:** regenerate web translation catalogs from merged source, preserving upstream translations and fork labels. JSON does not permit inline markers.
- **Validation:** dependency installation, format, lint, knip, unused-patch validation, GraphQL generation, typechecks in 43 packages and React Compiler checks pass. Tests pass 701 of 702 cases. The right-panel keyboard shortcut case recorded in earlier nightly updates still fails. macOS arm64 packaging, payload validation and signature verification pass. The signed app is staged with the existing installer, which waits for the running app to close. Fork-only whitespace checks pass; upstream patch files retain their original whitespace.

<!-- # DPALUCH - changes END [nightly-20261124] -->

<!-- # DPALUCH - changes BEGIN [nightly-20261121]: Keep fork features compatible with current upstream main. -->

## 2026-11-21

### nightly-20261121

- **Area:** upstream integration and desktop build.
- **Change:** merge upstream main at `d57b83d85e` into `dpaluch-nightly`.
- **Why:** update the app while retaining the fork customizations.
- **Conflicts:** retain Obsidian URL validation with upstream's optional URL target, the Jira branch link with upstream's repository controls, and both sidebar test imports.
- **Files:** `apps/mobile/src/lib/openExternalUrl.ts`, `apps/web/src/components/BranchToolbar.tsx`, `apps/web/src/components/Sidebar.logic.test.ts`. Other merged changes come from upstream.
- **Validation:** dependency installation, format, lint, knip, unused-patch validation, GraphQL generation, typechecks in 43 packages and React Compiler checks pass. Tests pass 696 of 699 cases. The same three keyboard and panel-shortcut browser cases recorded on November 20 still fail. macOS arm64 packaging, payload validation and signature verification pass. The build is staged for the existing installer, which waits for the running app to close.

<!-- # DPALUCH - changes END [nightly-20261121] -->

<!-- # DPALUCH - changes BEGIN [nightly-20261120]: Keep fork features on the latest upstream nightly. -->

## 2026-11-20

<!-- # DPALUCH - changes BEGIN [claude-calendar-reset]: Give monthly Claude budgets a calendar reset for the pace marker. -->

### claude-calendar-reset

- **Area:** Claude monthly usage limits.
- **Change:** assume monthly spend resets at midnight on the first day of the next month in the server's timezone. Derive the duration from actual month boundaries, including daylight-saving changes.
- **Why:** show the existing time marker and reset tooltip for monthly budgets that have no reset metadata.
- **Files:** `apps/server/src/provider/claudeUsageLimits.ts`, `apps/server/src/provider/claudeUsageLimits.test.ts`.
- **Validation:** the existing budget test fails before the change and passes after it. All 139 adapter, proxy and shared-limit tests pass. Focused lint, server typecheck and `git diff --check` pass. A runtime check in `Europe/Warsaw` verifies March and October daylight-saving boundaries and a December 1 reset. This is a fork assumption, not a reset date reported by Claude.

<!-- # DPALUCH - changes END [claude-calendar-reset] -->

### nightly-20261120

- **Area:** nightly integration and desktop build.
- **Change:** merge upstream `v0.1.11-nightly.20261120.4979` (`59651c1761`) into `dpaluch-nightly`.
- **Why:** update the app while retaining the fork's Obsidian links, machine filtering, session costs and account usage.
- **Conflict:** use upstream's `tick={timeLeft}` and percentage label. Remove the fork's duplicate reset countdown at the owner's request. Session cost and cache details remain.
- **Files:** `apps/web/src/components/chat/ThreadDetailsUsage.tsx`. Other merged changes come from upstream.
- **Validation:** 221 focused unit tests pass. Changed-file checks pass format, lint, knip, unused-patch validation, GraphQL generation, typechecks in 42 packages and React Compiler checks. The broader suite passes 663 of 666 tests; the same three macOS keyboard cases reported on 2026-11-18 still fail. i18n catalogs match source. macOS arm64 packaging, payload validation and signature verification pass. Build `v0.1.11-nightly.20261120.4979-dpaluch.1` is staged; the existing installer waits for the running app to close.

<!-- # DPALUCH - changes END [nightly-20261120] -->

<!-- # DPALUCH - changes BEGIN [nightly-20261118]: Keep fork features on the latest upstream nightly. -->

## 2026-11-18

### nightly-20261118

- **Area:** nightly integration.
- **Change:** merge upstream `v0.1.11-nightly.20261118.4890` (`8cf97b5f06`) into `dpaluch-nightly`.
- **Why:** update the app while keeping Obsidian links, machine filtering, session cost and per-account usage.
- **Conflicts:** retain both sets of imports, machine scope rows and account visibility; keep upstream translated labels and pass its message resolver to the reset countdown.
- **Files:** `apps/web/src/components/ChatMarkdown.tsx`, `apps/web/src/components/Sidebar.tsx`, `apps/web/src/components/chat/ThreadDetailsUsage.tsx`, `apps/web/src/components/chat/threadDetailsItems.ts`, `apps/web/src/components/usage/UsagePage.tsx`. Also adapt `apps/web/src/components/chat/WorkJiraTicketLink.tsx` to the translation rule. Other changes come from upstream.
- **Compatibility:** mark fork labels for translation and regenerate `apps/web/src/i18n/translations/*.json`. New keys use English fallback. JSON has no inline markers; existing entries are preserved except obsolete project-only filter labels. Update the existing `ThreadDetailsPanel.browser.test.tsx` fixture with empty session data.
- **Validation:** 140 focused unit tests and 42 Markdown/panel browser tests pass. Typechecks pass in all 42 affected packages. Format, focused lint, knip, unused-patch validation, React Compiler checks and i18n catalog checks pass. The broader suite passes 643 of 646 tests: two native-menu keyboard cases also fail with upstream components on macOS; the panel shortcut case fails in the suite but passes in isolation. The first desktop build passes packaging, payload validation and signature verification. The existing installer waits for the running app to close.

<!-- # DPALUCH - changes END [nightly-20261118] -->

## 2026-11-17

### public-fork-note-links

- **Area:** agent instructions for the public fork.
- **Change:** prohibit private information in repository content. Require both Obsidian and source-file links for notes in private chat replies.
- **Why:** open notes in Obsidian or T3 Code's right panel while keeping actual vault names and paths outside the repository.
- **Files:** `AGENTS.md`, `dpaluch/CHANGELOG.md`.
- **Validation:** reviewed the documentation diff for private information. `git diff --check` passes. No runtime code changed.

### fork-backfill

- **Area:** source traceability of the older fork changes.
- **Change:** add BEGIN/END markers to the fork changes made before 2026-11-17: `sync-script`, `price-usage`, `session-cost-cache`, `work-jira-link` and `account-usage`. Keep the upstream text of each replaced block as inactive comments above the active code. Add one changelog entry per change.
- **Why:** find the old customizations, their original code and their reasons the same way as the new ones.
- **Base:** upstream `v0.1.11-nightly.20261117.4838`. The markers describe the code at `c31e8cfa23`, not the original commits, because merges moved some blocks.
- **Not marked:** upstream code by other authors (`c8131c0e00`, `a103ed460b`, `64b56be583`, `748437fea4`, pull request 30730 machine filter), and blocks that already carry `obsidian-links`, `obsidian-emoji`, `nightly-20261117` or `fork-traceability`.
- **Files:** 30 source, script and doc files, with 100 marker pairs in total. The per-change entries below list them.
- **Placement:** most markers wrap whole statements or JSX elements. Where a change adds or replaces only an item inside an import list, an object, a destructuring pattern, a type or a JSX attribute list, the markers sit between the items. Two long replaced blocks wrap a whole function (`UsageProviderFilter`, `deriveSelection`).
- **Validation:** `git diff HEAD` removes no line in the 30 files. Every added line is a comment. TypeScript output without comments is identical to `HEAD` for 28 `.ts` and `.tsx` files, except blank JSX text around the three `{/* */}` markers. BEGIN/END pairs match per file and per change ID. Formatter check and focused lint pass with `--report-unused-disable-directives`. 21 web, 24 shared, 3 client-runtime and 70 server tests pass (server run with `TMPDIR=/private/tmp`). Shared, contracts, client-runtime and server typechecks pass. Web typecheck keeps the one existing error at `ThreadDetailsPanel.browser.test.tsx:145`. No push or history rewrite.
- **Lint:** only the retained original blocks of 3 lines or more carry `oxlint-disable t3code/no-low-value-comments` for that block. Active code stays checked.

### nightly-20261117

- **Area:** nightly integration and desktop build.
- **Change:** merge upstream `v0.1.11-nightly.20261117.4838` (`ea6d3fc30f`) into `dpaluch-nightly`, after rebuilding the local Obsidian changes at `9e7edb8f94`.
- **Why:** use the latest nightly while keeping Obsidian navigation, note emoji, machine filtering, Jira links and per-account usage.
- **Conflicts:** keep both Markdown imports; keep the provider-owner test alongside upstream Cursor retention tests; combine machine-scope reset with the new in-place route reveal argument; retain account rows under upstream paragraph markup.
- **Files:** `apps/web/src/components/ChatMarkdown.tsx`, `apps/web/src/components/Sidebar.tsx`, `apps/web/src/components/usage/UsagePage.tsx`, `apps/server/src/usage/UsageService.test.ts`. Other upstream files remain imported as upstream code. Conflict adaptations use `[nightly-20261117]` where the fork changes upstream behavior.
- **Build:** `v0.1.10-nightly.20261115.4723-dpaluch.local-9e7edb8f94` built successfully, passed macOS payload validation, and was signed and staged by the existing Mac build script. The running app stays open; installation waits for it to close.
- **Updated build:** the merged nightly was also rebuilt as `v0.1.11-nightly.20261117.4838-dpaluch.local-0ebd305250`. Packaging and macOS payload validation pass. The existing script signed it and staged it in `~/Programming/t3code-dpaluch-nightly/.out/pending.app`; it replaces the earlier staged build and installs after the running app closes.
- **Validation:** 237 focused unit tests and 39 browser Markdown tests pass. UsageService uses `TMPDIR=/private/tmp` to avoid macOS `/var` symlink comparisons. The browser suite passes after refreshing its generated Vitest cache. Shared, desktop, mobile and server typechecks pass; web retains the existing missing-`session` error in `ThreadDetailsPanel.browser.test.tsx:145`. Conflict-file lint and marker checks pass. Upstream patch-file whitespace is preserved. No push or history rewrite.

### fork-traceability

- **Area:** development workflow and source traceability.
- **Change:** start this changelog and require BEGIN/END markers for new fork changes. Keep replaced lines as inactive comments above their replacements.
- **Why:** find each local customization, its original code and its reason without reconstructing the whole git history.
- **Files:** `AGENTS.md`, `dpaluch/CHANGELOG.md`, and the marked blocks in this integration.

<!-- - **Scope:** prospective policy. Earlier pricing, account usage, Jira and sync modifications are deferred to the separate backfill task. -->

- **Scope:** policy for new changes. The earlier pricing, session cost, account usage, Jira link and sync changes were marked later in `fork-backfill`.
- **Validation:** all 13 source files retain the same parsed code after annotations. BEGIN/END pairs match in all 15 marked files. The package JSON remains valid.
- **Lint:** keep exceptions for `t3code/no-low-value-comments` limited to the three retained original blocks. Active code remains checked. Focused lint passes with one existing `oxc/no-this-in-exported-function` warning in `markdownPipeline.ts`.

### obsidian-emoji

- **Area:** web, desktop and mobile Markdown links.
- **Change:** show 📝 before Obsidian note links. Use the current native icon interface and keep the emoji's colors.
- **Why:** distinguish Obsidian links from ordinary web links and Markdown file links without changing their labels or destinations.
- **Files:** `apps/web/src/components/ChatMarkdown.tsx`, `apps/mobile/src/lib/markdownLinkIcons.ts`, `apps/mobile/src/native/useEnrichedLinkVariants.ts`, and `apps/mobile/assets/link-icons/obsidian.png`.
- **Related commit:** `f154752097`. This integration ports that change to the current nightly icon API.
- **Binary record:** `obsidian.png` is a new 64 x 64 transparent PNG. There is no previous asset. SHA-256: `e0d520b740720887145fee43550bc75fa0304141e38a637c027a433f551ee6f5`.

### obsidian-links

- **Area:** shared URI validation, desktop dispatch, web Markdown rendering and mobile links.
- **Change:** allow only `obsidian://open` navigation with the supported `vault`, `file`, `path` and `paneType` parameters. Continue blocking writing, plugin commands and image-source launches.
- **Why:** the existing URL filters removed Obsidian links or refused to dispatch them to the operating system.
- **Files:** `packages/shared/src/obsidianUri.ts`, its test, `packages/shared/src/markdownPipeline.ts`, `packages/shared/package.json`, `apps/desktop/src/electron/ElectronShell.ts`, `apps/web/src/components/ChatMarkdown.tsx`, `apps/mobile/src/lib/markdownLinks.ts`, `apps/mobile/src/lib/openExternalUrl.ts`, and their regression tests.
- **Related commit:** `2856cc0fb5`. This integration keeps newer upstream editor/app URL support and moves the web regression to the current browser test suite.
- **Integration base:** the existing fork at `c08963ac87`, based on upstream `v0.1.10-nightly.20261115.4723`. The running app is not rebuilt or restarted by this change.
- **Tests:** 67 focused unit tests and 34 real-browser Markdown tests pass on this nightly base. Shared, desktop and mobile typechecks pass.
- **Known baseline failure:** the web typecheck fails at `apps/web/src/components/chat/ThreadDetailsPanel.browser.test.tsx:145` because its props omit `session`. The same error occurs on unchanged `dpaluch-nightly` at `c08963ac87`. This integration does not modify that test or component.

#### JSON record

`packages/shared/package.json` adds the following export. Existing exports remain unchanged. JSON does not permit inline comments, so this entry is its change marker.

```json
"./obsidianUri": {
  "types": "./src/obsidianUri.ts",
  "import": "./src/obsidianUri.ts"
}
```

## 2026-11-11

### account-usage

- **Area:** Usage page, usage merge, server usage sources and client runtime.
- **Change:** split cost and tokens by provider account. The server lists the provider instances that own each history directory. The Usage page shows each account under its provider. The provider dropdown can hide one account and keep the others. Accounts that share a history directory show as one entry.
- **Why:** with two Codex or two Claude accounts, Usage showed one total per provider.
- **Files:** `apps/server/src/usage/UsageService.ts` and test, `apps/web/src/components/usage/UsagePage.tsx`, `usagePagePreferences.ts` and test, `usageProviders.ts` and test, `apps/web/src/state/usage.ts`, `docs/user/usage.md`, `packages/client-runtime/src/state/usageAccounts.ts` and test, `packages/contracts/src/usage.ts`, `packages/shared/src/usageMerge.ts` and test, and `packages/client-runtime/package.json`.
- **Related commit:** `bfb4553a4c`. The merge `0ebd305250` kept the account totals under upstream paragraph markup (`nightly-20261117`).
- **Markers:** 56 pairs in 14 files. Upstream text of replaced blocks stays as inactive comments.
- **Validation:** see `fork-backfill`. Usage tests pass.

#### JSON record

`packages/client-runtime/package.json` adds the following export after `./state/usage`. Existing exports remain unchanged. JSON does not permit inline comments, so this entry is its change marker.

```json
"./state/usage-accounts": {
  "types": "./src/state/usageAccounts.ts",
  "default": "./src/state/usageAccounts.ts"
}
```

## 2026-11-07

### work-jira-link

- **Area:** web chat toolbar.
- **Change:** threads in the work folder show the Jira ticket of their branch left of the branch name. The link opens in the system browser. `BranchToolbar` gets a `beforeBranch` slot so the branch keeps its place. The work folder and the Jira browse URL come from the build (`VITE_DPALUCH_WORK_FOLDER`, `VITE_DPALUCH_JIRA_BROWSE_URL`). Without them the link is off.
- **Why:** open the ticket of a work thread in one click, without putting work paths or company URLs in the public code.
- **Files:** `apps/web/src/components/ChatView.tsx`, `apps/web/src/components/BranchToolbar.tsx`, `apps/web/src/components/chat/WorkJiraTicketLink.tsx`, `apps/web/src/lib/workJiraTicket.ts` and test, `apps/web/src/vite-env.d.ts`.
- **Related commits:** `90548be81b` (link) and `0f7293b2a5` (place left of the branch name).
- **Markers:** 9 pairs in 6 files.
- **Validation:** see `fork-backfill`. `workJiraTicket` tests pass.

### session-cost-cache

- **Area:** web thread details card.
- **Change:** add a "Session cost and cache" section (off by default) with the API price estimate of the thread, the prompt cache hit rate and the time until the cache expires. A cold cache shows how many tokens the next message writes to the cache again. Usage limit rows show the time to reset next to the percentage.
- **Why:** see the cost and cache state of a thread, like a terminal status line.
- **Files:** `apps/web/src/components/ChatView.tsx`, `apps/web/src/components/chat/ThreadDetailsPanel.tsx`, `ThreadDetailsUsage.tsx`, `threadDetailsItems.ts`, `apps/web/src/lib/sessionUsage.ts` and test.
- **Related commits:** `a8a9afe6bc` and the cold-cache part of `90548be81b`.
- **Depends on:** `price-usage`. Servers without `server.priceUsage` show "Unavailable" for the cost row.
- **Markers:** 19 pairs in 6 files.
- **Validation:** see `fork-backfill`. `sessionUsage` tests pass. The web typecheck error at `ThreadDetailsPanel.browser.test.tsx:145` comes from the required `session` prop of this change; the test file is not updated.

### price-usage

- **Area:** server usage service, RPC contract and client runtime.
- **Change:** add the `server.priceUsage` RPC. It prices token totals with the same rates, overrides and model aliases as Usage.
- **Why:** the session cost row needs prices for live thread totals.
- **Source:** copied from upstream pull request https://github.com/pingdotgg/t3code/pull/32261 with the same names. Drop commit `2710b61680` and these markers after that pull request is merged.
- **Files:** `apps/server/src/auth/RpcAuthorization.ts`, `apps/server/src/observability/RpcInstrumentation.ts`, `apps/server/src/usage/UsageService.ts` and test, `apps/server/src/ws.ts`, `packages/client-runtime/src/state/server.ts`, `packages/contracts/src/rpc.ts`, `packages/contracts/src/usage.ts`.
- **Related commit:** `2710b61680`.
- **Markers:** 14 pairs in 8 files.
- **Validation:** see `fork-backfill`. The `UsageService` test "prices turn totals with overrides and aliases for Insights" passes.

### sync-script

- **Area:** branch maintenance.
- **Change:** add `dpaluch/sync.sh` and `dpaluch/prs.txt`. The script merges the newest upstream nightly tag and the newest head of each listed upstream pull request into `dpaluch-nightly`. With `--push` it also pushes the branch and tags the new head for the Mac build.
- **Why:** keep the fork on the newest nightly without manual merges.
- **Files:** `dpaluch/sync.sh`, `dpaluch/prs.txt`. Both are new files, wrapped as a whole. The code is not changed.
- **Related commit:** `adec8ad4aa`.
- **Markers:** 1 pair in each file.

<!-- # DPALUCH - changes END [fork-traceability] -->
