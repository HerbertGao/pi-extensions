# @herbertgao/pi-extensions

## 2027.1.0

### Patch Changes

- [#532](https://github.com/HerbertGao/pi-extensions/pull/532) [`c46ba8e`](https://github.com/HerbertGao/pi-extensions/commit/c46ba8ec8d3abc1c0c6873e959a744313905d884) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@narumitw/pi-caffeinate` to 0.49.26 and promote `@narumitw/pi-tui-kit` to `^0.81.0`. Pin optional Graphify PyPI `graphifyy` to 0.9.140 outside the npm aggregate.

## 2026.12.30

### Patch Changes

- [#529](https://github.com/HerbertGao/pi-extensions/pull/529) [`e1a0615`](https://github.com/HerbertGao/pi-extensions/commit/e1a0615abec828f3634c29dbab3a74dbffd0882a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin optional Graphify PyPI `graphifyy` to 0.9.139 outside the npm aggregate.

## 2026.12.29

### Patch Changes

- [#526](https://github.com/HerbertGao/pi-extensions/pull/526) [`74c00ae`](https://github.com/HerbertGao/pi-extensions/commit/74c00ae77947ae280bf0fea3574c3c2113727a12) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin optional Graphify PyPI `graphifyy` to 0.9.138 outside the npm aggregate.

- Updated dependencies [[`74c00ae`](https://github.com/HerbertGao/pi-extensions/commit/74c00ae77947ae280bf0fea3574c3c2113727a12)]:
  - @herbertgao/pi-impeccable@0.8.2

## 2026.12.28

### Patch Changes

- [#523](https://github.com/HerbertGao/pi-extensions/pull/523) [`ee54260`](https://github.com/HerbertGao/pi-extensions/commit/ee5426009c44b3db10fea57a82688509eb283e58) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin optional Graphify PyPI `graphifyy` to 0.9.137 outside the npm aggregate.

## 2026.12.27

### Patch Changes

- Updated dependencies [[`0041a29`](https://github.com/HerbertGao/pi-extensions/commit/0041a29484207455d5366fe84a4934db2b77adc3)]:
  - @herbertgao/pi-cc-extensions@1.0.27

## 2026.12.26

### Patch Changes

- Updated dependencies [[`b8430d8`](https://github.com/HerbertGao/pi-extensions/commit/b8430d8bc927c5ea3b30ccb5e797b752ba750ad4)]:
  - @herbertgao/pi-impeccable@0.8.1

## 2026.12.25

### Patch Changes

- Updated dependencies [[`1871b0a`](https://github.com/HerbertGao/pi-extensions/commit/1871b0aa5295de273cd98fe3cc84d2ac34fc4e3e)]:
  - @herbertgao/pi-bark@0.2.3

## 2026.12.24

### Patch Changes

- [#512](https://github.com/HerbertGao/pi-extensions/pull/512) [`c80ada9`](https://github.com/HerbertGao/pi-extensions/commit/c80ada9a8bff68585a67dbe8d56feb5fd5d8dba4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Stop `agency_register` text output placing `(color)` and `[tools]` directly after `subagent_type` (e.g. `subagent_type: X (slate) [none]`), which models read as part of the type name and passed verbatim to `Agent` — silently falling back to `general-purpose`, losing the registered persona and `tools: "none"` surface. Lines now emit `subagent_type="..."` with explicit `color=` / `tools=` metadata, and `promptGuidelines` / tool description state that only the quoted value belongs in `subagent_type`.

- Updated dependencies [[`c80ada9`](https://github.com/HerbertGao/pi-extensions/commit/c80ada9a8bff68585a67dbe8d56feb5fd5d8dba4)]:
  - @herbertgao/pi-agency@0.1.6

## 2026.12.23

### Patch Changes

- [#511](https://github.com/HerbertGao/pi-extensions/pull/511) [`60037d9`](https://github.com/HerbertGao/pi-extensions/commit/60037d973a9e38e430b44e3c8d74eb2502881dd6) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Fix ccstyle expanded group rows stacking spinners (`├ ⠋ ⠋` and an extra `⠏` on Agent's running stats line) by stripping braille/`⚠` icons from child title lines and replacing the leading spinner on pi-subagents' running status line with a space. Uncolored Agent types (`general-purpose`, etc.) now render pi-subagents' plain label (`Agent`, run `name`, or `displayName`) instead of raw `Subagent general-purpose` text, while types with a configured `color` keep their background badge.

- [#509](https://github.com/HerbertGao/pi-extensions/pull/509) [`3039c9e`](https://github.com/HerbertGao/pi-extensions/commit/3039c9ec74451161aa1f74197011848d0ffef61e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin optional Graphify PyPI `graphifyy` to 0.9.133 outside the npm aggregate.

- Updated dependencies [[`60037d9`](https://github.com/HerbertGao/pi-extensions/commit/60037d973a9e38e430b44e3c8d74eb2502881dd6)]:
  - @herbertgao/pi-cc-extensions@1.0.27

## 2026.12.22

### Patch Changes

- Updated dependencies [[`7e59780`](https://github.com/HerbertGao/pi-extensions/commit/7e59780deca17f8227c4e39b4f8f456c98aa3433)]:
  - @herbertgao/pi-impeccable@0.8.0

## 2026.12.21

### Patch Changes

- [#503](https://github.com/HerbertGao/pi-extensions/pull/503) [`060eeba`](https://github.com/HerbertGao/pi-extensions/commit/060eeba4d06423d146bb0723138497e956eac304) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@narumitw/pi-caffeinate` to 0.49.25 and promote `@narumitw/pi-tui-kit` to `^0.80.0`.

## 2026.12.20

### Patch Changes

- [#500](https://github.com/HerbertGao/pi-extensions/pull/500) [`50443d1`](https://github.com/HerbertGao/pi-extensions/commit/50443d1c98df778746b794aaadd05178e2ecebc4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin optional Graphify PyPI `graphifyy` to 0.9.132 outside the npm aggregate.

## 2026.12.19

### Patch Changes

- [#497](https://github.com/HerbertGao/pi-extensions/pull/497) [`68f97c9`](https://github.com/HerbertGao/pi-extensions/commit/68f97c9e68ffca3e0adba871c7a0c28d0e3e612a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin optional Graphify PyPI `graphifyy` to 0.9.131 outside the npm aggregate.

## 2026.12.18

### Patch Changes

- [#493](https://github.com/HerbertGao/pi-extensions/pull/493) [`d556894`](https://github.com/HerbertGao/pi-extensions/commit/d556894d8b739c9998f045580163314470917543) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@narumitw/pi-caffeinate` to 0.49.24 and promote `@narumitw/pi-tui-kit` to `^0.79.0`.

## 2026.12.17

### Minor Changes

- [#490](https://github.com/HerbertGao/pi-extensions/pull/490) [`5834f72`](https://github.com/HerbertGao/pi-extensions/commit/5834f72390737d23ed2eefd2c0c6265bc0175db6) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-web-access 0.49.0: custom search and fetch providers, local PDF reads, retrieval-only mode, and removal of fourteen built-in search resellers (restore via custom-provider recipes). Aggregate smoke covers local PDF fetch and removed-provider errors.

## 2026.12.16

### Patch Changes

- Updated dependencies [[`64e502d`](https://github.com/HerbertGao/pi-extensions/commit/64e502d64cf94323c2e3411573d96585a8addf1b), [`64e502d`](https://github.com/HerbertGao/pi-extensions/commit/64e502d64cf94323c2e3411573d96585a8addf1b)]:
  - @herbertgao/pi-cc-extensions@1.0.26
  - @herbertgao/pi-impeccable@0.7.7

## 2026.12.15

### Patch Changes

- Updated dependencies [[`78b36a8`](https://github.com/HerbertGao/pi-extensions/commit/78b36a80768964ac7ab0bd665e719bd1eb284fe9)]:
  - @herbertgao/pi-subagents@0.27.0

## 2026.12.14

### Patch Changes

- [#482](https://github.com/HerbertGao/pi-extensions/pull/482) [`002f7b9`](https://github.com/HerbertGao/pi-extensions/commit/002f7b9b74c0198f9f8d9678b40dd82787268a52) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@narumitw/pi-caffeinate` to 0.49.23 and promote `@narumitw/pi-tui-kit` to `^0.78.0`.

## 2026.12.13

### Patch Changes

- [#479](https://github.com/HerbertGao/pi-extensions/pull/479) [`7f224b4`](https://github.com/HerbertGao/pi-extensions/commit/7f224b424e9f91b156f6ec42f5c7667992f270e6) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@narumitw/pi-caffeinate` to 0.49.22 and promote `@narumitw/pi-tui-kit` to `^0.77.0`. Pin optional Graphify PyPI `graphifyy` to 0.9.130 outside the npm aggregate.

- Updated dependencies [[`7f224b4`](https://github.com/HerbertGao/pi-extensions/commit/7f224b424e9f91b156f6ec42f5c7667992f270e6), [`7f224b4`](https://github.com/HerbertGao/pi-extensions/commit/7f224b424e9f91b156f6ec42f5c7667992f270e6)]:
  - @herbertgao/pi-impeccable@0.7.6
  - @herbertgao/pi-subagents@0.27.0

## 2026.12.12

### Patch Changes

- [#476](https://github.com/HerbertGao/pi-extensions/pull/476) [`1a4233c`](https://github.com/HerbertGao/pi-extensions/commit/1a4233c9806860dc6444728f5ad8043376fc27b6) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin ponytail 5.4.0, including the task-to-pr skill and band import fixes.

- Updated dependencies [[`1a4233c`](https://github.com/HerbertGao/pi-extensions/commit/1a4233c9806860dc6444728f5ad8043376fc27b6)]:
  - @herbertgao/pi-impeccable@0.7.5

## 2026.12.11

### Patch Changes

- [#473](https://github.com/HerbertGao/pi-extensions/pull/473) [`7e6d9df`](https://github.com/HerbertGao/pi-extensions/commit/7e6d9df2a0a97f5a7b3a8b50e2be98db73ce2fe8) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@tifan/pi-recap` to 0.5.0, which adds `/recap color`, `/recap spacing`, and `/recap persist` display options.

## 2026.12.10

### Patch Changes

- Updated dependencies [[`8e4a883`](https://github.com/HerbertGao/pi-extensions/commit/8e4a8837e9051ca5e749c07b79f8c9d160dbf3c0), [`8e4a883`](https://github.com/HerbertGao/pi-extensions/commit/8e4a8837e9051ca5e749c07b79f8c9d160dbf3c0)]:
  - @herbertgao/pi-cc-extensions@1.0.25
  - @herbertgao/pi-impeccable@0.7.4

## 2026.12.9

### Patch Changes

- [#467](https://github.com/HerbertGao/pi-extensions/pull/467) [`8d4473d`](https://github.com/HerbertGao/pi-extensions/commit/8d4473d5df6218abefbc27397dbdb1ee70394e5b) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Vendored Impeccable advances to 4.13.6 with engine 0.1.40 and updated skill playbooks. Bump bundled `@narumitw/pi-caffeinate` to 0.49.21 and promote `@narumitw/pi-tui-kit` to `^0.76.0`. Pin optional Graphify PyPI `graphifyy` to 0.9.129 outside the npm aggregate.

- Updated dependencies [[`8d4473d`](https://github.com/HerbertGao/pi-extensions/commit/8d4473d5df6218abefbc27397dbdb1ee70394e5b)]:
  - @herbertgao/pi-impeccable@0.7.3

## 2026.12.8

### Patch Changes

- [#463](https://github.com/HerbertGao/pi-extensions/pull/463) [`ab5b158`](https://github.com/HerbertGao/pi-extensions/commit/ab5b1588e9126771813b5cebb30c649d219db46e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Stop bundling `@estebanforge/pi-antigravity-bridge` and `pi-commandcode-provider` in the aggregate installer. Install them with `pi install npm:<package>` when Antigravity (`agy` on the host) or Command Code models are needed.

## 2026.12.7

### Patch Changes

- [#460](https://github.com/HerbertGao/pi-extensions/pull/460) [`94ae8d7`](https://github.com/HerbertGao/pi-extensions/commit/94ae8d7bbc5e0a239524e407db18b79ac490ff61) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Stop bundling pi-lens, pi-provider-qoder, @narumitw/pi-btw, @pi-plugins/fast-mode, and pi-typesafe in the aggregate installer. Install them with `pi install npm:<package>` when needed. Strip bundled pi-web-access marketing assets (demo video and banner image) during pack so search and fetch stay available with a smaller tarball.

## 2026.12.6

### Patch Changes

- [#458](https://github.com/HerbertGao/pi-extensions/pull/458) [`af48acd`](https://github.com/HerbertGao/pi-extensions/commit/af48acd560ff0e786065f2b4ec38770d16b48921) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@estebanforge/pi-antigravity-bridge` to 1.21.3, `@pi-plugins/fast-mode` to 0.2.2, and `pi-lens` to 4.6.0. Pin optional Graphify PyPI `graphifyy` to 0.9.128 outside the npm aggregate.

## 2026.12.5

### Patch Changes

- [#455](https://github.com/HerbertGao/pi-extensions/pull/455) [`f5b724b`](https://github.com/HerbertGao/pi-extensions/commit/f5b724bb7a4a49690fde179384655e9cafbcd6bf) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@estebanforge/pi-antigravity-bridge` to 1.21.2 and `pi-typesafe` to 0.19.0. Replay `@herbertgao/pi-cc-extensions` onto upstream 1.0.25. Pin optional Graphify PyPI `graphifyy` to 0.9.127 outside the npm aggregate.

- Updated dependencies [[`f5b724b`](https://github.com/HerbertGao/pi-extensions/commit/f5b724bb7a4a49690fde179384655e9cafbcd6bf)]:
  - @herbertgao/pi-cc-extensions@1.0.25

## 2026.12.4

### Patch Changes

- [#452](https://github.com/HerbertGao/pi-extensions/pull/452) [`603ed0a`](https://github.com/HerbertGao/pi-extensions/commit/603ed0a2fef528c11425edc69861fc036061f9dd) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@estebanforge/pi-antigravity-bridge` to 1.20.1 so Windows child-process spawns no longer flash a visible console window under console-less hosts such as pi-web.

## 2026.12.3

### Patch Changes

- [#449](https://github.com/HerbertGao/pi-extensions/pull/449) [`4f087a1`](https://github.com/HerbertGao/pi-extensions/commit/4f087a15e53f801075a5e2ec716381d9ffd7fb66) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled Antigravity bridge to 1.20.0, Command Code provider to 0.8.9, and vendored Impeccable to 4.13.2 with engine 0.1.36. Pin Graphify PyPI `0.9.126` outside the npm aggregate.

- Updated dependencies [[`4f087a1`](https://github.com/HerbertGao/pi-extensions/commit/4f087a15e53f801075a5e2ec716381d9ffd7fb66)]:
  - @herbertgao/pi-impeccable@0.7.2

## 2026.12.2

### Patch Changes

- [#446](https://github.com/HerbertGao/pi-extensions/pull/446) [`aa8da98`](https://github.com/HerbertGao/pi-extensions/commit/aa8da98a84756c1106e65567ec750f64bb35fc38) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled Antigravity bridge to 1.19.0, TypeSafe to 0.18.0, and vendored Impeccable to 4.13.1 with engine 0.1.35. Pin Graphify PyPI `0.9.125` outside the npm aggregate.

- Updated dependencies [[`aa8da98`](https://github.com/HerbertGao/pi-extensions/commit/aa8da98a84756c1106e65567ec750f64bb35fc38)]:
  - @herbertgao/pi-impeccable@0.7.1

## 2026.12.1

### Patch Changes

- [#443](https://github.com/HerbertGao/pi-extensions/pull/443) [`0d1ef40`](https://github.com/HerbertGao/pi-extensions/commit/0d1ef40a9c207f90043d30b7949b38805f219234) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-provider-qoder 0.6.16 so the offline static model fallback matches the current Qoder catalog after upstream model renames and removals.

- Updated dependencies [[`0d1ef40`](https://github.com/HerbertGao/pi-extensions/commit/0d1ef40a9c207f90043d30b7949b38805f219234)]:
  - @herbertgao/pi-impeccable@0.7.0

## 2026.12.0

### Patch Changes

- [#440](https://github.com/HerbertGao/pi-extensions/pull/440) [`e938fac`](https://github.com/HerbertGao/pi-extensions/commit/e938fac861c5a12c50b602c5909aa06b9b134d7f) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump the bundled Antigravity bridge to 1.17.2 and fast-mode to 0.2.1. The bridge exposes Pi builtin MCP and tool-search tools to agy and tightens compaction with parked turns. Pin Graphify PyPI `0.9.124` outside the npm aggregate.

- Updated dependencies [[`e938fac`](https://github.com/HerbertGao/pi-extensions/commit/e938fac861c5a12c50b602c5909aa06b9b134d7f)]:
  - @herbertgao/pi-impeccable@0.6.4

## 2026.11.27

### Patch Changes

- [#437](https://github.com/HerbertGao/pi-extensions/pull/437) [`ef45555`](https://github.com/HerbertGao/pi-extensions/commit/ef45555cdd35b0550ab66d57a1a7a2edf0757bfb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump the bundled Antigravity bridge to 1.17.1 and fast-mode to 0.2.0. The bridge drops the display-only replay wrapper from model tool catalogs; fast-mode publishes Effect 4.1.5 in its bundle.

- Updated dependencies [[`ef45555`](https://github.com/HerbertGao/pi-extensions/commit/ef45555cdd35b0550ab66d57a1a7a2edf0757bfb)]:
  - @herbertgao/pi-cc-extensions@1.0.23

## 2026.11.26

### Patch Changes

- [#432](https://github.com/HerbertGao/pi-extensions/pull/432) [`46f929e`](https://github.com/HerbertGao/pi-extensions/commit/46f929eda9e18b11f0b764957dd9614eeb349324) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin `pi-lens@4.5.3` and promote `@ast-grep/cli@0.51.3`. Retain caps are config keys and `0` removes a cap. `opaqueScan.nonWriterTools` can skip read-guard tree comparison for listed non-writing tools. Retained injections default on for `anthropic-messages`. Language servers refuse project roots above the home directory, and runner children left by a killed host can be reaped on the next session.

- [#435](https://github.com/HerbertGao/pi-extensions/pull/435) [`c804a68`](https://github.com/HerbertGao/pi-extensions/commit/c804a68c76dfd3950d5388ae6a58ae0ba286742d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled Antigravity bridge to 1.16.1, BTW to 0.65.0, caffeinate to 0.49.20, TypeSafe to 0.17.0, and Command Code provider to 0.8.8. Promote `@narumitw/pi-tui-kit` to `^0.75.0` for BTW and caffeinate. Pin Graphify PyPI `0.9.123` outside the npm aggregate.

- Updated dependencies [[`c804a68`](https://github.com/HerbertGao/pi-extensions/commit/c804a68c76dfd3950d5388ae6a58ae0ba286742d)]:
  - @herbertgao/pi-impeccable@0.6.3

## 2026.11.25

### Patch Changes

- [#429](https://github.com/HerbertGao/pi-extensions/pull/429) [`52a4f9e`](https://github.com/HerbertGao/pi-extensions/commit/52a4f9eb747bb7c8c0cbd07c67e6e629ad6f987c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled Antigravity bridge to 1.16.0, Ask to 2.16.0, TypeSafe to 0.16.0, and pin Graphify PyPI 0.9.121.

- Updated dependencies [[`52a4f9e`](https://github.com/HerbertGao/pi-extensions/commit/52a4f9eb747bb7c8c0cbd07c67e6e629ad6f987c), [`52a4f9e`](https://github.com/HerbertGao/pi-extensions/commit/52a4f9eb747bb7c8c0cbd07c67e6e629ad6f987c)]:
  - @herbertgao/pi-cc-extensions@1.0.22
  - @herbertgao/pi-impeccable@0.6.2

## 2026.11.24

### Patch Changes

- [#424](https://github.com/HerbertGao/pi-extensions/pull/424) [`8fd29b1`](https://github.com/HerbertGao/pi-extensions/commit/8fd29b177afdf2a8ead04821142881cf08731f1a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Give registered personas the tools their job needs. `agency_register` and `subagents:rpc:register-agents` now accept `tools: "all" | "builtin" | "none"` plus an optional `extensions` allowlist, defaulting to `"all"` — a seated persona inherits the session's extensions and skills the way `general-purpose` does, so a research expert keeps `web_search`, `fetch_content`, and MCP instead of silently degrading to `bash` and `curl`. `tools: "none"` still gives advisory seats a structurally empty tool surface, and `extensions: ["pi-web-access"]` narrows the inherited set.

- [#427](https://github.com/HerbertGao/pi-extensions/pull/427) [`2769193`](https://github.com/HerbertGao/pi-extensions/commit/2769193c0a4d1e156b0543850c10d8f77d94e310) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled Antigravity bridge to 1.15.2 and pin Graphify PyPI 0.9.120. The Graphify CLI stays outside the npm aggregate.

- Updated dependencies [[`8fd29b1`](https://github.com/HerbertGao/pi-extensions/commit/8fd29b177afdf2a8ead04821142881cf08731f1a)]:
  - @herbertgao/pi-agency@0.1.5
  - @herbertgao/pi-subagents@0.26.3

## 2026.11.23

### Patch Changes

- [#422](https://github.com/HerbertGao/pi-extensions/pull/422) [`8e29396`](https://github.com/HerbertGao/pi-extensions/commit/8e2939615a356090c2b25d29e2b7621090def5ff) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay pi-cc-extensions onto upstream 1.0.22. Hidden tools no longer inflate `/context` figures, and the status bar drops cost-currency settings. Regular mode still does not enable terminal mouse reporting.

  Vendor Impeccable 4.11.0 with engine 0.1.30, keeping local live-browser staging fixes.

  Bump bundled Antigravity bridge to 1.15.0, Qoder provider to 0.6.15, and pin Graphify PyPI 0.9.119. The Graphify CLI stays outside the npm aggregate.

- Updated dependencies [[`8e29396`](https://github.com/HerbertGao/pi-extensions/commit/8e2939615a356090c2b25d29e2b7621090def5ff)]:
  - @herbertgao/pi-cc-extensions@1.0.22
  - @herbertgao/pi-impeccable@0.6.1

## 2026.11.22

### Patch Changes

- [#419](https://github.com/HerbertGao/pi-extensions/pull/419) [`07a8446`](https://github.com/HerbertGao/pi-extensions/commit/07a844664a9ff81b1a09dd02b25e787445cf4b06) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bump bundled `@estebanforge/pi-antigravity-bridge` to 1.13.3, `pi-provider-qoder` to 0.6.14, and replay `@herbertgao/pi-subagents` onto upstream 0.26.3 so print mode waits for background agents and workflows. Pin Graphify PyPI `0.9.118`.

- Updated dependencies [[`07a8446`](https://github.com/HerbertGao/pi-extensions/commit/07a844664a9ff81b1a09dd02b25e787445cf4b06)]:
  - @herbertgao/pi-subagents@0.27.0

## 2026.11.21

### Patch Changes

- [#416](https://github.com/HerbertGao/pi-extensions/pull/416) [`e76e871`](https://github.com/HerbertGao/pi-extensions/commit/e76e871a7789047843b72892409a597a7a9c18d1) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin `@estebanforge/pi-antigravity-bridge@1.13.2`, `@narumitw/pi-btw@0.63.9`, `@narumitw/pi-caffeinate@0.49.16`, and `pi-lens@4.5.2`. Promote `@narumitw/pi-tui-kit@^0.71.0` and `@ast-grep/cli@0.51.2` for BTW, caffeinate, and pi-lens.

## 2026.11.20

### Patch Changes

- [#413](https://github.com/HerbertGao/pi-extensions/pull/413) [`e703338`](https://github.com/HerbertGao/pi-extensions/commit/e703338631d4174a4fdf9485284b1e50a8e62df8) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin Graphify PyPI `0.9.115` and bundle `pi-typesafe@0.15.1` so TypeSafe accepts Pi 1.x peers and per-backend auth matches the published companion releases.

## 2026.11.19

### Minor Changes

- [#411](https://github.com/HerbertGao/pi-extensions/pull/411) [`dc96d1e`](https://github.com/HerbertGao/pi-extensions/commit/dc96d1e57a277efa8b33a85f9ed558fe36ff810a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replace bundled `pi-antigravity` with `@estebanforge/pi-antigravity-bridge@1.13.1`, which uses the official `agy` CLI (`agy acp` by default) instead of direct Cloud Code Assist OAuth. Antigravity models stay under `antigravity/*`; configure the bridge with `/agy`. Install and authenticate `agy` on the host before using the provider.

### Patch Changes

- Updated dependencies [[`364e65f`](https://github.com/HerbertGao/pi-extensions/commit/364e65f8a9e4bf7a9d79c58c0a54ebedd390dba4), [`9c3ce2b`](https://github.com/HerbertGao/pi-extensions/commit/9c3ce2b433eaa06d08d70ef60271f700a7abecd9), [`9019008`](https://github.com/HerbertGao/pi-extensions/commit/901900815d94885beae9d4290e69dd24451ca7ea)]:
  - @herbertgao/pi-cc-extensions@1.0.21
  - @herbertgao/pi-subagents@0.27.0

## 2026.11.18

### Patch Changes

- [#402](https://github.com/HerbertGao/pi-extensions/pull/402) [`f0109df`](https://github.com/HerbertGao/pi-extensions/commit/f0109dfd7bb213fe26260a0c882e45d2bf83935d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Color the ccstyle Agent tool rows with each type's configured badge. pi-subagents exposes the label and color of every spawnable type over a new `subagents:rpc:list-agents` bus channel and announces registry changes with a `subagents:agents-changed` event; pi-cc-extensions pulls the table on `subagents:ready` and renders Agent rows as padded background badges (same palette, hex, 256-color quantization, and contrast rules as pi-subagents' own badges). Without pi-subagents on the bus the rows stay plain text.

- [#401](https://github.com/HerbertGao/pi-extensions/pull/401) [`09bed8a`](https://github.com/HerbertGao/pi-extensions/commit/09bed8a789c603958995746d073982b92a1d92fe) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin graphifyy 0.9.113. The CLI stays outside the npm aggregate. Warm AST caches rebuild. Python is now >=3.11.5,<3.15. The Pi skill path is unchanged.

- Updated dependencies [[`f0109df`](https://github.com/HerbertGao/pi-extensions/commit/f0109dfd7bb213fe26260a0c882e45d2bf83935d), [`f7e030f`](https://github.com/HerbertGao/pi-extensions/commit/f7e030f578bb73f401d74fa4bac2b67947bc997a)]:
  - @herbertgao/pi-cc-extensions@1.0.21
  - @herbertgao/pi-subagents@0.26.1
  - @herbertgao/pi-inline-skill-commands@0.2.0

## 2026.11.17

### Patch Changes

- [#398](https://github.com/HerbertGao/pi-extensions/pull/398) [`1eccc1a`](https://github.com/HerbertGao/pi-extensions/commit/1eccc1ab99247b9b1f1772ea027f3b8c48cf23ba) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Raise the promoted dependency floors to what the bundled packages require: `nanoid@^5.1.16`, `turndown@^7.2.4`, and `undici@^8.12.3`. The installed versions already meet these floors, so this changes no resolved package today; it removes ranges that could resolve below a bundled package's own requirement, including the patched `undici` floor `pi-antigravity` needs.

- [#397](https://github.com/HerbertGao/pi-extensions/pull/397) [`42647d1`](https://github.com/HerbertGao/pi-extensions/commit/42647d16b171f766da6135fc937bd087e005a161) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Label an `Agent` run by identity: a registered type (Code Reviewer) keeps its type name while a named generic run shows its own `name`, in both the ccstyle transcript row and the pi-subagents badges. The `name` parameter accepts any characters — labels show it as given, `@handles` are slugged. `agency_register` seats catalog personas as session-scoped agent types over the new `subagents:rpc:register-agents` bus channels: the persona body becomes the system prompt, the card name and color become the label and badge, and the types vanish at the next session start without ever shadowing file-loaded agents.

- Updated dependencies [[`42647d1`](https://github.com/HerbertGao/pi-extensions/commit/42647d16b171f766da6135fc937bd087e005a161)]:
  - @herbertgao/pi-agency@0.1.4
  - @herbertgao/pi-cc-extensions@1.0.21
  - @herbertgao/pi-subagents@0.26.1

## 2026.11.16

### Patch Changes

- [#395](https://github.com/HerbertGao/pi-extensions/pull/395) [`43a108a`](https://github.com/HerbertGao/pi-extensions/commit/43a108ac173ed4d6fc137433a958ef43c1a64812) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-provider-qoder 0.6.13. A plan-disabled catalog model stays listed so a configured model still resolves, and auto stays hidden unless the server enables it. After login the provider refreshes that catalog, waiting at most 15 seconds, instead of keeping the static fallback until restart.

- [#395](https://github.com/HerbertGao/pi-extensions/pull/395) [`43a108a`](https://github.com/HerbertGao/pi-extensions/commit/43a108ac173ed4d6fc137433a958ef43c1a64812) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Resolve @narumitw/pi-tui-kit 0.70.1 under the existing ^0.70.0 range. A questionnaire summary names the selected option.

- Updated dependencies [[`43a108a`](https://github.com/HerbertGao/pi-extensions/commit/43a108ac173ed4d6fc137433a958ef43c1a64812)]:
  - @herbertgao/pi-impeccable@0.6.0

## 2026.11.15

### Patch Changes

- [#392](https://github.com/HerbertGao/pi-extensions/pull/392) [`e233ef6`](https://github.com/HerbertGao/pi-extensions/commit/e233ef6cee8184ff322521eae67bfa2b57bf483d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-commandcode-provider 0.8.6. The capability snapshot is command-code@1.89.2, with reviewed prices for Qwen4 Max, Hy4 Flash, and Flint. GLM-5.3 thinking that arrives only as plaintext encrypted_content is shown; other models keep that field hidden.

- [#392](https://github.com/HerbertGao/pi-extensions/pull/392) [`e233ef6`](https://github.com/HerbertGao/pi-extensions/commit/e233ef6cee8184ff322521eae67bfa2b57bf483d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin graphifyy 0.9.112. The CLI stays outside the npm aggregate. Warm AST caches rebuild. Python stays on >=3.11,<3.15. The Pi skill path is unchanged.

- Updated dependencies [[`e233ef6`](https://github.com/HerbertGao/pi-extensions/commit/e233ef6cee8184ff322521eae67bfa2b57bf483d), [`e233ef6`](https://github.com/HerbertGao/pi-extensions/commit/e233ef6cee8184ff322521eae67bfa2b57bf483d)]:
  - @herbertgao/pi-cc-extensions@1.0.20
  - @herbertgao/pi-subagents@0.26.0

## 2026.11.14

### Patch Changes

- [#390](https://github.com/HerbertGao/pi-extensions/pull/390) [`41ed7b5`](https://github.com/HerbertGao/pi-extensions/commit/41ed7b581cf97b537939972049182036fbd9ee3b) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin fast-mode 0.1.16 and pi-lens 4.5.1. Fast-mode bundles Effect 4.1.4. pi-lens can show diagnostic counts in the footer when asked, and Esc cancels a hung language-server request.

- Updated dependencies [[`77a7633`](https://github.com/HerbertGao/pi-extensions/commit/77a7633b71ce4ffe288fde8c7a4e00786e27c81d), [`41ed7b5`](https://github.com/HerbertGao/pi-extensions/commit/41ed7b581cf97b537939972049182036fbd9ee3b), [`41ed7b5`](https://github.com/HerbertGao/pi-extensions/commit/41ed7b581cf97b537939972049182036fbd9ee3b)]:
  - @herbertgao/pi-inline-skill-commands@0.1.1
  - @herbertgao/pi-subagents@0.25.0

## 2026.11.13

### Patch Changes

- [#385](https://github.com/HerbertGao/pi-extensions/pull/385) [`80c5080`](https://github.com/HerbertGao/pi-extensions/commit/80c5080bedf6f5fdc1a1b408c70e22bdae7157d4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `@herbertgao/pi-inline-skill-commands`, which completes and expands Pi's native `/skill:name` commands inside a larger prompt without adding duplicate `/<name>` aliases.

## 2026.11.12

### Patch Changes

- [#380](https://github.com/HerbertGao/pi-extensions/pull/380) [`148a621`](https://github.com/HerbertGao/pi-extensions/commit/148a621b39675e5c7aaec52e4a171a6a91ed49b2) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-antigravity 0.14.0. The package registers read_url_content and rejects a private or credentialed URL before a request. ANTIGRAVITY_NO_FETCH_TOOL=1 skips that tool. The User-Agent is antigravity/cli/1.5.5.

- [#383](https://github.com/HerbertGao/pi-extensions/pull/383) [`34e9a94`](https://github.com/HerbertGao/pi-extensions/commit/34e9a9445806afbd5be85034fe32ceea1919f9eb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-commandcode-provider 0.8.4. Refresh checks the stored key before returning it, and a revoked key fails with 401 invalid_token. The capability snapshot is command-code@1.89.1, so Fable, Carbon, Muse, and Inkling 2 Small Free accept images and a reasoning effort.

- [#380](https://github.com/HerbertGao/pi-extensions/pull/380) [`148a621`](https://github.com/HerbertGao/pi-extensions/commit/148a621b39675e5c7aaec52e4a171a6a91ed49b2) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin graphifyy 0.9.109. The CLI stays outside the npm aggregate. Warm AST caches rebuild. Python stays on >=3.10,<3.15.

- [#383](https://github.com/HerbertGao/pi-extensions/pull/383) [`34e9a94`](https://github.com/HerbertGao/pi-extensions/commit/34e9a9445806afbd5be85034fe32ceea1919f9eb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin graphifyy 0.9.111. The CLI stays outside the npm aggregate. Warm AST caches rebuild. Python is now >=3.11,<3.15. uv still supplies that interpreter.

- [#380](https://github.com/HerbertGao/pi-extensions/pull/380) [`148a621`](https://github.com/HerbertGao/pi-extensions/commit/148a621b39675e5c7aaec52e4a171a6a91ed49b2) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-lens 4.5.0. An async array callback with a block body is not flagged for a missing return. A sync block callback that does not return still is. A check that did not finish is not reported as clean.

- [#383](https://github.com/HerbertGao/pi-extensions/pull/383) [`34e9a94`](https://github.com/HerbertGao/pi-extensions/commit/34e9a9445806afbd5be85034fe32ceea1919f9eb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-web-access 0.48.0. SpecStream, Autom, and cloro stay explicit-only. DuckDuckGo searches are spaced at 10 seconds and at most 10 in 10 minutes, and a search timeout can fall through to the next provider.

- Updated dependencies [[`34e9a94`](https://github.com/HerbertGao/pi-extensions/commit/34e9a9445806afbd5be85034fe32ceea1919f9eb), [`34e9a94`](https://github.com/HerbertGao/pi-extensions/commit/34e9a9445806afbd5be85034fe32ceea1919f9eb), [`148a621`](https://github.com/HerbertGao/pi-extensions/commit/148a621b39675e5c7aaec52e4a171a6a91ed49b2), [`34e9a94`](https://github.com/HerbertGao/pi-extensions/commit/34e9a9445806afbd5be85034fe32ceea1919f9eb)]:
  - @herbertgao/pi-cc-extensions@1.0.18
  - @herbertgao/pi-impeccable@0.5.0

## 2026.11.11

### Patch Changes

- [#377](https://github.com/HerbertGao/pi-extensions/pull/377) [`b02be94`](https://github.com/HerbertGao/pi-extensions/commit/b02be9410f637abc110fd2ee02def0f9d75fd419) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-commandcode-provider 0.8.3. GLM-5.3 Responses requests tag untyped messages and drop an inert reasoning effort of none. Mistral Large 4 drops that same effort. Inkling 2 Small Free is priced at zero and stays text-only.

- Updated dependencies [[`b02be94`](https://github.com/HerbertGao/pi-extensions/commit/b02be9410f637abc110fd2ee02def0f9d75fd419), [`b02be94`](https://github.com/HerbertGao/pi-extensions/commit/b02be9410f637abc110fd2ee02def0f9d75fd419), [`b02be94`](https://github.com/HerbertGao/pi-extensions/commit/b02be9410f637abc110fd2ee02def0f9d75fd419)]:
  - @herbertgao/pi-impeccable@0.4.0
  - @herbertgao/pi-cc-extensions@1.0.17
  - @herbertgao/pi-subagents@0.24.0

## 2026.11.10

### Patch Changes

- [#374](https://github.com/HerbertGao/pi-extensions/pull/374) [`4d323bd`](https://github.com/HerbertGao/pi-extensions/commit/4d323bdfd68139885b475e721ad150d9ee4958ea) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin graphifyy 0.9.108. The CLI stays outside the npm aggregate. Warm AST caches rebuild, a query filter that matches nothing says so, and Python stays on >=3.10,<3.15.

- Updated dependencies [[`4d323bd`](https://github.com/HerbertGao/pi-extensions/commit/4d323bdfd68139885b475e721ad150d9ee4958ea), [`4d323bd`](https://github.com/HerbertGao/pi-extensions/commit/4d323bdfd68139885b475e721ad150d9ee4958ea)]:
  - @herbertgao/pi-cc-extensions@1.1.0
  - @herbertgao/pi-subagents@0.24.0

## 2026.11.9

### Patch Changes

- [#371](https://github.com/HerbertGao/pi-extensions/pull/371) [`fe2e904`](https://github.com/HerbertGao/pi-extensions/commit/fe2e904917e526239b70f3593266a08831030cc1) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-btw 0.63.8, pi-caffeinate 0.49.15, and pi-commandcode-provider 0.8.2. BTW and caffeinate keep their published extension source and resolve pi-tui-kit 0.70.0. Command Code prices the November catalog additions and drops the retired Crouton and Beam free prices.

## 2026.11.8

### Patch Changes

- [#368](https://github.com/HerbertGao/pi-extensions/pull/368) [`6a7741f`](https://github.com/HerbertGao/pi-extensions/commit/6a7741f944d09ac27bae47165a4c534086b6679e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-btw 0.63.7 and pi-lens 4.4.12. The main-thread tree picker walks a deep session without overflowing the call stack and joins copy text only when copying. pi-lens names a function an edit made more complex than the default branch, and AST replace no longer requests strict sampling.

- [#368](https://github.com/HerbertGao/pi-extensions/pull/368) [`6a7741f`](https://github.com/HerbertGao/pi-extensions/commit/6a7741f944d09ac27bae47165a4c534086b6679e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin graphifyy 0.9.106. The CLI stays outside the npm aggregate and requires Python >=3.10,<3.15 so installers keep a tree-sitter wheel.

- Updated dependencies [[`6a7741f`](https://github.com/HerbertGao/pi-extensions/commit/6a7741f944d09ac27bae47165a4c534086b6679e)]:
  - @herbertgao/pi-subagents@0.23.1

## 2026.11.7

### Patch Changes

- [#365](https://github.com/HerbertGao/pi-extensions/pull/365) [`e29681d`](https://github.com/HerbertGao/pi-extensions/commit/e29681dc3de160f3710545f573a5c28bb1988ca3) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin fast-mode 0.1.15, pi-commandcode-provider 0.8.1, pi-lens 4.4.11, and graphifyy 0.9.105. Fast-mode bundles Effect 4.1.2 and is built against Pi 1.5.0. Command Code refreshes the 1.88.5 catalog, including reviewed pricing for DeepSeek V4.1 Flash Ultrafast. pi-lens promotes @ast-grep/cli to 0.51.1 and treats a blank PI_LENS numeric variable as unset. Graphify stays outside the npm aggregate.

- Updated dependencies [[`e29681d`](https://github.com/HerbertGao/pi-extensions/commit/e29681dc3de160f3710545f573a5c28bb1988ca3)]:
  - @herbertgao/pi-impeccable@0.3.0

## 2026.11.6

### Patch Changes

- Updated dependencies [[`47bf3d5`](https://github.com/HerbertGao/pi-extensions/commit/47bf3d5c5d482a4fcb1e60a994455a4fc6bbe5e4), [`47bf3d5`](https://github.com/HerbertGao/pi-extensions/commit/47bf3d5c5d482a4fcb1e60a994455a4fc6bbe5e4), [`47bf3d5`](https://github.com/HerbertGao/pi-extensions/commit/47bf3d5c5d482a4fcb1e60a994455a4fc6bbe5e4), [`47bf3d5`](https://github.com/HerbertGao/pi-extensions/commit/47bf3d5c5d482a4fcb1e60a994455a4fc6bbe5e4)]:
  - @herbertgao/pi-impeccable@0.2.0
  - @herbertgao/pi-cc-extensions@1.1.0

## 2026.11.5

### Patch Changes

- [#359](https://github.com/HerbertGao/pi-extensions/pull/359) [`e4a2bb0`](https://github.com/HerbertGao/pi-extensions/commit/e4a2bb00fb6beb76933e75a6bfcd801e17e281ce) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-btw 0.63.5, pi-antigravity 0.12.0, and pi-lens 4.4.10. BTW loads its fullscreen UI on first use and requires pi-tui-kit ^0.69.1. Antigravity keeps a refreshed catalog from restoring a removed model and rejects image symlink destinations. pi-lens lists Groovy classes and methods, and read widening can be turned off without disabling the read-before-edit guard.

## 2026.11.4

### Patch Changes

- [#356](https://github.com/HerbertGao/pi-extensions/pull/356) [`b167a96`](https://github.com/HerbertGao/pi-extensions/commit/b167a9639df433cd722fb12b7fb6368404178a0a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-lens 4.4.9, pi-provider-qoder 0.6.12, and pi-commandcode-provider 0.8.0. Groovy files classify as Groovy. A cut-off Qoder tool-call argument stream is a retryable server error. Command Code stays on the Provider API and does not fall back to the generate transport.

- Updated dependencies [[`b167a96`](https://github.com/HerbertGao/pi-extensions/commit/b167a9639df433cd722fb12b7fb6368404178a0a)]:
  - @herbertgao/pi-cc-extensions@1.1.0

## 2026.11.3

### Patch Changes

- [#353](https://github.com/HerbertGao/pi-extensions/pull/353) [`d7118e9`](https://github.com/HerbertGao/pi-extensions/commit/d7118e94347a57977fdaaedd81ea8bd6a02f5976) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-btw 0.63.4, pi-caffeinate 0.49.14, pi-commandcode-provider 0.7.12, and pi-web-access 0.47.0. Searchable BTW choices keep page scrolling. Sofya and Outcrawl stay explicit-only, a locked proxy cannot be skipped, and Command Code taste learning stays opt-in.

- Updated dependencies [[`d7118e9`](https://github.com/HerbertGao/pi-extensions/commit/d7118e94347a57977fdaaedd81ea8bd6a02f5976), [`d7118e9`](https://github.com/HerbertGao/pi-extensions/commit/d7118e94347a57977fdaaedd81ea8bd6a02f5976)]:
  - @herbertgao/pi-cc-extensions@1.0.13
  - @herbertgao/pi-subagents@0.23.0

## 2026.11.2

### Patch Changes

- [#350](https://github.com/HerbertGao/pi-extensions/pull/350) [`7cda824`](https://github.com/HerbertGao/pi-extensions/commit/7cda82499d91253636153397d00d63ad7d40ace6) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-provider-qoder 0.6.10 and pi-typesafe 0.14.0. Qoder logs one line when a newer npm release exists, and that lookup can be skipped. TypeSafe treats only a recent HTTP 401 as a rejected key, and adds Nace.AI as a judgment backend.

- Updated dependencies [[`7cda824`](https://github.com/HerbertGao/pi-extensions/commit/7cda82499d91253636153397d00d63ad7d40ace6)]:
  - @herbertgao/pi-subagents@0.23.0

## 2026.11.1

### Patch Changes

- [#346](https://github.com/HerbertGao/pi-extensions/pull/346) [`641894f`](https://github.com/HerbertGao/pi-extensions/commit/641894ff5dc34a38ab41905f27a3077cc865ab91) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Document Pi 1.5.0 as the tested host and publish each package changelog so Pi can show Extension Updates after an update. Agency tools and clef keep the same TypeBox schemas, built from typebox because Pi 1.5 no longer re-exports Type. Peer ranges stay open. The BTW fullscreen handoff resolves `@narumitw/pi-tui-kit@0.68.1` inside the existing `^0.68.0` range.

- [#348](https://github.com/HerbertGao/pi-extensions/pull/348) [`140f4fb`](https://github.com/HerbertGao/pi-extensions/commit/140f4fbc8600deaaf6f5ac253088e043b5194dc4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-provider-qoder 0.6.9. A queued busy wait that does not fit in a safe millisecond count uses the retry-after interval instead.

- Updated dependencies [[`641894f`](https://github.com/HerbertGao/pi-extensions/commit/641894ff5dc34a38ab41905f27a3077cc865ab91), [`140f4fb`](https://github.com/HerbertGao/pi-extensions/commit/140f4fbc8600deaaf6f5ac253088e043b5194dc4)]:
  - @herbertgao/pi-agency@0.1.3
  - @herbertgao/pi-bark@0.2.2
  - @herbertgao/pi-cc-extensions@1.1.0
  - @herbertgao/pi-impeccable@0.1.1
  - @herbertgao/sol-pi@0.4.3

## 2026.11.0

### Minor Changes

- [#341](https://github.com/HerbertGao/pi-extensions/pull/341) [`8a30787`](https://github.com/HerbertGao/pi-extensions/commit/8a307878c0a91c3481d418cdd94dd9b9258ed1bd) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `pi-commandcode-provider@0.7.11` so `/login` can select the Command Code subscription, or `COMMAND_CODE_API_KEY` can sign that provider in.

- [#344](https://github.com/HerbertGao/pi-extensions/pull/344) [`1feb356`](https://github.com/HerbertGao/pi-extensions/commit/1feb356ae779427d033499d4e922579ec8247619) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-lens 4.4.8 and pi-provider-qoder 0.6.8. An identity filter-then-map stays a warning, and a reduce that copies its accumulator with Object.assign is flagged. Qoder chat prefers the account's remote-agent node and retries another node after a daily chat limit.

- [#339](https://github.com/HerbertGao/pi-extensions/pull/339) [`bcec5c7`](https://github.com/HerbertGao/pi-extensions/commit/bcec5c79504e138d52b81df1571554df50c49eb3) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `@tintinweb/pi-tasks@0.9.1` so Pi can track tasks with `/tasks` and run `TaskExecute` through the already bundled subagents extension.

### Patch Changes

- [#342](https://github.com/HerbertGao/pi-extensions/pull/342) [`3572b4d`](https://github.com/HerbertGao/pi-extensions/commit/3572b4d1497bbf9fca69cd7a167b32d2b06762dd) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Remove `@tifan/pi-preferred-thinking`. Per-model thinking levels come from Pi.

- Updated dependencies [[`1feb356`](https://github.com/HerbertGao/pi-extensions/commit/1feb356ae779427d033499d4e922579ec8247619)]:
  - @herbertgao/pi-subagents@0.22.0

## 2026.10.19

### Patch Changes

- [#336](https://github.com/HerbertGao/pi-extensions/pull/336) [`8280f19`](https://github.com/HerbertGao/pi-extensions/commit/8280f1933c37d7e57f24100ef99478df01872338) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Remove `@tifan/pi-inline-skills` so skill autocomplete is provided only by Pi's native `/skill:<name>` commands.

## 2026.10.18

### Patch Changes

- [#334](https://github.com/HerbertGao/pi-extensions/pull/334) [`937cd63`](https://github.com/HerbertGao/pi-extensions/commit/937cd63918ce2ff5d64310461a6f02b3adc58a5a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin ponytail 5.3.3, pi-btw 0.63.3, pi-lens 4.4.7, and pi-web-access 0.46.0. BTW keeps a single open workspace and releases the main input after a split mounts; Cloudflare, SearchApi, and Tabstack stay explicit-only.

## 2026.10.17

### Patch Changes

- [#331](https://github.com/HerbertGao/pi-extensions/pull/331) [`12c8680`](https://github.com/HerbertGao/pi-extensions/commit/12c86808bf7084d4fab6f90d6bac17a2531585ce) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Vendor the official Impeccable 4.8.0 Pi skill as `@herbertgao/pi-impeccable` and include it in the aggregate package.

- [#329](https://github.com/HerbertGao/pi-extensions/pull/329) [`133e2b6`](https://github.com/HerbertGao/pi-extensions/commit/133e2b68997db0a66c57307883478f9fbc8e322b) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pinned pi-btw to 0.63.2. Settings rows keep a clipped label or value in full under the list, and a searchable choice list shows how many results match.

- Updated dependencies [[`12c8680`](https://github.com/HerbertGao/pi-extensions/commit/12c86808bf7084d4fab6f90d6bac17a2531585ce)]:
  - @herbertgao/pi-impeccable@0.1.0

## 2026.10.16

### Patch Changes

- [#326](https://github.com/HerbertGao/pi-extensions/pull/326) [`eb63524`](https://github.com/HerbertGao/pi-extensions/commit/eb63524cdff6e93b681cfa317c3b52dbf5b5566a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Resolve dbus-native to 0.16.3. Closing a D-Bus connection whose socket is already gone stops a pending reconnect, and a failed Hello tears the transport down instead of throwing from the reply callback.

- [#326](https://github.com/HerbertGao/pi-extensions/pull/326) [`eb63524`](https://github.com/HerbertGao/pi-extensions/commit/eb63524cdff6e93b681cfa317c3b52dbf5b5566a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Pin pi-lens 4.4.6, pi-provider-qoder 0.6.6, and pi-typesafe 0.13.1. pi-lens refuses a workspace edit through a dangling symlink and drops the stale nursery rule from its fallback Biome config. Qoder reports a queued model-busy limit with its wait. TypeSafe replays a judge response body under Bun so the result stays readable.

- Updated dependencies [[`eb63524`](https://github.com/HerbertGao/pi-extensions/commit/eb63524cdff6e93b681cfa317c3b52dbf5b5566a)]:
  - @herbertgao/pi-cc-extensions@1.0.11

## 2026.10.15

### Patch Changes

- [#322](https://github.com/HerbertGao/pi-extensions/pull/322) [`1f43deb`](https://github.com/HerbertGao/pi-extensions/commit/1f43deb475b8271562daff95b0c37408ba98b5ed) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pinned companions to pi-btw 0.63.1, pi-caffeinate 0.49.13, and pi-web-access 0.45.0. pi-btw opens its side workspace through the pi-tui-kit fullscreen handoff and does not start that UI after the flow is already disposed. pi-caffeinate requires dbus-native ^0.16.2 so a Bun D-Bus reader thread can be unreferenced. Web Access keeps field extraction, 9router, and plain HTTP gateways off unless configured. An unknown search provider name now fails instead of falling back to automatic selection, and DuckDuckGo searches stay spaced apart after a bot check.

## 2026.10.14

### Patch Changes

- [#319](https://github.com/HerbertGao/pi-extensions/pull/319) [`3b863fa`](https://github.com/HerbertGao/pi-extensions/commit/3b863fadb83bdb9e858ee0d1f49dc7f20e09f8c5) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pinned companions to ask-user-question 2.15.0 (with rpiv-config ^2.15.0), pi-btw 0.63.0, pi-lens 4.4.5, pi-next-cue 1.0.8, and pi-typesafe 0.13.0. Ask can open notes with a configurable key, including a single non-Latin character. pi-btw imports new main-thread context only after an explicit shortcut and confirmation. pi-lens flags concatenated SQL passed to execute as advisory and promotes ast-grep to 0.51.0. pi-typesafe follows PI_TYPESAFE_BACKEND and PI_TYPESAFE_MODEL, stores a separate key per backend, and uses @typesafe-ai/sdk 0.7.0. The default backend remains the TypeSafe API. pi-next-cue 1.0.8 requires Pi >=1.2.0 and does not change its prompt prediction behavior.

- Updated dependencies [[`3b863fa`](https://github.com/HerbertGao/pi-extensions/commit/3b863fadb83bdb9e858ee0d1f49dc7f20e09f8c5)]:
  - @herbertgao/pi-cc-extensions@1.1.0

## 2026.10.13

### Patch Changes

- [#315](https://github.com/HerbertGao/pi-extensions/pull/315) [`bead12b`](https://github.com/HerbertGao/pi-extensions/commit/bead12b80a3436883390b89a91169622546c4808) Thanks [@github-actions](https://github.com/apps/github-actions)! - Replay upstream pi-cc-extensions 1.0.9 onto the full tree: fix `/ccstyle` editor-prefix toggle freezing input, memoize footer session statistics on long sessions, keep image payload lines from stalling compact rendering, and stop writing back stale editor factories after Pi resets. Bump the bundled Qoder provider to 0.6.5.

- Updated dependencies [[`bead12b`](https://github.com/HerbertGao/pi-extensions/commit/bead12b80a3436883390b89a91169622546c4808)]:
  - @herbertgao/pi-cc-extensions@1.0.9

## 2026.10.12

### Patch Changes

- [#306](https://github.com/HerbertGao/pi-extensions/pull/306) [`935acc3`](https://github.com/HerbertGao/pi-extensions/commit/935acc38af54c76b6924bb48a0b09d2c59e4997f) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Label a run with its own `name` in the agent widget, the expanded agent block, the fleet list, the conversation header, and the Agent tool row, keeping its type's badge color. `agency_dispatch` now reports per-run duration, tool uses, and tokens in both its text and its structured result, and reports none of them for a run handed off to the background.

- [#305](https://github.com/HerbertGao/pi-extensions/pull/305) [`435da1f`](https://github.com/HerbertGao/pi-extensions/commit/435da1fc7ae554ef72fa2ee82474770aab75d42e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pinned companions to BTW 0.62.0, Pi-Lens 4.4.4, Qoder 0.6.2, and Web Access 0.44.0. Pi-Lens promotes `@ast-grep/cli` to 0.50.0 and `@ast-grep/napi` to ^0.50.0. Web Access adds opt-in Linkup, DeepSeek fetch, provider gateways, and `toolActivation: "none"`; default exposure and automatic providers stay unchanged. BTW aligns its side workspace with native Pi input. Qoder keeps a flat context prompt when the transcript has no system message and preserves tool-call identity.

- Updated dependencies [[`935acc3`](https://github.com/HerbertGao/pi-extensions/commit/935acc38af54c76b6924bb48a0b09d2c59e4997f)]:
  - @herbertgao/pi-agency@0.1.2
  - @herbertgao/pi-subagents@0.22.0

## 2026.10.11

### Patch Changes

- [#301](https://github.com/HerbertGao/pi-extensions/pull/301) [`b79b640`](https://github.com/HerbertGao/pi-extensions/commit/b79b640048f3e871db5791cf2e6cb8cbb1a183c7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pinned companions to Ask 2.13.9, Antigravity 0.11.0, Web Access 0.42.0, BTW 0.61.2, and Caffeinate 0.49.12. Ask now accepts same-process extension answers to TUI questionnaires without sender authentication. Antigravity visits citation sources by default and refreshes a curated model catalog with an updated cache format; set `ANTIGRAVITY_NO_SOURCE_ENRICH=1` to disable source enrichment. Web Access keeps direct exposure by default, with DeepSeek, deferred tools, and GCE ADC available through explicit configuration. BTW rejects invalid key modifiers, and Caffeinate hides Windows inhibitor-process consoles.

- Updated dependencies [[`b79b640`](https://github.com/HerbertGao/pi-extensions/commit/b79b640048f3e871db5791cf2e6cb8cbb1a183c7), [`b79b640`](https://github.com/HerbertGao/pi-extensions/commit/b79b640048f3e871db5791cf2e6cb8cbb1a183c7), [`b79b640`](https://github.com/HerbertGao/pi-extensions/commit/b79b640048f3e871db5791cf2e6cb8cbb1a183c7)]:
  - @herbertgao/pi-cc-extensions@1.0.7
  - @herbertgao/sol-pi@0.4.2

## 2026.10.10

### Patch Changes

- [#298](https://github.com/HerbertGao/pi-extensions/pull/298) [`0bec596`](https://github.com/HerbertGao/pi-extensions/commit/0bec5963c7165ddb155872d65e2d9f3625b696f9) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled Ponytail companion to 5.3.2 for revised Pi skill/help guidance, including how to turn it off. The Pi extension entry is unchanged, and the Claude Code band/board hooks are not enabled by the aggregate.

- Updated dependencies [[`0bec596`](https://github.com/HerbertGao/pi-extensions/commit/0bec5963c7165ddb155872d65e2d9f3625b696f9)]:
  - @herbertgao/pi-cc-extensions@1.1.0

## 2026.10.9

### Minor Changes

- [#295](https://github.com/HerbertGao/pi-extensions/pull/295) [`a7462ef`](https://github.com/HerbertGao/pi-extensions/commit/a7462ef4bfe15e16efaea0a7de2ba09fd9458124) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Remove the bundled `pi-multi-account` dependency.

  Its automatic provider failover and local exhaustion cooldown can switch away from working accounts after a temporary quota hit, which is undesirable for this aggregate.

  - Drop `pi-multi-account` from aggregate dependencies, bundled dependencies, and Pi extension entries; remove its pin from `upstreams.json`.
  - Drop the promoted runtime dependencies it alone required: `@bufbuild/protobuf` and `proper-lockfile`.
  - Remove the aggregate assertions that verified its bundled manifest, license, extension entry, and session cleanup handler.
  - Remove its documentation and third-party notices.

## 2026.10.8

### Patch Changes

- [#293](https://github.com/HerbertGao/pi-extensions/pull/293) [`6568b44`](https://github.com/HerbertGao/pi-extensions/commit/6568b449f6bef7ea93a3990bd46179e0f5cc0fdd) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay pi-cc-extensions onto upstream v1.0.6 without the rejected regular-mode mouse wiring, and bump the published companion pins from issue [#291](https://github.com/HerbertGao/pi-extensions/issues/291).

- Updated dependencies [[`6568b44`](https://github.com/HerbertGao/pi-extensions/commit/6568b449f6bef7ea93a3990bd46179e0f5cc0fdd)]:
  - @herbertgao/pi-cc-extensions@1.0.4

## 2026.10.7

### Patch Changes

- [#283](https://github.com/HerbertGao/pi-extensions/pull/283) [`5d1f77e`](https://github.com/HerbertGao/pi-extensions/commit/5d1f77e83e30e3df2964c8add48a746a883306da) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Add an on-demand `clef` tool that asks Cloudflare Clef-flash a typed judgment and shows the questions and answers in the transcript. It does not gate tool calls.

- [#289](https://github.com/HerbertGao/pi-extensions/pull/289) [`947c29a`](https://github.com/HerbertGao/pi-extensions/commit/947c29a155875b3b41a03fbfa0b1da134db0f283) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Stop bundling pi-jev-auto-mode. Install it separately if the fail-closed tool gate is still needed.

- [#287](https://github.com/HerbertGao/pi-extensions/pull/287) [`3a0deb9`](https://github.com/HerbertGao/pi-extensions/commit/3a0deb96297aa6da94fe40724a3945ef16c34497) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Stop bundling resume-from and lower the Node engines floor to `>=22.19.0`, matching Pi. Node 24 was copied from resume-from's engines field; these packages do not use a Node 24-only API. Pi's bundled Node 22 can install the current release instead of silently selecting an older one.

- [#288](https://github.com/HerbertGao/pi-extensions/pull/288) [`ec336b0`](https://github.com/HerbertGao/pi-extensions/commit/ec336b0ec89b9bd46dfc321703de432d22811615) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay pi-cc-extensions onto upstream 1.0.4 and pi-subagents onto upstream 0.22.0, keeping local patches. Advance companion pins through ponytail 5.2.0, ask-user-question 2.13.8, fast-mode 0.1.14, pi-lens 4.4.3, pi-provider-qoder 0.5.1, and pi-web-access 0.40.0.

- Updated dependencies [[`3a0deb9`](https://github.com/HerbertGao/pi-extensions/commit/3a0deb96297aa6da94fe40724a3945ef16c34497), [`ec336b0`](https://github.com/HerbertGao/pi-extensions/commit/ec336b0ec89b9bd46dfc321703de432d22811615)]:
  - @herbertgao/pi-cc-extensions@1.0.3
  - @herbertgao/pi-agency@0.1.1
  - @herbertgao/pi-bark@0.2.1
  - @herbertgao/pi-subagents@0.19.1
  - @herbertgao/sol-pi@0.4.1

## 2026.10.6

### Patch Changes

- [#282](https://github.com/HerbertGao/pi-extensions/pull/282) [`920b3ea`](https://github.com/HerbertGao/pi-extensions/commit/920b3ea5fbff23912782ab10bdd0f997deab79a6) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay `@herbertgao/pi-cc-extensions` onto upstream v1.0.3 (`281d23fa`). Take the absorbed custom-prompt and write-byte fixes, configurable TTFT display, real `/context` accounting, and the compact resume/empty-summary fixes. Keep the scoped package identity, Action Fusion write-diff cooperation, and the session-switch guards. No installed configuration, credentials, or sessions are migrated.

- Updated dependencies [[`920b3ea`](https://github.com/HerbertGao/pi-extensions/commit/920b3ea5fbff23912782ab10bdd0f997deab79a6)]:
  - @herbertgao/pi-cc-extensions@0.12.1

## 2026.10.5

### Patch Changes

- [#277](https://github.com/HerbertGao/pi-extensions/pull/277) [`bee6343`](https://github.com/HerbertGao/pi-extensions/commit/bee63433d16f32fb54b6c045ef95b9362712c9b8) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay `@herbertgao/pi-cc-extensions` onto upstream v1.0.1 (`0188b76`). Bring in footer currency and Git status, token rate and TTFT, sticky user prompts, ask-user-question rendering, summary-only edit previews, and shell durations. Existing `inputClip` settings are still read as `toolLabelClip`; `scrollStepLines` is removed. Keep the scoped package identity, Action Fusion write-diff cooperation, and the guard that ignores provider error usage. A later content block no longer recounts cumulative usage into the live token rate, and sticky-prompt clicks stay inside the bar so the scrollbar column still scrolls. No installed configuration, credentials, or sessions are migrated.

- Updated dependencies [[`bee6343`](https://github.com/HerbertGao/pi-extensions/commit/bee63433d16f32fb54b6c045ef95b9362712c9b8)]:
  - @herbertgao/pi-cc-extensions@0.12.0

## 2026.10.4

### Minor Changes

- [#275](https://github.com/HerbertGao/pi-extensions/pull/275) [`c3a5e81`](https://github.com/HerbertGao/pi-extensions/commit/c3a5e814ef9929086e2348fb654add29f2a86f8e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `pi-provider-qoder@0.5.0` so the aggregate can use a Qoder account through the `qoder` and `qoder-cn` providers.

## 2026.10.3

### Minor Changes

- [#271](https://github.com/HerbertGao/pi-extensions/pull/271) [`37e047b`](https://github.com/HerbertGao/pi-extensions/commit/37e047b2c11fef1042b347c5d6788505a1b2ed68) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Remove `remote-pi` from the aggregate. The package is no longer bundled, registered as a Pi extension, or tracked as an upstream companion; its exclusive dependencies (`qrcode-terminal`, `@noble/ed25519`) and the remote-pi smoke checks are dropped with it. This also retires the documented Remote Pi trust-boundary exceptions (relay plaintext visibility, same-user IPC, pairing material in session data). Existing local installations keep running until the aggregate is upgraded; remove the supervisor service and `~/.pi/remote/` manually to fully uninstall.

### Patch Changes

- [#273](https://github.com/HerbertGao/pi-extensions/pull/273) [`e6ee379`](https://github.com/HerbertGao/pi-extensions/commit/e6ee379393c9f5dde67955d4c28da650835d857f) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Upgrade the reviewed companion pins to Caffeinate 0.49.11, Pi-Lens 4.4.1, and Web Access 0.38.0. Caffeinate only makes the Linux D-Bus import tolerate a default-export namespace, so macOS behavior is untouched. Pi-Lens publishes a public LSP config schema, adds user-level custom rule directories (project before user before built-in), normalizes argv-style server entries, downgrades `throw-new-error` to a warning, and counts Docker, JSON, and Jedi servers in idle eviction. Web Access adds the explicit-only Ceramic provider, defaults OpenAI search to `gpt-6-luna`, allows keyless providers for answers and query rewriting, and scopes results and clone cleanup per extension instance. The promoted `@modelcontextprotocol/sdk` range moves from `^1.29.0` to `^1.32.1`, which also takes the bundle off GHSA-6qxp-vccf-f47h. No installed configuration, credentials, services, or sessions are migrated.

- [#273](https://github.com/HerbertGao/pi-extensions/pull/273) [`e6ee379`](https://github.com/HerbertGao/pi-extensions/commit/e6ee379393c9f5dde67955d4c28da650835d857f) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Rebase `@herbertgao/pi-subagents` onto upstream v0.20.0 (`13106ab`) and adopt upstream's own mention-clone rewrite: the clone takes its history through `SessionManager.inMemory` and receives the live system prompt through a `DefaultResourceLoader` override instead of the previous context-projection path. The local behavior that hands the spawn the main session's context augmented with the clone's `tools` and `executeTool` is retained, so mentioned agents keep Pi 1.x tool-call capabilities while staying attributed to the main session.

  Two local patches remain because their upstream pull requests are still open: preserving a worktree when cleanup fails (`tintinweb/pi-subagents#268`, with the refused `--no-gpg-sign` preservation commit) and retaining unconsumed terminal results past the automatic cleanup timer (`tintinweb/pi-subagents#348`). Upstream now declares `typebox` as a host-provided peer and drops `@sinclair/typebox` from runtime dependencies. No installed configuration, credentials, or sessions are migrated.

- Updated dependencies [[`e6ee379`](https://github.com/HerbertGao/pi-extensions/commit/e6ee379393c9f5dde67955d4c28da650835d857f)]:
  - @herbertgao/pi-subagents@0.19.0

## 2026.10.2

### Patch Changes

- [#267](https://github.com/HerbertGao/pi-extensions/pull/267) [`a973a11`](https://github.com/HerbertGao/pi-extensions/commit/a973a1137c68055fdae5f2e41ee37a444c6de588) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle the new `@herbertgao/pi-agency` extension, which searches the local Agency Agents catalog and dispatches its personas to parallel foreground subagents without loading persona text into the main context.

- [#265](https://github.com/HerbertGao/pi-extensions/pull/265) [`852c350`](https://github.com/HerbertGao/pi-extensions/commit/852c350ae6d29eff97d16d72c93010a43ef899f2) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Upgrade the reviewed companion pins to Ponytail 5.1.0, Caffeinate 0.49.10, Mermaid Open 0.2.2, Recap 0.4.8, Antigravity 0.10.0, and Pi-Lens 4.4.0. Include Antigravity's separate search/image entries and retain host-provided Pi dependencies. Recap's request budget increases to 30 seconds; no installed configuration or credentials are migrated.

- [#265](https://github.com/HerbertGao/pi-extensions/pull/265) [`852c350`](https://github.com/HerbertGao/pi-extensions/commit/852c350ae6d29eff97d16d72c93010a43ef899f2) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively port reviewed upstream renderer fixes for unnamed tool definitions, original renderer receivers, per-run thinking expansion, expanded-tool viewport stability, same-round panel protection, and compact expand-hint hover. Preserve local configuration and footer behavior.

- Updated dependencies [[`852c350`](https://github.com/HerbertGao/pi-extensions/commit/852c350ae6d29eff97d16d72c93010a43ef899f2)]:
  - @herbertgao/pi-cc-extensions@0.11.1

## 2026.10.1

### Minor Changes

- [#260](https://github.com/HerbertGao/pi-extensions/pull/260) [`e2091d2`](https://github.com/HerbertGao/pi-extensions/commit/e2091d2593be45c088b95029d9f0d43557493c9c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Upgrade Ponytail to 4.13.0, Caffeinate to 0.49.9, TypeSafe to 0.9.1, and Web Access to 0.37.0. Fix Ponytail skill-alias expansion and include optional MCP web tools, explicit-only search providers, structured codemode results, Perplexity Search API results, Liquid client support, and safer usage accounting. Keep TypeSafe agent calls opt-in; Node sleep inhibition is unchanged, while Bun can use the new D-Bus reader transport.

## 2026.10.0

### Minor Changes

- [#258](https://github.com/HerbertGao/pi-extensions/pull/258) [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replay the locally customized extensions on the latest upstream code while keeping the scoped packages, host-provided Pi SDK, and local rich-diff and Action Fusion compatibility.

  - Bring in pi-cc-extensions 0.9.10, including codemode call trees, expanded input highlighting, the persistent expanded-card background setting, and MCP status chips.
  - Bring in the latest SoL-Pi mainline, including projection-based compaction economics, cache-debt accounting, compaction-rejection recovery, and temporary evidence archives for non-persistent sessions.
  - Keep all four SoL-Pi features opt-in. Temporary evidence archives remain on disk for consumers and require cleanup by the host or caller.

- [#258](https://github.com/HerbertGao/pi-extensions/pull/258) [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Upgrade bundled pi-multi-account to 1.24.0 to fix OAuth lookup through the running Pi host's public APIs. Accept the optional `/multi-account pin`, `unpin`, and `pins` commands, which save or inspect persistent model routing preferences without changing the current foreground model.

- [#258](https://github.com/HerbertGao/pi-extensions/pull/258) [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled companions to `@juicesharp/rpiv-ask-user-question@2.12.0` with `rpiv-config@^2.12.0`, `@pi-plugins/fast-mode@0.1.13`, `pi-antigravity@0.9.0`, and `pi-web-access@0.35.0`, carrying forward the reviewed upgrades from PR [#255](https://github.com/HerbertGao/pi-extensions/issues/255) alongside the direct upstream resume-from migration.

### Patch Changes

- [#258](https://github.com/HerbertGao/pi-extensions/pull/258) [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replace the retired `@herbertgao/resume-from` fork with upstream `resume-from@0.4.1`, bringing updated Codex transcript support, streaming session discovery, and the upstream Claude start-directory fix. Track the latest Pi release, validated with Pi 1.0.4; older Pi versions are no longer supported. Remove separately installed copies of the retired fork to avoid duplicate `/resume-from` registration.

- Updated dependencies [[`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7), [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7), [`6ff0033`](https://github.com/HerbertGao/pi-extensions/commit/6ff003379940891ea8d5c6d991a0ab6bd86069bf), [`ab02b7b`](https://github.com/HerbertGao/pi-extensions/commit/ab02b7b2115bd9cc409f8d68c804e0cf6e76f6e1), [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7), [`4f505b1`](https://github.com/HerbertGao/pi-extensions/commit/4f505b1456c5ea766121ee915f14ad29e48973e7)]:
  - @herbertgao/pi-cc-extensions@0.11.0
  - @herbertgao/sol-pi@0.4.0
  - @herbertgao/pi-bark@0.2.0
  - @herbertgao/pi-subagents@0.18.5

## 2026.9.20

### Minor Changes

- [#252](https://github.com/HerbertGao/pi-extensions/pull/252) [`056db8f`](https://github.com/HerbertGao/pi-extensions/commit/056db8f9bb2ebadbc6297435d6df67d5da175e8e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Remove the pi-footer companion and its promoted chalk dependency; the footer is now provided by @herbertgao/pi-cc-extensions' built-in configurable footer.

### Patch Changes

- Updated dependencies [[`056db8f`](https://github.com/HerbertGao/pi-extensions/commit/056db8f9bb2ebadbc6297435d6df67d5da175e8e)]:
  - @herbertgao/pi-cc-extensions@0.10.0

## 2026.9.19

### Patch Changes

- [#250](https://github.com/HerbertGao/pi-extensions/pull/250) [`e7ae14c`](https://github.com/HerbertGao/pi-extensions/commit/e7ae14c849a03453b5ebd162a25f552f781c4a28) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync reviewed upstream companion updates: update `pi-antigravity` to `0.8.1` (fixes Antigravity requests on Pi 0.86+ being sent without Pi's system prompt and tools, which made Gemini models refuse to run shell commands), `pi-typesafe` to `0.8.1`, and `pi-web-access` to `0.34.0`.

- Updated dependencies [[`e7ae14c`](https://github.com/HerbertGao/pi-extensions/commit/e7ae14c849a03453b5ebd162a25f552f781c4a28)]:
  - @herbertgao/pi-cc-extensions@0.9.7

## 2026.9.18

### Patch Changes

- [#248](https://github.com/HerbertGao/pi-extensions/pull/248) [`c14c004`](https://github.com/HerbertGao/pi-extensions/commit/c14c0042a8e02862cd6718dd60e4ffb22314165c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Use Pi 0.99+'s native MCP implementation instead of registering the removed `pi-mcp-adapter`, declare Pi-hosted packages as wildcard peers, update `@tifan/pi-handoff` to 2.2.2 for its Herdr startup retry fix, and pin `pi-typesafe` to 0.8.0.

- Updated dependencies [[`c14c004`](https://github.com/HerbertGao/pi-extensions/commit/c14c0042a8e02862cd6718dd60e4ffb22314165c)]:
  - @herbertgao/pi-bark@0.1.4
  - @herbertgao/pi-cc-extensions@0.9.6
  - @herbertgao/pi-subagents@0.18.4
  - @herbertgao/resume-from@0.2.4
  - @herbertgao/sol-pi@0.3.4

## 2026.9.17

### Patch Changes

- Updated dependencies [[`50c30b8`](https://github.com/HerbertGao/pi-extensions/commit/50c30b8bf73246d1d87e77d83232781ea62c4ba2)]:
  - @herbertgao/sol-pi@0.3.3

## 2026.9.16

### Minor Changes

- [#240](https://github.com/HerbertGao/pi-extensions/pull/240) [`3c4f3a3`](https://github.com/HerbertGao/pi-extensions/commit/3c4f3a31d24e6c4b7aa166a9a09761f85b788ffd) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `pi-next-cue@1.0.7` to predict the next prompt after agent turns, with `Tab` to fill and `Enter` to send it from the TUI editor.

### Patch Changes

- [#243](https://github.com/HerbertGao/pi-extensions/pull/243) [`5d8cf4f`](https://github.com/HerbertGao/pi-extensions/commit/5d8cf4f2b8d85e2d3c43a65227644bea336b9b1b) Thanks [@github-actions](https://github.com/apps/github-actions)! - Sync reviewed upstream companion package updates: update `@narumitw/pi-btw` to `0.61.1`, `pi-lens` to `4.3.0`, and `pi-mcp-adapter` to `2.38.0`.

## 2026.9.15

### Patch Changes

- [#236](https://github.com/HerbertGao/pi-extensions/pull/236) [`712337c`](https://github.com/HerbertGao/pi-extensions/commit/712337c9b7eee89a0516ace071a212f94ce9ee8e) Thanks [@github-actions](https://github.com/apps/github-actions)! - Sync reviewed upstream updates and companion pins: update `pi-jev-auto-mode` to `0.5.0` and `pi-multi-account` to `1.23.2`.

## 2026.9.14

### Patch Changes

- [#230](https://github.com/HerbertGao/pi-extensions/pull/230) [`03037d3`](https://github.com/HerbertGao/pi-extensions/commit/03037d3009369791ef2e007ba84b8309321223bf) Thanks [@github-actions](https://github.com/apps/github-actions)! - Sync reviewed upstream companion package updates for `pi-mcp-adapter`, `pi-multi-account`, `pi-typesafe`, and `pi-web-access`.

- [#232](https://github.com/HerbertGao/pi-extensions/pull/232) [`9c3c40f`](https://github.com/HerbertGao/pi-extensions/commit/9c3c40f113c62437f76d300042fc59fbf15954c0) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Require the unified Pi 0.87.1 dependency line across published packages.

- Updated dependencies [[`9c3c40f`](https://github.com/HerbertGao/pi-extensions/commit/9c3c40f113c62437f76d300042fc59fbf15954c0)]:
  - @herbertgao/pi-bark@0.1.3
  - @herbertgao/pi-cc-extensions@0.9.5
  - @herbertgao/pi-subagents@0.18.3
  - @herbertgao/resume-from@0.2.3
  - @herbertgao/sol-pi@0.3.2

## 2026.9.13

### Patch Changes

- [#225](https://github.com/HerbertGao/pi-extensions/pull/225) [`4a538e4`](https://github.com/HerbertGao/pi-extensions/commit/4a538e4e494fbc1795d9e025aaf8c385cbfb8615) Thanks [@github-actions](https://github.com/apps/github-actions)! - Advance companion pins: `@narumitw/pi-btw` to `0.61.0` and `pi-typesafe` to `0.7.1`.

- [#228](https://github.com/HerbertGao/pi-extensions/pull/228) [`2e0fb1e`](https://github.com/HerbertGao/pi-extensions/commit/2e0fb1eedf4cf857eab9f438e31eace4ede084d8) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update bundled `pi-multi-account` to 1.23.0.

- Updated dependencies [[`d052f3f`](https://github.com/HerbertGao/pi-extensions/commit/d052f3f3c81e9b6a74d344e9de0f83b8d28341d3)]:
  - @herbertgao/pi-subagents@0.18.2

## 2026.9.12

### Patch Changes

- [#222](https://github.com/HerbertGao/pi-extensions/pull/222) [`1ddb845`](https://github.com/HerbertGao/pi-extensions/commit/1ddb8451161640d3274d929e87231edf03562766) Thanks [@github-actions](https://github.com/apps/github-actions)! - Sync reviewed upstream updates and companions: pin @juicesharp/rpiv-ask-user-question to 2.11.0, pin pi-mcp-adapter to 2.36.0, and advance @herbertgao/pi-cc-extensions reviewed version cursor to 0.9.2.

## 2026.9.11

### Patch Changes

- [#219](https://github.com/HerbertGao/pi-extensions/pull/219) [`6525a59`](https://github.com/HerbertGao/pi-extensions/commit/6525a5995b8bb815517e326f1eef78d25c0a3c5e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `pi-multi-account@1.22.0` for automatic multi-account failover and rotation across supported Pi providers. Update the aggregate host to Pi 0.85.1 and widen the maintained child package compatibility ranges.

- [#217](https://github.com/HerbertGao/pi-extensions/pull/217) [`d182ad7`](https://github.com/HerbertGao/pi-extensions/commit/d182ad780338364a9355e41fcd1c13f75338e52e) Thanks [@github-actions](https://github.com/apps/github-actions)! - sync reviewed upstream updates for @narumitw/pi-btw, @narumitw/pi-caffeinate, pi-typesafe, and pi-web-access.

- Updated dependencies [[`6525a59`](https://github.com/HerbertGao/pi-extensions/commit/6525a5995b8bb815517e326f1eef78d25c0a3c5e)]:
  - @herbertgao/pi-bark@0.1.2
  - @herbertgao/pi-cc-extensions@0.9.4
  - @herbertgao/pi-subagents@0.18.1
  - @herbertgao/resume-from@0.2.2
  - @herbertgao/sol-pi@0.3.1

## 2026.9.10

### Patch Changes

- Updated dependencies [[`8e807a3`](https://github.com/HerbertGao/pi-extensions/commit/8e807a31f07ce57359366a6e6b7acc38b2806100)]:
  - @herbertgao/pi-subagents@0.18.0

## 2026.9.9

### Minor Changes

- [#210](https://github.com/HerbertGao/pi-extensions/pull/210) [`fb69760`](https://github.com/HerbertGao/pi-extensions/commit/fb69760aebf11ec94970bd85ca50bd750b4adb5a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `pi-typesafe@0.5.0` and `pi-jev-auto-mode@0.4.1`, and raise the aggregate Pi baseline to 0.85.1 for their peer requirements. Broaden the maintained child packages' Pi 0.84/0.85 compatibility ranges so they remain installable in the upgraded aggregate.

### Patch Changes

- Updated dependencies [[`fb69760`](https://github.com/HerbertGao/pi-extensions/commit/fb69760aebf11ec94970bd85ca50bd750b4adb5a)]:
  - @herbertgao/pi-bark@0.1.1
  - @herbertgao/pi-cc-extensions@0.9.3
  - @herbertgao/resume-from@0.2.1

## 2026.9.8

### Patch Changes

- Bundle grok-mermaid so mermaid-related extensions load correctly.

## 2026.9.7

### Minor Changes

- [#204](https://github.com/HerbertGao/pi-extensions/pull/204) [`fafc73e`](https://github.com/HerbertGao/pi-extensions/commit/fafc73e3340219e8ef518d45860f65ce13317d26) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Remove the bundled `@luxusai/pi-hindsight` dependency.

  Automatic memory network I/O proved cost-inefficient under continuous agent workloads, with high write volume and client timeout issues under large memory node counts.

  - Drop `@luxusai/pi-hindsight`, `@vectorize-io/hindsight-client`, and `jsonc-parser` from aggregate dependencies, bundled dependencies, Pi extension entries, and Pi skill entries; remove its pin from `upstreams.json`.
  - Remove the aggregate assertions that verified its bundled manifest, license, third-party notices, extension entries, and skills.
  - Remove the Hindsight memory server documentation and third-party notices.

### Patch Changes

- [#207](https://github.com/HerbertGao/pi-extensions/pull/207) [`7eb6272`](https://github.com/HerbertGao/pi-extensions/commit/7eb62725adb808ec7b5ccd61e7509b4da7e46888) Thanks [@github-actions](https://github.com/apps/github-actions)! - Advance companion pins: `@narumitw/pi-btw` to `0.59.0` (promotes `@narumitw/pi-tui-kit` to `^0.64.0`) and `pi-lens` to `4.2.0` (maintains peer dependency ranges).

## 2026.9.6

### Minor Changes

- [#200](https://github.com/HerbertGao/pi-extensions/pull/200) [`8b8673c`](https://github.com/HerbertGao/pi-extensions/commit/8b8673c5fc802427ab04419de7e13750f0db6ce2) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Remove the bundled `@czottmann/pi-automode` dependency.

  Auto mode's enable/disable override lived only in the main session's entry stream, so a subagent session restored no override and fell back to the persisted disk default. Subagents therefore stayed subject to automode interception even after the main session disabled it, and its `permissions.ask` rules hard-blocked inside subagents because `ctx.hasUI` is false there. Removing the companion drops that guardrail entirely instead of propagating a session-scoped toggle across sessions.

  - Drop `@czottmann/pi-automode` from aggregate dependencies, bundled dependencies, Pi extension entries, and Pi skill entries; remove its pin from `upstreams.json`.
  - Remove the auto-mode real-Pi smoke and the aggregate assertions that verified its bundled manifest, license, extension entry, skills, status key, and `automode_inspect` registration.
  - Restore SoL-Pi Action Fusion to its upstream form by removing the local `automode_inspect` guard, which existed only to defer nested `then_run` authorization to automode. The extension-owned `write` guard is unrelated to automode and is retained.
  - Remove the bundled `examples/pi-footer.json` layout example and its aggregate verification, along with the Auto mode footer status row.

### Patch Changes

- Updated dependencies [[`8b8673c`](https://github.com/HerbertGao/pi-extensions/commit/8b8673c5fc802427ab04419de7e13750f0db6ce2)]:
  - @herbertgao/sol-pi@0.3.0

## 2026.9.5

### Patch Changes

- [#196](https://github.com/HerbertGao/pi-extensions/pull/196) [`6eb3639`](https://github.com/HerbertGao/pi-extensions/commit/6eb36392071592619fa3e4a84e12ac4f8f819502) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync reviewed upstream companion packages and port `pi-cc-extensions` 0.8.71:

  - Port `pi-cc-extensions` 0.8.71: render Pi omission markers in line-number gutters with `⋮`, omit trailing terminal markers, and restore official fullscreen scroll-to-end button when `/ccstyle off` or on teardown.
  - Advance bundled companion pins:
    - `@dietrichgebert/ponytail@4.10.0`: assets and runtime hooks updates.
    - `@juicesharp/rpiv-ask-user-question@2.10.1`: option list and tab bar view refinements.
    - `@pi-plugins/fast-mode@0.1.12`: schema and match helpers update.
    - `@tifan/pi-copy-response@0.2.7`, `@tifan/pi-inline-skills@1.0.6`, `@tifan/pi-mermaid-open@0.2.1`, `@tifan/pi-preferred-thinking@1.0.2`, `@tifan/pi-recap@0.4.7`: latest bugfixes and compatibility maintenance.
    - `pi-mcp-adapter@2.34.0`: add plugin loaders, auth flow enhancements, and dependency updates.

- Updated dependencies [[`36375ab`](https://github.com/HerbertGao/pi-extensions/commit/36375abba98b73b7b49f6ded5f84db8c81c9e1d9), [`6eb3639`](https://github.com/HerbertGao/pi-extensions/commit/6eb36392071592619fa3e4a84e12ac4f8f819502)]:
  - @herbertgao/pi-cc-extensions@0.9.2

## 2026.9.4

### Minor Changes

- [#180](https://github.com/HerbertGao/pi-extensions/pull/180) [`4da6bf4`](https://github.com/HerbertGao/pi-extensions/commit/4da6bf4ad5ce31743bdd4c622a647e7c6c583040) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle the MIT-licensed `pi-antigravity@0.7.2` provider under its original package name with reviewed upstream provenance.

### Patch Changes

- [#182](https://github.com/HerbertGao/pi-extensions/pull/182) [`ab02286`](https://github.com/HerbertGao/pi-extensions/commit/ab022861e15c8549ba947365111aa54b7664cbfa) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Port `pi-cc-extensions` 0.8.70: the rich-diff parser accepts Pi's space-delimited numbered rows only while no hunk header has been seen, so unified hunks keep numeric source content instead of treating it as a gutter, and Pi's blank-number `...` omission rows render as metadata without invented line numbers. Long path summaries are relativized against the tool cwd and middle-truncated so the filename stays visible in single-tool, tool-group, and compact edit/write summaries while keeping live-viewport clipping.

- Updated dependencies [[`ab02286`](https://github.com/HerbertGao/pi-extensions/commit/ab022861e15c8549ba947365111aa54b7664cbfa)]:
  - @herbertgao/pi-cc-extensions@0.9.1

## 2026.9.3

### Minor Changes

- [#164](https://github.com/HerbertGao/pi-extensions/pull/164) [`52558be`](https://github.com/HerbertGao/pi-extensions/commit/52558be6f06659cb9354b8d80a1e9321c35acbcb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `@narumitw/pi-caffeinate@0.49.7` so Pi can keep the host computer awake during agent runs through the platform's native sleep inhibitor.

- [#164](https://github.com/HerbertGao/pi-extensions/pull/164) [`52558be`](https://github.com/HerbertGao/pi-extensions/commit/52558be6f06659cb9354b8d80a1e9321c35acbcb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Import the MIT-licensed NVlabs/SoL-Pi efficiency mechanisms as a maintained package with upstream provenance, with guards for extension-owned writes, pi-automode, and active subagents.

### Patch Changes

- [#176](https://github.com/HerbertGao/pi-extensions/pull/176) [`ace22e9`](https://github.com/HerbertGao/pi-extensions/commit/ace22e9d73d9dae2c64efcd3a9846d9566ec92f9) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Advance bundled companion pins:

  - `@narumitw/pi-btw@0.58.1`: honor the API base URL returned by Pi's authentication resolver for both inherited and explicitly configured side-thread models, fixing GitHub Copilot requests routed to a different endpoint.
  - `pi-lens@4.1.6`: fold `lsp_diagnostics` into `lens_diagnostics` with `source=lsp` (the MCP surface keeps a one-release compatibility shim), unify Pi/MCP result rendering, add per-tool `enabled` configuration, and improve LSP cwd/root resolution plus Windows and runner fixes.
  - `pi-web-access@0.29.0`: add SerpApi Google search, a self-hosted Crawl4AI extraction fallback, SOCKS proxy support, and 1Password service-account credentials; load extraction and AI features on demand; fix provider fallback, cache pruning, credential routing, and default web-search config discovery.

- Updated dependencies [[`52558be`](https://github.com/HerbertGao/pi-extensions/commit/52558be6f06659cb9354b8d80a1e9321c35acbcb), [`ceeece0`](https://github.com/HerbertGao/pi-extensions/commit/ceeece0b2db2ff962eec513a0b7f766471743057)]:
  - @herbertgao/sol-pi@0.2.0

## 2026.9.2

### Patch Changes

- [#158](https://github.com/HerbertGao/pi-extensions/pull/158) [`9a3bda8`](https://github.com/HerbertGao/pi-extensions/commit/9a3bda86d77867c9055342ff20a799d3b1fa3e3d) Thanks [@github-actions](https://github.com/apps/github-actions)! - Advance bundled companion pins: `@narumitw/pi-btw` to `0.58.0` (adds configurable BTW-only exit, thinking-cycle, and bring-to-main keybindings in `/btw` → Settings) and `pi-lens` to `4.1.5` (internal bug fixes including LSP lifecycle improvements and managed npm deduplication).

## 2026.9.1

### Patch Changes

- [#153](https://github.com/HerbertGao/pi-extensions/pull/153) [`aba3a9a`](https://github.com/HerbertGao/pi-extensions/commit/aba3a9ad5ac113d8f242d6919f4cc61d0afbf06a) Thanks [@github-actions](https://github.com/apps/github-actions)! - Advance companion pins for `@pi-plugins/fast-mode` to `0.1.11` and `pi-web-access` to `0.28.0`.

  - `@pi-plugins/fast-mode@0.1.11`: adds GPT-6 Astra to the default fast-mode model list for the OpenAI and OpenAI Codex providers; no API or behaviour change for other providers.
  - `pi-web-access@0.28.0`: adds opt-in X post search (xAI), Mistral web search, parallel batch search with concurrency limit, `responseId` in search output for stored-result retrieval, Perplexity now keeps all cited sources, configured proxies are now scoped to web-tool requests only, abandoned GitHub clone directories are cleaned up after crashes, and `~/.pi/web-search.json` is respected when `XDG_CONFIG_HOME` is set but no config exists there.

- [#156](https://github.com/HerbertGao/pi-extensions/pull/156) [`1d1c65d`](https://github.com/HerbertGao/pi-extensions/commit/1d1c65db2e93fa9a4182764507809809f38a7b8b) Thanks [@github-actions](https://github.com/apps/github-actions)! - Advance bundled companion pins: `@czottmann/pi-automode` to 1.16.0 (bounded existing-file authorization, OpenCode session-header fix, missing project-trust API fix) and `pi-lens` to 4.1.4 (test-runner failure delivery, shared config core, LSP registry consolidation, and agent worktree hygiene).

## 2026.9.0

### Minor Changes

- [#151](https://github.com/HerbertGao/pi-extensions/pull/151) [`77f3750`](https://github.com/HerbertGao/pi-extensions/commit/77f3750ce1471cc779d6648c5dceb5917783b618) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `@narumitw/pi-caffeinate@0.49.7` so Pi can keep the host computer awake during agent runs through the platform's native sleep inhibitor.

### Patch Changes

- [#147](https://github.com/HerbertGao/pi-extensions/pull/147) [`6154049`](https://github.com/HerbertGao/pi-extensions/commit/6154049fc4ac66c7c7f3b2cc1464a056f9920a20) Thanks [@github-actions](https://github.com/apps/github-actions)! - Advance companion pins for `@juicesharp/rpiv-ask-user-question` to `2.9.0` and `pi-mcp-adapter` to `2.32.1`.

  - `@juicesharp/rpiv-ask-user-question@2.9.0`: dependency-only update advancing `@juicesharp/rpiv-config` to `^2.9.0`; no source behavior changes. `@juicesharp/rpiv-config` companion promoted to `^2.9.0` to match.
  - `pi-mcp-adapter@2.32.1`: includes enable/disable MCP servers from the `/mcp` panel (`ctrl+d`), clearer `/mcp setup` project vs. global write-target picker, reliable MCP App sandbox proxy, improved MCP 2026 input flows and catalog listen recovery, OAuth credential reuse fix, and per-server status clarity.

- [#149](https://github.com/HerbertGao/pi-extensions/pull/149) [`4ebde3b`](https://github.com/HerbertGao/pi-extensions/commit/4ebde3b491e1fb68a93ccf321d52a2187605f1c6) Thanks [@github-actions](https://github.com/apps/github-actions)! - Advance `@narumitw/pi-btw` companion pin to `0.57.0`.

  - `@narumitw/pi-btw@0.57.0`: defer Ctrl+C terminal restoration until input dispatch finishes so Windows fullscreen sessions redraw and scroll correctly (patch fix; no API or behavior change on non-Windows platforms).

- [#150](https://github.com/HerbertGao/pi-extensions/pull/150) [`76c6af7`](https://github.com/HerbertGao/pi-extensions/commit/76c6af71d1bd5c99a1ab38a8f37e6daaf10418fa) Thanks [@github-actions](https://github.com/apps/github-actions)! - Port `pi-cc-extensions` 0.8.69: separate `expandedInputMaxLines` (default 5) and `expandedOutputMaxLines` (default 10) config fields so tool card Input and Output sections can be capped independently; the show-more "… +N more lines • click to show more" hint moves to the truncated tail line instead of the section header; double-click collapse now uses a mouseup-arm/unarm pattern to prevent terminals that emit synthetic press events from misidentifying a single click as a double click; Pi 0.85's official "Jump to latest" overlay is suppressed when the local scroll-to-bottom button is active to avoid two overlapping controls. Advance companion `@narumitw/pi-btw` pin to 0.57.0 (adds a themed, clickable Jump to latest control).

- [#143](https://github.com/HerbertGao/pi-extensions/pull/143) [`c01ccb3`](https://github.com/HerbertGao/pi-extensions/commit/c01ccb3f8001ac0b065cae48eabb3f5daccc0b93) Thanks [@github-actions](https://github.com/apps/github-actions)! - Advance `@tifan/pi-handoff` companion pin to `2.2.1`.

  - New handoff sessions are prefixed `[handoff]` in both the session name and the Herdr tab label, making them visually distinct.
  - `tab create` no longer passes `--focus`; the current Herdr tab stays active while the handoff opens in a background tab.

- Updated dependencies [[`76c6af7`](https://github.com/HerbertGao/pi-extensions/commit/76c6af71d1bd5c99a1ab38a8f37e6daaf10418fa)]:
  - @herbertgao/pi-cc-extensions@0.9.0

## 2026.8.15

### Patch Changes

- [#135](https://github.com/HerbertGao/pi-extensions/pull/135) [`97ba71d`](https://github.com/HerbertGao/pi-extensions/commit/97ba71d2ea5994354768ae88b90d5d8a0492dc2c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle the new `@herbertgao/pi-bark` extension with localized completion/input notifications, host and path emoji metadata, and an official Pi badge for Bark's custom icon.

- [#137](https://github.com/HerbertGao/pi-extensions/pull/137) [`da54604`](https://github.com/HerbertGao/pi-extensions/commit/da54604a365e4c00ff0737a728e4e458aa932593) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the reviewed Automode, Ask User Question, BTW, Handoff, Recap, Rename, Lens, MCP Adapter, and Web Access companions; require Pi 0.84.4; and remove the deprecated Titlebar Spinner package.

## 2026.8.14

### Patch Changes

- [#132](https://github.com/HerbertGao/pi-extensions/pull/132) [`e873d36`](https://github.com/HerbertGao/pi-extensions/commit/e873d36513deb902028faa0bf095641a57cb2ae4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Remove the redundant pi-stash fork; bundled pi-btw already preserves the main editor draft while handling side questions outside the main conversation.

- [#132](https://github.com/HerbertGao/pi-extensions/pull/132) [`e873d36`](https://github.com/HerbertGao/pi-extensions/commit/e873d36513deb902028faa0bf095641a57cb2ae4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Advance reviewed pi-cc-extensions provenance through 0.8.68 while preserving local viewport clipping, renderer lifecycle, Markdown, mouse, and rich-diff hardening.

- [#132](https://github.com/HerbertGao/pi-extensions/pull/132) [`e873d36`](https://github.com/HerbertGao/pi-extensions/commit/e873d36513deb902028faa0bf095641a57cb2ae4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Review pi-subagents 0.19.0 and adopt readable bounded-result counts while retaining the unsigned worktree-preservation safeguard that upstream still lacks.

- [#132](https://github.com/HerbertGao/pi-extensions/pull/132) [`e873d36`](https://github.com/HerbertGao/pi-extensions/commit/e873d36513deb902028faa0bf095641a57cb2ae4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-automode to 1.14.0, Preferred Thinking to 1.0.1, pi-mcp-adapter to 2.30.0, and pi-web-access to 0.26.0 with bounded classifier streams, explicit subagent thinking, safer runtime MCP composition, XCrawl search, and stronger query and extraction fallbacks.

- Updated dependencies [[`e873d36`](https://github.com/HerbertGao/pi-extensions/commit/e873d36513deb902028faa0bf095641a57cb2ae4), [`e873d36`](https://github.com/HerbertGao/pi-extensions/commit/e873d36513deb902028faa0bf095641a57cb2ae4)]:
  - @herbertgao/pi-cc-extensions@0.8.60
  - @herbertgao/pi-subagents@0.17.1

## 2026.8.13

### Minor Changes

- [#128](https://github.com/HerbertGao/pi-extensions/pull/128) [`f2c0267`](https://github.com/HerbertGao/pi-extensions/commit/f2c02674208f1fcbe8a85b6707cbb50b1749b928) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `@luxusai/pi-hindsight@0.12.0` with its extension and memory-doctor skill for self-hosted cross-host project memory.

### Patch Changes

- [#130](https://github.com/HerbertGao/pi-extensions/pull/130) [`8a37939`](https://github.com/HerbertGao/pi-extensions/commit/8a37939d3dbd1cbed676b8f06146badab58fa723) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-mcp-adapter to 2.29.0 with opt-in Parallel Search setup and reliable non-TUI status text.

- [#130](https://github.com/HerbertGao/pi-extensions/pull/130) [`8a37939`](https://github.com/HerbertGao/pi-extensions/commit/8a37939d3dbd1cbed676b8f06146badab58fa723) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-btw to 0.55.4 and align its promoted pi-tui-kit dependency with 0.59.0.

## 2026.8.12

### Patch Changes

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-cc-extensions 0.8.67 with accurate context accounting, configurable dim thinking text, safer tool animation timing, and PowerShell command recognition.

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Use `HERDR_TEMPORARY_LABEL` to apply saved session names without overwriting custom Herdr labels.

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync reviewed pi-subagents 0.18.2 features for effective model display, bounded Markdown viewing, foreground concurrency, BOM-safe agents, and RPC model-scope enforcement.

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update rpiv-ask-user-question to 2.7.1 and align its bundled configuration dependency.

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-automode to 1.13.0 with parsed shell-command policy checks and safe legacy configuration migration.

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-mcp-adapter to 2.28.0 with namespace tools, cross-extension registration, progress, TTL, and recovery improvements.

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-btw to 0.55.3 with reliable editor and search focus restoration after cancellation.

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-lens to 4.1.2 with more reliable delayed diagnostics, process cleanup, and snapshot state.

- [#123](https://github.com/HerbertGao/pi-extensions/pull/123) [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-web-access to 0.25.0 with opt-in proxy and cloud providers, GitHub-aware fetching, and Defuddle extraction fallback.

- [#125](https://github.com/HerbertGao/pi-extensions/pull/125) [`5321c7e`](https://github.com/HerbertGao/pi-extensions/commit/5321c7edcf0ea83488231953dd2fe8ca5fe64018) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle eight reviewed Tifan packages directly under their upstream names instead of maintaining redundant local forks.

- Updated dependencies [[`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96), [`acb79c0`](https://github.com/HerbertGao/pi-extensions/commit/acb79c0f7b0a8a65ec2612cb6ce32c8cca496f96)]:
  - @herbertgao/pi-cc-extensions@0.8.59
  - @herbertgao/pi-subagents@0.17.0

## 2026.8.11

### Patch Changes

- [#120](https://github.com/HerbertGao/pi-extensions/pull/120) [`6780351`](https://github.com/HerbertGao/pi-extensions/commit/6780351201a04bec1a74a7803342180f074978cc) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Replace the bundled upstream resume-from package with the maintained `@herbertgao/resume-from` fork so Claude Code sessions remain discoverable after their active transcript moves into a nested working directory.

## 2026.8.10

### Patch Changes

- [#118](https://github.com/HerbertGao/pi-extensions/pull/118) [`1e2550a`](https://github.com/HerbertGao/pi-extensions/commit/1e2550aa341c92586ef71cfb941c7dd926eb6b3c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle resume-from 0.2.0 for cross-agent session imports and require Node.js 24 or newer.

## 2026.8.9

### Patch Changes

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Port Ctrl+C conversation-viewer dismissal and cross-extension consumption of settled subagent results while preserving local spawn and ownership safeguards.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Advance pi-stash provenance through upstream 0.2.0 while preserving the local Alt+S shortcut that avoids Pi's built-in Ctrl+S bindings.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-cc-extensions through 0.8.66 with a Memory context partition, hoverable context overlays, and a dedicated UI settings tab.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Adopt prompt-marker handoffs that generate a handoff artifact and start a clean session, while retaining the session query tool and local rename package integration.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Open Mermaid diagrams skipped by Pi's native renderer with reason-aware selection, terminal image viewing, and an optional Herdr overlay.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Adopt Pi 0.84.2 native per-model thinking pins from enabledModels and retire the extension-specific preference file.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Use Pi 0.84.2 model-registry completion and authentication APIs for recap generation and model selection.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Use Pi 0.84.2 model-registry APIs, show rename progress, and synchronize generated names across Herdr panes and tabs.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-automode to 1.12.0 with read-only diagnostics, bundled diagnostics skill, stricter policy validation, and bounded matching and classifier requests.

- [#116](https://github.com/HerbertGao/pi-extensions/pull/116) [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-web-access to 0.24.2 with model-aware default search routing and more reliable Windows browser-cookie access.

- Updated dependencies [[`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d), [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d), [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d), [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d), [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d), [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d), [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d), [`ecda398`](https://github.com/HerbertGao/pi-extensions/commit/ecda398b9a95212c512d53325c617e485e6ded8d)]:
  - @herbertgao/pi-subagents@0.16.1
  - @herbertgao/pi-stash@0.1.2
  - @herbertgao/pi-cc-extensions@0.8.58
  - @herbertgao/pi-handoff@2.0.0
  - @herbertgao/pi-mermaid-open@0.2.0
  - @herbertgao/pi-preferred-thinking@0.4.0
  - @herbertgao/pi-recap@0.4.5
  - @herbertgao/pi-rename@0.5.0

## 2026.8.8

### Patch Changes

- [#112](https://github.com/HerbertGao/pi-extensions/pull/112) [`6f11ad0`](https://github.com/HerbertGao/pi-extensions/commit/6f11ad03ccbb6ec186aa508f85a1b1d2cdd81c31) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle the pi-cc-extensions 0.8.64 sync with stable thinking panels and message-card interactions.

- [#107](https://github.com/HerbertGao/pi-extensions/pull/107) [`82c71c4`](https://github.com/HerbertGao/pi-extensions/commit/82c71c431e117ae2278172060e379caa89cfe52a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled ask-user-question extension to 2.7.0 with global Submit notes, note-only submission, and cancellation details that retain notes without changing the cancelled result.

- [#106](https://github.com/HerbertGao/pi-extensions/pull/106) [`a8fc25c`](https://github.com/HerbertGao/pi-extensions/commit/a8fc25ced50f2e8df69d8eefa138d759841a32be) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled `@pi-plugins/fast-mode` to 0.1.10 so it reuses the aggregate Pi TUI host and applies consistent error handling.

- [#108](https://github.com/HerbertGao/pi-extensions/pull/108) [`620e470`](https://github.com/HerbertGao/pi-extensions/commit/620e4701f0c26be0669e0651765c601968783a87) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-btw to 0.55.1 and its promoted pi-tui-kit dependency to ^0.57.0.

- [#111](https://github.com/HerbertGao/pi-extensions/pull/111) [`7bc0e4e`](https://github.com/HerbertGao/pi-extensions/commit/7bc0e4e9264e64a5829ee22ed14d44a995a9b8c7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-lens to 4.1.1 with improved diagnostics, cache and LSP observability, safer session switching, oxlint warning recovery, faster scans, and log-write retry.

- [#113](https://github.com/HerbertGao/pi-extensions/pull/113) [`6f597eb`](https://github.com/HerbertGao/pi-extensions/commit/6f597eb7da31cbb55a3ee7ab4579effee36a45d1) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled pi-web-access to 0.24.1 with bounded inline data URI output, configured PDF page limits, and hashed clone-cache cleanup.

- Updated dependencies [[`6f11ad0`](https://github.com/HerbertGao/pi-extensions/commit/6f11ad03ccbb6ec186aa508f85a1b1d2cdd81c31)]:
  - @herbertgao/pi-cc-extensions@0.8.57

## 2026.8.7

### Patch Changes

- [#89](https://github.com/HerbertGao/pi-extensions/pull/89) [`ed31f65`](https://github.com/HerbertGao/pi-extensions/commit/ed31f65b3c4a8757a1248970b5cea2853ad82342) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-cc-extensions through 0.8.63 with bounded thinking previews, renderer caching, separate write diff limits, and safer fullscreen click behavior.

- [#90](https://github.com/HerbertGao/pi-extensions/pull/90) [`74b7bce`](https://github.com/HerbertGao/pi-extensions/commit/74b7bceac14c36961d25af9cbc6aecc502bdaf3b) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-subagents with upstream 0.18.0, including worktree controls, background-by-default top-level agents, usage and cost reporting, programmatic activity tracking, child-session shutdown, and nested print-mode coverage.

- [#85](https://github.com/HerbertGao/pi-extensions/pull/85) [`8a77fc3`](https://github.com/HerbertGao/pi-extensions/commit/8a77fc375c514a1b662692a3842ba0172d7ffdcc) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled ask-user-question extension to 2.6.2 with configurable tool guidance.

- [#95](https://github.com/HerbertGao/pi-extensions/pull/95) [`4f6cbb1`](https://github.com/HerbertGao/pi-extensions/commit/4f6cbb117757a887a2b46c6e026ac225d1dd8332) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled ask-user-question extension to 2.6.4 with configurable collapse hints and safe fallback when hidden overlays cannot be reopened.

- [#87](https://github.com/HerbertGao/pi-extensions/pull/87) [`6ebb08e`](https://github.com/HerbertGao/pi-extensions/commit/6ebb08e9d8b24aab47a4502bb3742cb39191368a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-mcp-adapter to 2.26.1 with parameter-scoped tool approvals.

- [#97](https://github.com/HerbertGao/pi-extensions/pull/97) [`9ddb7bc`](https://github.com/HerbertGao/pi-extensions/commit/9ddb7bc9b11b401c0bdd9bb42dde0e0e341370b7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-mcp-adapter to 2.27.0 with package/runtime server registration, credential-store bearer tokens, and long-lived session fixes.

- [#86](https://github.com/HerbertGao/pi-extensions/pull/86) [`b90f746`](https://github.com/HerbertGao/pi-extensions/commit/b90f7461f235f77c35b4c34645e97a790ab63ed7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-btw to 0.54.1 with main-tree branch selection and native scrolling.

- [#96](https://github.com/HerbertGao/pi-extensions/pull/96) [`36a185e`](https://github.com/HerbertGao/pi-extensions/commit/36a185ec7095cf386d857020218c53adb7a02cda) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-btw to 0.55.0 with fullscreen transcript search and clipboard feedback.

- [#98](https://github.com/HerbertGao/pi-extensions/pull/98) [`97b57da`](https://github.com/HerbertGao/pi-extensions/commit/97b57daafd3cb5bb0312973c4c07f3cc554a96fb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-lens to 4.1.0 with CUE language support and extensive diagnostics, lifecycle, and scanner reliability fixes.

- [#83](https://github.com/HerbertGao/pi-extensions/pull/83) [`48452e2`](https://github.com/HerbertGao/pi-extensions/commit/48452e2a245e81050268a151aa10830868d1c52c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled Pi host dependencies to 0.84.2.

- [#88](https://github.com/HerbertGao/pi-extensions/pull/88) [`509d657`](https://github.com/HerbertGao/pi-extensions/commit/509d65796dbeb1a5a5df63f663743637cc387d50) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-web-access to 0.24.0 with additional providers and safer content fetching.

- Updated dependencies [[`ed31f65`](https://github.com/HerbertGao/pi-extensions/commit/ed31f65b3c4a8757a1248970b5cea2853ad82342), [`74b7bce`](https://github.com/HerbertGao/pi-extensions/commit/74b7bceac14c36961d25af9cbc6aecc502bdaf3b)]:
  - @herbertgao/pi-cc-extensions@0.8.56
  - @herbertgao/pi-subagents@0.16.0

## 2026.8.6

### Patch Changes

- [#72](https://github.com/HerbertGao/pi-extensions/pull/72) [`5a133d4`](https://github.com/HerbertGao/pi-extensions/commit/5a133d4753532beef884b093638bceacf0545629) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bypass Git signing for internal worktree preservation commits so interactive signers cannot time out and discard agent changes.

- [#73](https://github.com/HerbertGao/pi-extensions/pull/73) [`553f466`](https://github.com/HerbertGao/pi-extensions/commit/553f4662b968cacaf969c1f4e588d29403c54bfc) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Use the primary text color across selected FleetView rows while preserving configured agent badges, and record the reviewed post-0.16.1 upstream range.

- [#67](https://github.com/HerbertGao/pi-extensions/pull/67) [`5ec4a6d`](https://github.com/HerbertGao/pi-extensions/commit/5ec4a6dd8c0e1c385363d91ea88e519e92119150) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Selectively sync pi-cc-extensions through 0.8.60, including context token reconciliation, tool-result previews, and multiline Markdown link hitboxes while preserving local renderer patches.

- [#66](https://github.com/HerbertGao/pi-extensions/pull/66) [`af56b15`](https://github.com/HerbertGao/pi-extensions/commit/af56b159ce7081daf191d12da6afe3155e2b52b0) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync the applicable pi-subagents 0.16.1 compatibility fix and advance the reviewed upstream baseline to bb47763 while preserving the local fork behavior.

- [#70](https://github.com/HerbertGao/pi-extensions/pull/70) [`99ed1f7`](https://github.com/HerbertGao/pi-extensions/commit/99ed1f70d72037edff690d7007201a33ddabda60) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled ask-user-question from 2.5.2 to 2.6.0, including interactive terminal attention and the coordinated rpiv-config 2.6 range.

- [#63](https://github.com/HerbertGao/pi-extensions/pull/63) [`dcdb52e`](https://github.com/HerbertGao/pi-extensions/commit/dcdb52e76faf5b1d123573c988e49251cc3c20e5) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled pi-mcp-adapter from 2.25.0 to 2.26.0, including fail-closed request-header commands and provider-safe direct-tool collision handling.

- [#71](https://github.com/HerbertGao/pi-extensions/pull/71) [`2641ece`](https://github.com/HerbertGao/pi-extensions/commit/2641ecef5f07f6cbc02f3f889413ef9215dc0c08) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled pi-btw from 0.51.0 to 0.52.0, adding the Same as main thread thinking-level option while retaining fixed-level persistence.

- [#69](https://github.com/HerbertGao/pi-extensions/pull/69) [`c0a453a`](https://github.com/HerbertGao/pi-extensions/commit/c0a453a0119176ffbb06a8e7bbb2803d62d63541) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled pi-lens from 4.0.0 to 4.0.1, including TypeScript LSP stability, transient tool-availability recovery, and runner reporting fixes.

- [#64](https://github.com/HerbertGao/pi-extensions/pull/64) [`9cc5bb0`](https://github.com/HerbertGao/pi-extensions/commit/9cc5bb0562f6bf6d5c205e8e7c67da7dc5719cca) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled pi-web-access from 0.22.0 to 0.23.0, including opt-in authenticated fetch profiles and Firecrawl search support.

- Updated dependencies [[`5a133d4`](https://github.com/HerbertGao/pi-extensions/commit/5a133d4753532beef884b093638bceacf0545629), [`553f466`](https://github.com/HerbertGao/pi-extensions/commit/553f4662b968cacaf969c1f4e588d29403c54bfc), [`5ec4a6d`](https://github.com/HerbertGao/pi-extensions/commit/5ec4a6dd8c0e1c385363d91ea88e519e92119150), [`af56b15`](https://github.com/HerbertGao/pi-extensions/commit/af56b159ce7081daf191d12da6afe3155e2b52b0)]:
  - @herbertgao/pi-subagents@0.15.5
  - @herbertgao/pi-cc-extensions@0.8.55

## 2026.8.5

### Patch Changes

- [#45](https://github.com/HerbertGao/pi-extensions/pull/45) [`97bad4e`](https://github.com/HerbertGao/pi-extensions/commit/97bad4e05f7398d9910786e8d614ffd4943cac8c) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Link persisted subagent sessions to their parent Pi session and advance the reviewed upstream baseline to 0.15.1.

- [#34](https://github.com/HerbertGao/pi-extensions/pull/34) [`7f7d959`](https://github.com/HerbertGao/pi-extensions/commit/7f7d9591fd61593fde96b5c2ae47db973505dcad) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Avoid registering remote-pi's agent-network skill twice; the extension deploys it to the shared global skill directory.

- [#47](https://github.com/HerbertGao/pi-extensions/pull/47) [`3be5ed4`](https://github.com/HerbertGao/pi-extensions/commit/3be5ed48294b3b5a3306c9562c5ec93f52c13705) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync selected pi-cc-extensions 0.8.56 features: optional feature registration, streaming-safe Mermaid rendering, and lightweight admonition blocks.

- [#52](https://github.com/HerbertGao/pi-extensions/pull/52) [`b12ab55`](https://github.com/HerbertGao/pi-extensions/commit/b12ab5597059ff2020e2108f8e8de85ce64e49c7) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync the applicable pi-subagents 0.16.0 fixes and advance the reviewed upstream baseline to bcbd602.

- [#53](https://github.com/HerbertGao/pi-extensions/pull/53) [`0227afc`](https://github.com/HerbertGao/pi-extensions/commit/0227afc9c2d253a65a7d3231dcfe6d6b27ce6593) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled ask-user-question companion to 2.5.2 and coordinate its rpiv-config range.

- [#44](https://github.com/HerbertGao/pi-extensions/pull/44) [`2b93106`](https://github.com/HerbertGao/pi-extensions/commit/2b931068bc17bfee3b1dabfc9b27f5937743da33) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled ask-user-question extension and its rpiv-config dependency to 2.5.0.

- [#43](https://github.com/HerbertGao/pi-extensions/pull/43) [`229cf04`](https://github.com/HerbertGao/pi-extensions/commit/229cf049e7ad777c002291c3e381884d092a78da) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled pi-mcp-adapter to 2.25.0.

- [#46](https://github.com/HerbertGao/pi-extensions/pull/46) [`4baef21`](https://github.com/HerbertGao/pi-extensions/commit/4baef2171414910dabd8e6ff252f720f64797455) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update pi-btw to 0.51.0 and its promoted pi-tui-kit dependency to ^0.54.0 for searchable thread selection.

- [#54](https://github.com/HerbertGao/pi-extensions/pull/54) [`0986a1b`](https://github.com/HerbertGao/pi-extensions/commit/0986a1bd1c62959d614e23914cb34b164320d61a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled pi-lens companion to 4.0.0 and promote its Pi 0.84.1/minimatch runtime ranges.

- Updated dependencies [[`97bad4e`](https://github.com/HerbertGao/pi-extensions/commit/97bad4e05f7398d9910786e8d614ffd4943cac8c), [`3be5ed4`](https://github.com/HerbertGao/pi-extensions/commit/3be5ed48294b3b5a3306c9562c5ec93f52c13705), [`b12ab55`](https://github.com/HerbertGao/pi-extensions/commit/b12ab5597059ff2020e2108f8e8de85ce64e49c7), [`c56fb9e`](https://github.com/HerbertGao/pi-extensions/commit/c56fb9e6a4d426f136a5bf3e909c1e2e7a190ffc)]:
  - @herbertgao/pi-subagents@0.15.4
  - @herbertgao/pi-cc-extensions@0.8.54

## 2026.8.4

### Patch Changes

- [#32](https://github.com/HerbertGao/pi-extensions/pull/32) [`ace86f3`](https://github.com/HerbertGao/pi-extensions/commit/ace86f3634776e6e217f670900a7a26456128f59) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `pi-footer@0.5.1` and ship a recommended compact layout for MCP, Auto mode, LSP, Ponytail, Remote Pi, and Subagents with a gray dot separator.

## 2026.8.3

### Patch Changes

- [#28](https://github.com/HerbertGao/pi-extensions/pull/28) [`aa7e682`](https://github.com/HerbertGao/pi-extensions/commit/aa7e68296c40b044eefd871f90c8142f0aebea02) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync `pi-cc-extensions` with upstream 0.8.54, including the upstream renderer layout, live style-mode reshaping, stable compact-round timing, consistently folded Agent/Task cards, reload-safe mouse state, cleanup-safe compact-thinking coexistence, and focused renderer lifecycle/data-integrity fixes.

- [#27](https://github.com/HerbertGao/pi-extensions/pull/27) [`32bb76c`](https://github.com/HerbertGao/pi-extensions/commit/32bb76c117971de27db9c2b521d19df3ba9ea322) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Keep worktree-isolated agents inside their copy, preserve real Agent tool startup errors, and render unknown or failed Agent results without misleading completion status.

- [#20](https://github.com/HerbertGao/pi-extensions/pull/20) [`c8eb56c`](https://github.com/HerbertGao/pi-extensions/commit/c8eb56cf5b66b1df20b2e879ae6802d99e0edebb) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled `pi-web-access` from 0.18.0 to 0.22.0, including bounded external fetched-content storage and the new search and fetch routing options.

- [#26](https://github.com/HerbertGao/pi-extensions/pull/26) [`fabaaaa`](https://github.com/HerbertGao/pi-extensions/commit/fabaaaad0a414039a2958c49e1b61392338e2d37) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled `pi-mcp-adapter` from 2.21.2 to 2.23.0, including hardened binary-resource handling and improved OAuth flows for remote and headless environments.

- [#29](https://github.com/HerbertGao/pi-extensions/pull/29) [`8dc9a45`](https://github.com/HerbertGao/pi-extensions/commit/8dc9a45c6844bbc621009d0fa6e75392e657d887) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `remote-pi@0.7.0` with its Pi extension and agent-network skill for private, self-hosted relay use.

- Updated dependencies [[`aa7e682`](https://github.com/HerbertGao/pi-extensions/commit/aa7e68296c40b044eefd871f90c8142f0aebea02), [`32bb76c`](https://github.com/HerbertGao/pi-extensions/commit/32bb76c117971de27db9c2b521d19df3ba9ea322)]:
  - @herbertgao/pi-cc-extensions@0.8.53
  - @herbertgao/pi-subagents@0.15.3

## 2026.8.2

### Patch Changes

- [#19](https://github.com/HerbertGao/pi-extensions/pull/19) [`e81fd4f`](https://github.com/HerbertGao/pi-extensions/commit/e81fd4f8b840b6af9c7015b5629e50987820764e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Sync pi-cc-extensions with upstream 0.8.53, including modular fullscreen mouse handling, resume/reload transcript refresh, persistent thinking visibility, updated light/dark themes, and fenced-code-safe circled-number rendering.

- [#14](https://github.com/HerbertGao/pi-extensions/pull/14) [`dffaaa4`](https://github.com/HerbertGao/pi-extensions/commit/dffaaa41bd538f6399971a25890aa40c3ebde0c0) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled `pi-mcp-adapter` from 2.19.0 to 2.21.2, including its modular MCP SDK v2 runtime dependencies and `mcpScript` tool naming.

- [#15](https://github.com/HerbertGao/pi-extensions/pull/15) [`bc083d2`](https://github.com/HerbertGao/pi-extensions/commit/bc083d27c974f6b5239561dbd2295b6dd53526c0) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Skip unreadable or malformed custom agent files by default, warn when an earlier same-named definition remains active, and add opt-in strict startup validation.

- [#7](https://github.com/HerbertGao/pi-extensions/pull/7) [`5633ed2`](https://github.com/HerbertGao/pi-extensions/commit/5633ed2585f1feb06201686ae8d83793f1acca18) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Move pi-stash from `Ctrl+S` to `Alt+S` to avoid Pi's built-in `app.models.save` shortcut.

- [#18](https://github.com/HerbertGao/pi-extensions/pull/18) [`d9091c9`](https://github.com/HerbertGao/pi-extensions/commit/d9091c92a57ed3d7f4ec3b3c731215172c005b20) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Bundle `@narumitw/pi-btw` for parallel side questions, `@dietrichgebert/ponytail` for minimal coding modes and maintenance skills, and `@pi-plugins/fast-mode` for priority service-tier requests.

- [#16](https://github.com/HerbertGao/pi-extensions/pull/16) [`7637056`](https://github.com/HerbertGao/pi-extensions/commit/763705614e5c44d3f9d474f92eab15f37595426e) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Update the bundled `@czottmann/pi-automode` from 1.9.0 to 1.11.0, adding opt-in working-directory and denied-path controls, read-only classification, fast-classifier token limits, symlink/path traversal hardening, and correct `/var/home` handling while preserving the existing defaults.

- Updated dependencies [[`e81fd4f`](https://github.com/HerbertGao/pi-extensions/commit/e81fd4f8b840b6af9c7015b5629e50987820764e), [`bc083d2`](https://github.com/HerbertGao/pi-extensions/commit/bc083d27c974f6b5239561dbd2295b6dd53526c0), [`5633ed2`](https://github.com/HerbertGao/pi-extensions/commit/5633ed2585f1feb06201686ae8d83793f1acca18)]:
  - @herbertgao/pi-cc-extensions@0.8.52
  - @herbertgao/pi-subagents@0.15.2
  - @herbertgao/pi-stash@0.1.1
