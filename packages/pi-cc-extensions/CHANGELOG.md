# @herbertgao/pi-cc-extensions

## 1.0.28-local.1

### Patch Changes

- [#520](https://github.com/HerbertGao/pi-extensions/pull/520) [`0041a29`](https://github.com/HerbertGao/pi-extensions/commit/0041a29484207455d5366fe84a4934db2b77adc3) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay onto upstream pi-cc-extensions 1.0.28: settled codemode and ask_user_question collapsed output is cached for smoother rendering, and compact mode defers lazy-container child reads to avoid Pi-Bolt re-entry stack overflows, while keeping local mouse policy and write-diff cooperation.

## 1.0.27-local.2

### Patch Changes

- [#511](https://github.com/HerbertGao/pi-extensions/pull/511) [`60037d9`](https://github.com/HerbertGao/pi-extensions/commit/60037d973a9e38e430b44e3c8d74eb2502881dd6) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Fix ccstyle expanded group rows stacking spinners (`├ ⠋ ⠋` and an extra `⠏` on Agent's running stats line) by stripping braille/`⚠` icons from child title lines and replacing the leading spinner on pi-subagents' running status line with a space. Uncolored Agent types (`general-purpose`, etc.) now render pi-subagents' plain label (`Agent`, run `name`, or `displayName`) instead of raw `Subagent general-purpose` text, while types with a configured `color` keep their background badge.

## 1.0.27-local.1

### Patch Changes

- [#487](https://github.com/HerbertGao/pi-extensions/pull/487) [`64e502d`](https://github.com/HerbertGao/pi-extensions/commit/64e502d64cf94323c2e3411573d96585a8addf1b) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay onto upstream pi-cc-extensions 1.0.27: footer Git polling backs off after slow queries, skips content diff on clean working trees, and terminates stuck scan processes, while keeping local mouse policy and write-diff cooperation.

## 1.0.26-local.1

### Patch Changes

- [#470](https://github.com/HerbertGao/pi-extensions/pull/470) [`8e4a883`](https://github.com/HerbertGao/pi-extensions/commit/8e4a8837e9051ca5e749c07b79f8c9d160dbf3c0) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay onto upstream pi-cc-extensions 1.0.26: footer subscription marks apply only to real subscription sign-ins, and default-mode tool rendering avoids lazy-shell re-entry stack overflows on Pi 1.6.0, while keeping local mouse policy and write-diff cooperation.

## 1.0.25-local.2

### Patch Changes

- [#455](https://github.com/HerbertGao/pi-extensions/pull/455) [`f5b724b`](https://github.com/HerbertGao/pi-extensions/commit/f5b724bb7a4a49690fde179384655e9cafbcd6bf) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@estebanforge/pi-antigravity-bridge` to 1.21.2 and `pi-typesafe` to 0.19.0. Replay `@herbertgao/pi-cc-extensions` onto upstream 1.0.25. Pin optional Graphify PyPI `graphifyy` to 0.9.127 outside the npm aggregate.

## 1.0.24-local.1

### Patch Changes

- [#437](https://github.com/HerbertGao/pi-extensions/pull/437) [`ef45555`](https://github.com/HerbertGao/pi-extensions/commit/ef45555cdd35b0550ab66d57a1a7a2edf0757bfb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.24: footer git stats stop refreshing the index during concurrent git work, and fullscreen prompt-editor clicks align with the `❯` prefix while keeping local mouse and editor-slot policies.

## 1.0.23-local.1

### Patch Changes

- [#429](https://github.com/HerbertGao/pi-extensions/pull/429) [`52a4f9e`](https://github.com/HerbertGao/pi-extensions/commit/52a4f9eb747bb7c8c0cbd07c67e6e629ad6f987c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay onto upstream pi-cc-extensions 1.0.23, including compact table-copy redraw fixes while keeping regular-mode mouse policy and local write-diff cooperation.

## 1.0.22-local.6

### Patch Changes

- [#422](https://github.com/HerbertGao/pi-extensions/pull/422) [`8e29396`](https://github.com/HerbertGao/pi-extensions/commit/8e2939615a356090c2b25d29e2b7621090def5ff) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay pi-cc-extensions onto upstream 1.0.22. Hidden tools no longer inflate `/context` figures, and the status bar drops cost-currency settings. Regular mode still does not enable terminal mouse reporting.

  Vendor Impeccable 4.11.0 with engine 0.1.30, keeping local live-browser staging fixes.

  Bump bundled Antigravity bridge to 1.15.0, Qoder provider to 0.6.15, and pin Graphify PyPI 0.9.119. The Graphify CLI stays outside the npm aggregate.

## 1.0.21-local.4

### Patch Changes

- [#406](https://github.com/HerbertGao/pi-extensions/pull/406) [`364e65f`](https://github.com/HerbertGao/pi-extensions/commit/364e65f8a9e4bf7a9d79c58c0a54ebedd390dba4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Fix input editor prefix rendering for Pi 1.6+ `render()` readonly line buffers.

## 1.0.21-local.3

### Patch Changes

- [#402](https://github.com/HerbertGao/pi-extensions/pull/402) [`f0109df`](https://github.com/HerbertGao/pi-extensions/commit/f0109dfd7bb213fe26260a0c882e45d2bf83935d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Color the ccstyle Agent tool rows with each type's configured badge. pi-subagents exposes the label and color of every spawnable type over a new `subagents:rpc:list-agents` bus channel and announces registry changes with a `subagents:agents-changed` event; pi-cc-extensions pulls the table on `subagents:ready` and renders Agent rows as padded background badges (same palette, hex, 256-color quantization, and contrast rules as pi-subagents' own badges). Without pi-subagents on the bus the rows stay plain text.

## 1.0.21-local.2

### Patch Changes

- [#397](https://github.com/HerbertGao/pi-extensions/pull/397) [`42647d1`](https://github.com/HerbertGao/pi-extensions/commit/42647d16b171f766da6135fc937bd087e005a161) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Label an `Agent` run by identity: a registered type (Code Reviewer) keeps its type name while a named generic run shows its own `name`, in both the ccstyle transcript row and the pi-subagents badges. The `name` parameter accepts any characters — labels show it as given, `@handles` are slugged. `agency_register` seats catalog personas as session-scoped agent types over the new `subagents:rpc:register-agents` bus channels: the persona body becomes the system prompt, the card name and color become the label and badge, and the types vanish at the next session start without ever shadowing file-loaded agents.

## 1.0.21-local.1

### Patch Changes

- [#392](https://github.com/HerbertGao/pi-extensions/pull/392) [`e233ef6`](https://github.com/HerbertGao/pi-extensions/commit/e233ef6cee8184ff322521eae67bfa2b57bf483d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.21. Whole-table copy stays off until /ccstyle Features turns it on, and then copies a fullscreen assistant table as TSV, CSV, or Markdown. Markdown enhancement shares that transformer slot. Regular mode still does not enable terminal mouse reporting.

## 1.0.20-local.1

### Patch Changes

- [#383](https://github.com/HerbertGao/pi-extensions/pull/383) [`34e9a94`](https://github.com/HerbertGao/pi-extensions/commit/34e9a9445806afbd5be85034fe32ceea1919f9eb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - A compact round sealed by an outer tool no longer absorbs the next message while earlier tools are still running. The summary row stays put when it is already in front of that outer tool.

- [#380](https://github.com/HerbertGao/pi-extensions/pull/380) [`148a621`](https://github.com/HerbertGao/pi-extensions/commit/148a621b39675e5c7aaec52e4a171a6a91ed49b2) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.19. Round summaries end with the completion time and count a write together with a later edit of the same file. An older summary that only stored a write count still renders, including its duration. Expanded cards leave a blank row between tool blocks, including after a multi-row image. After /new or /reload resets the editor, the old editor is not written back. Turning the prefix off and back on in one open panel still keeps the last choice. Regular mode still does not enable terminal mouse reporting.

- [#383](https://github.com/HerbertGao/pi-extensions/pull/383) [`34e9a94`](https://github.com/HerbertGao/pi-extensions/commit/34e9a9445806afbd5be85034fe32ceea1919f9eb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.20. Round summaries show the date with the completion time, and a round seals when an outer tool appears so later work starts a new summary. Expanded cards reuse unchanged rows, and a background row that already fits keeps its styling. An older summary that only stored a write count still renders. Regular mode still does not enable terminal mouse reporting.

## 1.0.18-local.1

### Patch Changes

- [#377](https://github.com/HerbertGao/pi-extensions/pull/377) [`b02be94`](https://github.com/HerbertGao/pi-extensions/commit/b02be9410f637abc110fd2ee02def0f9d75fd419) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.18. Expanded cards drop the blank row between Input and Output. Inline images in an expanded group line up with the output text, and in fullscreen they keep the card background. Regular mode still does not enable terminal mouse reporting.

## 1.0.17-local.1

### Minor Changes

- [#374](https://github.com/HerbertGao/pi-extensions/pull/374) [`4d323bd`](https://github.com/HerbertGao/pi-extensions/commit/4d323bdfd68139885b475e721ad150d9ee4958ea) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.17. Ctrl+O leaves a long finished bang-command output to Pi and still opens the fullscreen transcript otherwise. The context chip can use Pi's auto-compaction point as its limit. Plain mermaid fences use Pi's renderer, and dialect fences stay here. Turning the editor prefix off and back on in one /ccstyle panel keeps the last choice. Regular mode still does not enable terminal mouse reporting.

## 1.0.16-local.1

### Minor Changes

- [#362](https://github.com/HerbertGao/pi-extensions/pull/362) [`47bf3d5`](https://github.com/HerbertGao/pi-extensions/commit/47bf3d5c5d482a4fcb1e60a994455a4fc6bbe5e4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.16. Ctrl+O opens a fullscreen transcript with tools expanded and leaves the live transcript unchanged. The session token chip follows the Nerd Font switch, compact summaries wait until a declared tool is mounted, and diff colors follow success and error. Regular mode still does not enable terminal mouse reporting.

### Patch Changes

- [#362](https://github.com/HerbertGao/pi-extensions/pull/362) [`47bf3d5`](https://github.com/HerbertGao/pi-extensions/commit/47bf3d5c5d482a4fcb1e60a994455a4fc6bbe5e4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Keep a shell tool's elapsed time when Ctrl+O opens the fullscreen transcript.

## 1.0.15-local.1

### Minor Changes

- [#356](https://github.com/HerbertGao/pi-extensions/pull/356) [`b167a96`](https://github.com/HerbertGao/pi-extensions/commit/b167a9639df433cd722fb12b7fb6368404178a0a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.15. A running tool can expand to its full command and live output, and the package includes CC Dark HC and CC Light HC. Expanding a card in the lower half of the screen keeps following. Regular mode still does not enable terminal mouse reporting.

## 1.0.14-local.1

### Patch Changes

- [#353](https://github.com/HerbertGao/pi-extensions/pull/353) [`d7118e9`](https://github.com/HerbertGao/pi-extensions/commit/d7118e94347a57977fdaaedd81ea8bd6a02f5976) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Finish a compact summary from the turn's real activity and place it above the exposed lines. An abort during the pre-write snapshot still prevents the file from being written. A write that already reached disk still reports success.

## 1.0.13-local.1

### Minor Changes

- [#348](https://github.com/HerbertGao/pi-extensions/pull/348) [`140f4fb`](https://github.com/HerbertGao/pi-extensions/commit/140f4fbc8600deaaf6f5ac253088e043b5194dc4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Separate the completed thinking preview from the in-progress preview, and add an opt-in footer chip for this conversation's token total. Agent summary numbers keep their semantic colors.

### Patch Changes

- [#346](https://github.com/HerbertGao/pi-extensions/pull/346) [`641894f`](https://github.com/HerbertGao/pi-extensions/commit/641894ff5dc34a38ab41905f27a3077cc865ab91) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Document Pi 1.5.0 as the tested host and publish each package changelog so Pi can show Extension Updates after an update. Agency tools and clef keep the same TypeBox schemas, built from typebox because Pi 1.5 no longer re-exports Type. Peer ranges stay open. The BTW fullscreen handoff resolves `@narumitw/pi-tui-kit@0.68.1` inside the existing `^0.68.0` range.

## 1.0.12-local.1

### Patch Changes

- [#326](https://github.com/HerbertGao/pi-extensions/pull/326) [`eb63524`](https://github.com/HerbertGao/pi-extensions/commit/eb63524cdff6e93b681cfa317c3b52dbf5b5566a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Match names in `excludeRenderers` without regard to case, highlight each side of a diff omission separately, and send writes through Pi's path handling so a WSL drive path lands on the real drive. A write that has already reached disk still reports success if the turn is aborted afterward.

## 1.0.11-local.1

### Minor Changes

- [#319](https://github.com/HerbertGao/pi-extensions/pull/319) [`3b863fa`](https://github.com/HerbertGao/pi-extensions/commit/3b863fadb83bdb9e858ee0d1f49dc7f20e09f8c5) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay upstream pi-cc-extensions 1.0.11. Subagent notifications render as cards, and an idle compact session finishes the trailing round instead of leaving it on Running. Regular mode still does not turn on terminal mouse reporting, and local session guards and Action Fusion write diffs stay in place.

## 1.0.9-local.2

### Patch Changes

- [#315](https://github.com/HerbertGao/pi-extensions/pull/315) [`bead12b`](https://github.com/HerbertGao/pi-extensions/commit/bead12b80a3436883390b89a91169622546c4808) Thanks [@github-actions](https://github.com/apps/github-actions)! - Replay upstream pi-cc-extensions 1.0.9 onto the full tree: fix `/ccstyle` editor-prefix toggle freezing input, memoize footer session statistics on long sessions, keep image payload lines from stalling compact rendering, and stop writing back stale editor factories after Pi resets. Bump the bundled Qoder provider to 0.6.5.

## 1.0.8-local.1

### Patch Changes

- [#301](https://github.com/HerbertGao/pi-extensions/pull/301) [`b79b640`](https://github.com/HerbertGao/pi-extensions/commit/b79b640048f3e871db5791cf2e6cb8cbb1a183c7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync upstream 1.0.8: preserve inline text and notification positions across compact segments, share expanded tool panels across messages, and unify back-to-bottom labels, new-message counts, shortcuts, and click priority in dock and native modes.

## 1.0.7-local.1

### Minor Changes

- [#298](https://github.com/HerbertGao/pi-extensions/pull/298) [`0bec596`](https://github.com/HerbertGao/pi-extensions/commit/0bec5963c7165ddb155872d65e2d9f3625b696f9) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync upstream 1.0.7: add the default-on `enableMarkdownEnhance` switch, leave admonitions and bare links to Pi’s native renderer, and fix streaming token counts for Anthropic placeholder usage and tool-call arguments. Preserve the local lifecycle and Action Fusion behavior without reintroducing the abandoned regular-mode SGR wiring.

## 1.0.6-local.1

### Patch Changes

- [#293](https://github.com/HerbertGao/pi-extensions/pull/293) [`6568b44`](https://github.com/HerbertGao/pi-extensions/commit/6568b449f6bef7ea93a3990bd46179e0f5cc0fdd) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay pi-cc-extensions onto upstream v1.0.6 without the rejected regular-mode mouse wiring, and bump the published companion pins from issue [#291](https://github.com/HerbertGao/pi-extensions/issues/291).

## 1.0.4-local.1

### Patch Changes

- [#287](https://github.com/HerbertGao/pi-extensions/pull/287) [`3a0deb9`](https://github.com/HerbertGao/pi-extensions/commit/3a0deb96297aa6da94fe40724a3945ef16c34497) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Stop bundling resume-from and lower the Node engines floor to `>=22.19.0`, matching Pi. Node 24 was copied from resume-from's engines field; these packages do not use a Node 24-only API. Pi's bundled Node 22 can install the current release instead of silently selecting an older one.

- [#288](https://github.com/HerbertGao/pi-extensions/pull/288) [`ec336b0`](https://github.com/HerbertGao/pi-extensions/commit/ec336b0ec89b9bd46dfc321703de432d22811615) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay pi-cc-extensions onto upstream 1.0.4 and pi-subagents onto upstream 0.22.0, keeping local patches. Advance companion pins through ponytail 5.2.0, ask-user-question 2.13.8, fast-mode 0.1.14, pi-lens 4.4.3, pi-provider-qoder 0.5.1, and pi-web-access 0.40.0.

## 1.0.3-local.1

### Patch Changes

- [#282](https://github.com/HerbertGao/pi-extensions/pull/282) [`920b3ea`](https://github.com/HerbertGao/pi-extensions/commit/920b3ea5fbff23912782ab10bdd0f997deab79a6) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay `@herbertgao/pi-cc-extensions` onto upstream v1.0.3 (`281d23fa`). Take the absorbed custom-prompt and write-byte fixes, configurable TTFT display, real `/context` accounting, and the compact resume/empty-summary fixes. Keep the scoped package identity, Action Fusion write-diff cooperation, and the session-switch guards. No installed configuration, credentials, or sessions are migrated.

## 0.12.0

### Minor Changes

- [#277](https://github.com/HerbertGao/pi-extensions/pull/277) [`bee6343`](https://github.com/HerbertGao/pi-extensions/commit/bee63433d16f32fb54b6c045ef95b9362712c9b8) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay `@herbertgao/pi-cc-extensions` onto upstream v1.0.1 (`0188b76`). Bring in footer currency and Git status, token rate and TTFT, sticky user prompts, ask-user-question rendering, summary-only edit previews, and shell durations. Existing `inputClip` settings are still read as `toolLabelClip`; `scrollStepLines` is removed. Keep the scoped package identity, Action Fusion write-diff cooperation, and the guard that ignores provider error usage. A later content block no longer recounts cumulative usage into the live token rate, and sticky-prompt clicks stay inside the bar so the scrollbar column still scrolls. No installed configuration, credentials, or sessions are migrated.

## 0.11.1

### Patch Changes

- [#265](https://github.com/HerbertGao/pi-extensions/pull/265) [`852c350`](https://github.com/HerbertGao/pi-extensions/commit/852c350ae6d29eff97d16d72c93010a43ef899f2) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively port reviewed upstream renderer fixes for unnamed tool definitions, original renderer receivers, per-run thinking expansion, expanded-tool viewport stability, same-round panel protection, and compact expand-hint hover. Preserve local configuration and footer behavior.

## 0.11.0

### Minor Changes

- [#258](https://github.com/HerbertGao/pi-extensions/pull/258) [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay the locally customized extensions on the latest upstream code while keeping the scoped packages, host-provided Pi SDK, and local rich-diff and Action Fusion compatibility.

  - Bring in pi-cc-extensions 0.9.10, including codemode call trees, expanded input highlighting, the persistent expanded-card background setting, and MCP status chips.
  - Bring in the latest SoL-Pi mainline, including projection-based compaction economics, cache-debt accounting, compaction-rejection recovery, and temporary evidence archives for non-persistent sessions.
  - Keep all four SoL-Pi features opt-in. Temporary evidence archives remain on disk for consumers and require cleanup by the host or caller.

### Patch Changes

- [#258](https://github.com/HerbertGao/pi-extensions/pull/258) [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Keep ccstyle write rich diffs when Action Fusion owns the write tool. Capture the bounded previous-file metadata inside Pi's mutation queue while retaining fused follow-up commands, file URL paths, and cancellation checks. Expanded edit/write diffs also retain sanitized follow-up command output. Third-party writers without the collaboration hook and custom write operations retain the existing ownership warning and fallback.

## 0.10.0

### Minor Changes

- [#252](https://github.com/HerbertGao/pi-extensions/pull/252) [`056db8f`](https://github.com/HerbertGao/pi-extensions/commit/056db8f9bb2ebadbc6297435d6df67d5da175e8e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Import upstream pi-cc-extensions 0.9.9 directly and retire the long-lived local fork. Carries eight local fixes on top with their regression tests (session-reference guards, agent discovery, Markdown code protection, write-abort honesty, diff \r/colon-ANSI handling, entry teardown, working-message guards, agent-summary path fallback). Compact mode shows the full collapsed diff card, tool summaries use the width-adaptive viewport, and the configurable footer replaces the pi-footer companion.

## 0.9.7

### Patch Changes

- [#250](https://github.com/HerbertGao/pi-extensions/pull/250) [`e7ae14c`](https://github.com/HerbertGao/pi-extensions/commit/e7ae14c849a03453b5ebd162a25f552f781c4a28) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Port reviewed upstream 0.9.6–0.9.9 fixes: stop the working-message refresh timer on a stale ctx instead of crashing Pi, preserve POSIX path separators, and yield the rich write diff with a one-time notice when another extension owns `write`.

## 0.9.6

### Patch Changes

- [#248](https://github.com/HerbertGao/pi-extensions/pull/248) [`c14c004`](https://github.com/HerbertGao/pi-extensions/commit/c14c0042a8e02862cd6718dd60e4ffb22314165c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Use Pi 0.99+'s native MCP implementation instead of registering the removed `pi-mcp-adapter`, declare Pi-hosted packages as wildcard peers, update `@tifan/pi-handoff` to 2.2.2 for its Herdr startup retry fix, and pin `pi-typesafe` to 0.8.0.

## 0.9.5

### Patch Changes

- [#232](https://github.com/HerbertGao/pi-extensions/pull/232) [`9c3c40f`](https://github.com/HerbertGao/pi-extensions/commit/9c3c40f113c62437f76d300042fc59fbf15954c0) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Require the unified Pi 0.87.1 dependency line across published packages.

## 0.9.4

### Patch Changes

- [#219](https://github.com/HerbertGao/pi-extensions/pull/219) [`6525a59`](https://github.com/HerbertGao/pi-extensions/commit/6525a5995b8bb815517e326f1eef78d25c0a3c5e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `pi-multi-account@1.22.0` for automatic multi-account failover and rotation across supported Pi providers. Update the aggregate host to Pi 0.85.1 and widen the maintained child package compatibility ranges.

## 0.9.3

### Patch Changes

- [#210](https://github.com/HerbertGao/pi-extensions/pull/210) [`fb69760`](https://github.com/HerbertGao/pi-extensions/commit/fb69760aebf11ec94970bd85ca50bd750b4adb5a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `pi-typesafe@0.5.0` and `pi-jev-auto-mode@0.4.1`, and raise the aggregate Pi baseline to 0.85.1 for their peer requirements. Broaden the maintained child packages' Pi 0.84/0.85 compatibility ranges so they remain installable in the upgraded aggregate.

## 0.9.2

### Patch Changes

- [#194](https://github.com/HerbertGao/pi-extensions/pull/194) [`36375ab`](https://github.com/HerbertGao/pi-extensions/commit/36375abba98b73b7b49f6ded5f84db8c81c9e1d9) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Prevent session-reference autocomplete and before-agent loading from using an invalidated extension context after session replacement, and preserve current-session references when a cancellable switch is aborted.

- [#196](https://github.com/HerbertGao/pi-extensions/pull/196) [`6eb3639`](https://github.com/HerbertGao/pi-extensions/commit/6eb36392071592619fa3e4a84e12ac4f8f819502) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync reviewed upstream companion packages and port `pi-cc-extensions` 0.8.71:

  - Port `pi-cc-extensions` 0.8.71: render Pi omission markers in line-number gutters with `⋮`, omit trailing terminal markers, and restore official fullscreen scroll-to-end button when `/ccstyle off` or on teardown.
  - Advance bundled companion pins:
    - `@dietrichgebert/ponytail@4.10.0`: assets and runtime hooks updates.
    - `@juicesharp/rpiv-ask-user-question@2.10.1`: option list and tab bar view refinements.
    - `@pi-plugins/fast-mode@0.1.12`: schema and match helpers update.
    - `@tifan/pi-copy-response@0.2.7`, `@tifan/pi-inline-skills@1.0.6`, `@tifan/pi-mermaid-open@0.2.1`, `@tifan/pi-preferred-thinking@1.0.2`, `@tifan/pi-recap@0.4.7`: latest bugfixes and compatibility maintenance.
    - `pi-mcp-adapter@2.34.0`: add plugin loaders, auth flow enhancements, and dependency updates.

## 0.9.1

### Patch Changes

- [#182](https://github.com/HerbertGao/pi-extensions/pull/182) [`ab02286`](https://github.com/HerbertGao/pi-extensions/commit/ab022861e15c8549ba947365111aa54b7664cbfa) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Port `pi-cc-extensions` 0.8.70: the rich-diff parser accepts Pi's space-delimited numbered rows only while no hunk header has been seen, so unified hunks keep numeric source content instead of treating it as a gutter, and Pi's blank-number `...` omission rows render as metadata without invented line numbers. Long path summaries are relativized against the tool cwd and middle-truncated so the filename stays visible in single-tool, tool-group, and compact edit/write summaries while keeping live-viewport clipping.

## 0.9.0

### Minor Changes

- [#150](https://github.com/HerbertGao/pi-extensions/pull/150) [`76c6af7`](https://github.com/HerbertGao/pi-extensions/commit/76c6af71d1bd5c99a1ab38a8f37e6daaf10418fa) Thanks [@github-actions](https://github.com/apps/github-actions)! - Port `pi-cc-extensions` 0.8.69: separate `expandedInputMaxLines` (default 5) and `expandedOutputMaxLines` (default 10) config fields so tool card Input and Output sections can be capped independently; the show-more "… +N more lines • click to show more" hint moves to the truncated tail line instead of the section header; double-click collapse now uses a mouseup-arm/unarm pattern to prevent terminals that emit synthetic press events from misidentifying a single click as a double click; Pi 0.85's official "Jump to latest" overlay is suppressed when the local scroll-to-bottom button is active to avoid two overlapping controls. Advance companion `@narumitw/pi-btw` pin to 0.57.0 (adds a themed, clickable Jump to latest control).

## 0.8.60

### Patch Changes

- [#132](https://github.com/HerbertGao/pi-extensions/pull/132) [`e873d36`](https://github.com/HerbertGao/pi-extensions/commit/e873d36513deb902028faa0bf095641a57cb2ae4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Advance reviewed pi-cc-extensions provenance through 0.8.68 while preserving local viewport clipping, renderer lifecycle, Markdown, mouse, and rich-diff hardening.

## 0.8.59

### Patch Changes

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-cc-extensions 0.8.67 with accurate context accounting, configurable dim thinking text, safer tool animation timing, and PowerShell command recognition.

## 0.8.58

### Patch Changes

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-cc-extensions through 0.8.66 with a Memory context partition, hoverable context overlays, and a dedicated UI settings tab.

## 0.8.57

### Patch Changes

- [#112](https://github.com/HerbertGao/pi-extensions/pull/112) [`6f11ad0`](https://github.com/HerbertGao/pi-extensions/commit/6f11ad03ccbb6ec186aa508f85a1b1d2cdd81c31) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Isolate message hint hover, unify expanded summary card styling, and keep thinking panels stable across transcript rebuilds.

## 0.8.56

### Patch Changes

- [#89](https://github.com/HerbertGao/pi-extensions/pull/89) [`ed31f65`](https://github.com/HerbertGao/pi-extensions/commit/ed31f65b3c4a8757a1248970b5cea2853ad82342) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-cc-extensions through 0.8.63 with bounded thinking previews, renderer caching, separate write diff limits, and safer fullscreen click behavior.

## 0.8.55

### Patch Changes

- [#67](https://github.com/HerbertGao/pi-extensions/pull/67) [`5ec4a6d`](https://github.com/HerbertGao/pi-extensions/commit/5ec4a6dd8c0e1c385363d91ea88e519e92119150) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-cc-extensions through 0.8.60, including context token reconciliation, tool-result previews, and multiline Markdown link hitboxes while preserving local renderer patches.

## 0.8.54

### Patch Changes

- [#47](https://github.com/HerbertGao/pi-extensions/pull/47) [`3be5ed4`](https://github.com/HerbertGao/pi-extensions/commit/3be5ed48294b3b5a3306c9562c5ec93f52c13705) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync selected pi-cc-extensions 0.8.56 features: optional feature registration, streaming-safe Mermaid rendering, and lightweight admonition blocks.

- [#36](https://github.com/HerbertGao/pi-extensions/pull/36) [`c56fb9e`](https://github.com/HerbertGao/pi-extensions/commit/c56fb9e6a4d426f136a5bf3e909c1e2e7a190ffc) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Use the available terminal width for tool commands and paths instead of pre-truncating summaries to fixed 80% and 96-character limits.

## 0.8.53

### Patch Changes

- [#28](https://github.com/HerbertGao/pi-extensions/pull/28) [`aa7e682`](https://github.com/HerbertGao/pi-extensions/commit/aa7e68296c40b044eefd871f90c8142f0aebea02) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync `pi-cc-extensions` with upstream 0.8.54, including the upstream renderer layout, live style-mode reshaping, stable compact-round timing, consistently folded Agent/Task cards, reload-safe mouse state, cleanup-safe compact-thinking coexistence, and focused renderer lifecycle/data-integrity fixes.

## 0.8.52

### Patch Changes

- [#19](https://github.com/HerbertGao/pi-extensions/pull/19) [`e81fd4f`](https://github.com/HerbertGao/pi-extensions/commit/e81fd4f8b840b6af9c7015b5629e50987820764e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync pi-cc-extensions with upstream 0.8.53, including modular fullscreen mouse handling, resume/reload transcript refresh, persistent thinking visibility, updated light/dark themes, and fenced-code-safe circled-number rendering.
