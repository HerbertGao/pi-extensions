# @herbertgao/pi-agency

## 0.1.6

### Patch Changes

- [#512](https://github.com/HerbertGao/pi-extensions/pull/512) [`c80ada9`](https://github.com/HerbertGao/pi-extensions/commit/c80ada9a8bff68585a67dbe8d56feb5fd5d8dba4) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Stop `agency_register` text output placing `(color)` and `[tools]` directly after `subagent_type` (e.g. `subagent_type: X (slate) [none]`), which models read as part of the type name and passed verbatim to `Agent` — silently falling back to `general-purpose`, losing the registered persona and `tools: "none"` surface. Lines now emit `subagent_type="..."` with explicit `color=` / `tools=` metadata, and `promptGuidelines` / tool description state that only the quoted value belongs in `subagent_type`.

## 0.1.5

### Patch Changes

- [#424](https://github.com/HerbertGao/pi-extensions/pull/424) [`8fd29b1`](https://github.com/HerbertGao/pi-extensions/commit/8fd29b177afdf2a8ead04821142881cf08731f1a) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Give registered personas the tools their job needs. `agency_register` and `subagents:rpc:register-agents` now accept `tools: "all" | "builtin" | "none"` plus an optional `extensions` allowlist, defaulting to `"all"` — a seated persona inherits the session's extensions and skills the way `general-purpose` does, so a research expert keeps `web_search`, `fetch_content`, and MCP instead of silently degrading to `bash` and `curl`. `tools: "none"` still gives advisory seats a structurally empty tool surface, and `extensions: ["pi-web-access"]` narrows the inherited set.

## 0.1.4

### Patch Changes

- [#397](https://github.com/HerbertGao/pi-extensions/pull/397) [`42647d1`](https://github.com/HerbertGao/pi-extensions/commit/42647d16b171f766da6135fc937bd087e005a161) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Label an `Agent` run by identity: a registered type (Code Reviewer) keeps its type name while a named generic run shows its own `name`, in both the ccstyle transcript row and the pi-subagents badges. The `name` parameter accepts any characters — labels show it as given, `@handles` are slugged. `agency_register` seats catalog personas as session-scoped agent types over the new `subagents:rpc:register-agents` bus channels: the persona body becomes the system prompt, the card name and color become the label and badge, and the types vanish at the next session start without ever shadowing file-loaded agents.

## 0.1.3

### Patch Changes

- [#346](https://github.com/HerbertGao/pi-extensions/pull/346) [`641894f`](https://github.com/HerbertGao/pi-extensions/commit/641894ff5dc34a38ab41905f27a3077cc865ab91) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Document Pi 1.5.0 as the tested host and publish each package changelog so Pi can show Extension Updates after an update. Agency tools and clef keep the same TypeBox schemas, built from typebox because Pi 1.5 no longer re-exports Type. Peer ranges stay open. The BTW fullscreen handoff resolves `@narumitw/pi-tui-kit@0.68.1` inside the existing `^0.68.0` range.

## 0.1.2

### Patch Changes

- [#306](https://github.com/HerbertGao/pi-extensions/pull/306) [`935acc3`](https://github.com/HerbertGao/pi-extensions/commit/935acc38af54c76b6924bb48a0b09d2c59e4997f) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Label a run with its own `name` in the agent widget, the expanded agent block, the fleet list, the conversation header, and the Agent tool row, keeping its type's badge color. `agency_dispatch` now reports per-run duration, tool uses, and tokens in both its text and its structured result, and reports none of them for a run handed off to the background.

## 0.1.1

### Patch Changes

- [#287](https://github.com/HerbertGao/pi-extensions/pull/287) [`3a0deb9`](https://github.com/HerbertGao/pi-extensions/commit/3a0deb96297aa6da94fe40724a3945ef16c34497) Thanks [@HerbertGao](https://github.com/HerbertGao)! - Stop bundling resume-from and lower the Node engines floor to `>=22.19.0`, matching Pi. Node 24 was copied from resume-from's engines field; these packages do not use a Node 24-only API. Pi's bundled Node 22 can install the current release instead of silently selecting an older one.
