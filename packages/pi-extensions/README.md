# @herbertgao/pi-extensions

Aggregate installer for HerbertGao-maintained Pi extensions and pinned upstream companions.

## Install

```bash
pi install npm:@herbertgao/pi-extensions
```

Requires Node.js 22.19.0 or newer and Pi 1.5.0 or newer.

## Native MCP

MCP is provided by Pi 0.99.0+, not by a bundled extension. Configure servers in `~/.pi/agent/mcp.json` and use `/mcp` to manage them. Older Pi versions need an upgrade to retain MCP support.

When migrating from `pi-mcp-adapter`, remove any standalone adapter install as well. Native MCP uses `exposure: "direct"` instead of `directTools: true`; tools default to `codemode` exposure. Adapter-only settings such as `lifecycle`, `mcpFooterStatus`, and `showStatusIcon` are not native settings. OAuth servers may require signing in again with `pi mcp login <server>`. See Pi's [MCP documentation](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/mcp.md).

## Bundled extensions

The package bundles 7 active `@herbertgao/*` child packages—`pi-agency`, `pi-bark`, `pi-cc-extensions`, `pi-impeccable`, `pi-inline-skill-commands`, `pi-subagents`, and `sol-pi`—plus the following upstream packages under their original names:

- `@estebanforge/pi-antigravity-bridge@1.21.3`
- `pi-commandcode-provider@0.8.9`
- `@dietrichgebert/ponytail@5.3.3`
- `@juicesharp/rpiv-ask-user-question@2.16.0`
- `@narumitw/pi-caffeinate@0.49.20`
- `@tifan/pi-copy-response@0.2.7`
- `@tifan/pi-handoff@2.2.2`
- `@tifan/pi-mermaid-open@0.2.2`
- `@tifan/pi-recap@0.4.8`
- `@tifan/pi-rename@0.6.0`
- `@tintinweb/pi-tasks@0.9.1`
- `pi-next-cue@1.0.8`
- `pi-web-access@0.48.0`

Pi loads their extensions and skills through `node_modules/` paths inside one package root. The upstream companions are pinned and bundled, not forked or renamed.

The locally customized CC package follows upstream `pi-cc-extensions@1.0.25`; SoL-Pi follows its complete main baseline `e1a586af` with Pi 1.x/codemode compatibility updates through `21956803`. Local behavior not already covered upstream is retained. SoL-Pi's `update_plan` now follows upstream's model-only contract: invoke it directly, not inside codemode scripts. Action Fusion and ccstyle write rich diffs coexist without disabling either feature. All four SoL-Pi features remain opt-in; its new non-persistent-session evidence archives remain on disk for consumers and require host or caller cleanup.

`@estebanforge/pi-antigravity-bridge@1.21.3` registers the `antigravity` provider for Gemini models in `/model` (`antigravity/*`). It shells out to the official `agy` CLI: default engine `agy acp` (ACP), with stream-json as fallback. Install and sign in to `agy` on the host before using the provider; the aggregate does not bundle or invoke Google OAuth directly. Configure runtime with `/agy` (engine, bridge tools, permissions, model, thinking). `1.20.0` makes ACP digest max chars configurable and detects login failures that read zero credentials; it invalidates diverged or prefix-trimmed sync continuations instead of checkpointing stale conversation state. `1.20.1` hides Windows `conhost` windows on remaining child-process spawns. `1.20.2` orders ACP `sync` handoff prompts so the live user request precedes large history replay, and treats quota/auth notices after thinking or tool activity as retryable or fail-fast errors instead of successful replies. `1.21.0` delivers mid-session pi system-prompt updates into ACP once per change. `1.21.1` stops spurious background-task wakes on sync `run_command` and reload/resume. `1.21.2` embeds the live bridge codemode catalog description in lean-agent bodies instead of a stale builtin list. `1.21.3` stops codemode system-prompt notes from inventing hard-coded pi tool names and points scripts at the live ALL_TOOLS discovery surface instead. Web search and fetch are not bundled like the retired unofficial provider; use `pi-web-access` or enable the bridge's opt-in web tools. Ask `2.16.0` lets other extensions in the same process answer or cancel TUI questionnaires through its event channel, without sender authentication. Its notes shortcut defaults to `n` and can be a single non-Latin character; reserved navigation keys stay on `n`. Web Access `0.45.0` keeps direct tool exposure and `toolActivation: auto` by default. Linkup, DeepSeek search and fetch, provider gateways, `toolActivation: "none"`, deferred exposure, GCE ADC, field extraction, 9router, and plain HTTP gateway URLs require explicit configuration. Web Access `0.48.0` adds SpecStream, Autom, and cloro as explicit-only search providers. A search timeout is a network failure, so a route that falls back on network continues. DuckDuckGo searches in one process start at least 10 seconds apart, at most 10 in any 10 minutes, and a slot more than 20 seconds away fails at once. Web Access `0.47.0` adds Sofya and Outcrawl as explicit-only search providers. `lockProxy: true` rejects a tool-call proxy that differs from the configured proxy, including a direct connection. A GitHub repository README is returned up to 100K characters, and a clone with no `githubClone.clonePath` goes under the OS temp directory.

Ponytail `5.3.2` updates the Pi skill guidance, including how to turn it off. Its Pi extension entry is unchanged; the new Claude Code band/board hooks are not registered by this aggregate.

Impeccable `4.13.2` is vendored as `@herbertgao/pi-impeccable` and loaded with `/skill:impeccable`. Its native engine downloads to `~/.impeccable` on first use after SHA-256 verification; set `IMPECCABLE_BIN` for offline or preinstalled setups. The launcher pins engine 0.1.36 and skips a sibling engine binary that reports a different version. Saved critique and audit reports write metadata through separate temp files so page text never enters shell commands, and critiques can compare findings against the last saved snapshot. A GitHub HTTP 5xx during that download says the outage is on GitHub's side. Context loads a long DESIGN.md as a map, and the first launcher failure is not retried. `/impeccable foundations` walks a product-foundations checklist. A critique's design-review rubric is `reference/critique-rubric.md`, and a new surface reads `reference/new-work-world.md` or `reference/new-work-comp.md` when that part applies. Go leaves a staged removal in the page so Undo and Discard can restore it. A user exit stays down for a minute and clears the live init flag, so a later inject on the same page can start Live. The missing-PRODUCT.md notice shows once, and hovering the live bar no longer widens it. The package does not install automatic post-edit hooks, and upstream `pin`/`unpin` do not discover npm-loaded skills.

### Agency Agents

`@herbertgao/pi-agency` adds `agency_search` and `agency_dispatch` for the [Agency Agents](https://github.com/msitarzewski/agency-agents) catalog cloned at `~/.agency-agents`. Search returns ranked persona cards instead of catalog listings. Dispatch fills persona bodies into subagent prompts outside the main context, runs them as parallel foreground `Agent` calls, and reports each sent prompt's SHA-256. Installing the aggregate does not clone the catalog; see the [package README](../pi-agency/README.md).

### Bark notifications

`@herbertgao/pi-bark` sends localized Bark pushes when a user-facing Pi run fully settles or `@juicesharp/rpiv-ask-user-question` needs an answer. Notifications include emoji-labeled machine/path metadata and support the bundled official Pi badge through Bark's `icon` parameter. Configure it in `$PI_CODING_AGENT_DIR/bark.json` (normally `~/.pi/agent/bark.json`); see the [package README](../pi-bark/README.md). Without a valid endpoint it stays inactive.

`@herbertgao/pi-inline-skill-commands` completes and expands Pi's native `/skill:<name>` commands inside a larger prompt. At token boundaries the dropdown lists only skills and completion keeps the surrounding text. Submission renders the same collapsed skill block a start-of-prompt command produces and keeps your sentence, command included, beneath it. Commands at the start of the prompt stay native, ordinary commands such as `/model` remain start-only, and no `/<name>` aliases are added, so skill entries are not duplicated. It uses `CustomEditor`'s private autocomplete trigger to fire on `/`; see the [package README](../pi-inline-skill-commands/README.md).

`@narumitw/pi-caffeinate@0.49.20` uses the host platform's sleep inhibitor during each Pi agent run. On macOS, `/caffeinate sleep` keeps the system awake while allowing the display to sleep; `/caffeinate display` also keeps the display awake. It releases the inhibitor when the run or session ends. Its D-Bus dependency remains on the normal socket transport under Node; Bun on Linux/macOS can use FFI and an in-process reader thread for Unix file-descriptor transport, and that thread can be unreferenced so the connection need not keep the process alive. It falls back when FFI is unavailable. No daemon or build step is added. The published extension source is unchanged from 0.49.15 aside from the manifest. It declares `@narumitw/pi-tui-kit@^0.75.0` and `dbus-native@^0.16.3`.

`clef` asks Cloudflare Clef-flash an on-demand yes/no, choice, or score and prints the questions and answers in the transcript, plus a one-line notice. It is not a permission gate.

`@herbertgao/sol-pi` adds opt-in Action Fusion, ObservationPack, Evidence-Preserving Reducer, and Online Context Compact; see its [configuration guide](../sol-pi/docs/configuration.md). `pi-web-access@0.48.0` provides configurable web search and fetch tools; its `toolActivation` defaults to `auto`, choosing eager or dynamic tool activation per model. `toolActivation: "none"` stays opt-in and still requires deferred exposure. Field extraction, 9router, empty or off-topic search fallback, and plain HTTP gateway URLs stay off unless configured. An unknown tool-call provider name fails instead of selecting a provider automatically, and DuckDuckGo searches stay spaced apart after a bot check. It adds structured search/fetch data for codemode and an optional, manually started `pi-web-access-mcp` stdio CLI; installing the aggregate does not start that server. Degoog, Keenable, Ceramic, Linkup, DeepSeek fetch, Cloudflare search, SearchApi, Outcrawl, Sofya, cloro, Autom, SpecStream, and Tabstack are explicit-only, excluded from automatic and `all` selection. DuckDuckGo searches in one process start at least 10 seconds apart and at most 10 in any 10 minutes. `lockProxy: true` rejects a tool-call proxy other than the configured one. A GitHub repository README is returned up to 100K characters, and a clone with no `githubClone.clonePath` goes under the OS temp directory. Optional `fetchContent.curl` and Exa/Tabstack fetch routing stay off unless configured. Provider gateway base URLs are opt-in and are not configured by the aggregate. OpenAI search now defaults to `gpt-6-luna`, results and clone cleanup are scoped per extension instance, and the promoted `@modelcontextprotocol/sdk@^1.32.1` moves the bundle off GHSA-6qxp-vccf-f47h. Perplexity search now uses the Search API's ranked pages and snippets rather than a Sonar-generated answer; requests requiring prose still use Sonar. The packed aggregate removes upstream `pi-web-access` marketing files (`pi-web-fetch-demo.mp4`, `banner.png`) during `prepack`; search and fetch behavior is unchanged.

`pi-lens`, `pi-provider-qoder`, `@narumitw/pi-btw`, `@pi-plugins/fast-mode`, and `pi-typesafe` are no longer bundled. Install them with `pi install npm:<package>` when needed. `pi-stash` is also no longer bundled; prior `@herbertgao/pi-stash` releases remain on npm but are not maintained here. `@tifan/pi-preferred-thinking` is no longer bundled. Per-model thinking levels come from Pi. Deprecated `@tifan/pi-titlebar-spinner` is no longer bundled; Rename remains the single owner of Herdr tab naming. `@tifan/pi-handoff` imports `@tifan/pi-rename/naming` when it generates a session name, so Rename stays installed and its `/rename` command stays registered.

### Next-cue suggestions

`pi-next-cue@1.0.8` predicts a short next prompt after each completed agent turn. Its peer dependency is Pi `>=1.2.0`. In the empty editor, `Tab` fills the suggestion and `Enter` sends it. Each settled turn can make one extra model request using recent conversation text, recent tool names/results, and the configured active or explicitly selected model. It is TUI-only and wraps the prompt editor, so do not enable another custom-editor extension that also owns the editor slot.

### Task lists

`@tintinweb/pi-tasks@0.9.1` adds Claude Code-style task tracking: `TaskCreate`, `TaskList`, `TaskGet`, `TaskUpdate`, `TaskOutput`, `TaskStop`, `TaskExecute`, and `/tasks`. The list is a TUI widget above the editor (`setWidget("tasks", …, { placement: "aboveEditor" })`). It does not call `setEditorComponent` or `setStatus`, so it does not take the prompt editor that `pi-next-cue` wraps and it does not write the pi-cc footer.

Pi stacks widgets by key. While tasks are visible, three other above-editor widgets can show at the same time: `pi-next-cue`'s one-line `hint` (default placement is above the editor), `@herbertgao/pi-subagents`' `agents` list, and pi-cc's empty `compact-thinking-render-loop` hook. The subagents fleet bar stays below the editor. None of these replace the `tasks` widget.

`TaskExecute` needs `@herbertgao/pi-subagents` loaded in the same session. It does not import `@tintinweb/pi-subagents`. It uses the in-process bus (`subagents:rpc:ping`, `spawn`, `stop`, and `consume`) and enables execution only when that bus answers protocol version 2, which this aggregate's subagents fork does. The other task tools, the widget, and `/tasks` work without it. If subagents is missing or the protocol diverges, the tool text still names `@tintinweb/pi-subagents`; that string is upstream copy and is not shown when protocol v2 matches. Peers are `typebox` `*`, `@earendil-works/pi-coding-agent` `>=0.80.5`, and `@earendil-works/pi-tui` `>=0.80.5`, satisfied by the Pi 1.5.0 host. No extra runtime dependency is promoted.

### Command Code

`pi-commandcode-provider@0.8.9` adds the `commandcode` model provider. It does not register its own `/login` command. Pi's `/login` lists it with the other bundled subscription provider (`antigravity`). Choose **Use a subscription**, then **Command Code**. Press Enter for browser login, type `key` to paste an API key, or paste the key directly. `COMMAND_CODE_API_KEY` signs the provider in at startup. Existing keys in `~/.commandcode/auth.json` are also read. Credentials Pi stores for this provider live under the `commandcode` entry in the host auth file. The reader does not take `antigravity` credentials.

`/commandcode-quota` shows account usage. `/commandcode-refresh` reloads the model catalog, and `/commandcode-status` shows redacted discovery diagnostics: URL userinfo, query strings, and fragments are removed before the shared credential redactor runs. `/commandcode-endpoint` stores a per-model Provider API route, and `/commandcode-diagnostics` prints a content-free report. Inference stays on the Provider API. A `403 upgrade_required` response stops with that requirement and does not retry the retired `/alpha/generate` transport. `COMMANDCODE_TASTE_LEARNING` is no longer read. During a DeepSeek V4 peak window, context-tier rates are doubled together with the base rates, and the host receives its own mutable copy. `/commandcode-refresh` resets the transport probe. On first start without a cache, model discovery waits for `https://api.commandcode.ai/provider/v1/models` and still loads if that request fails. The static capability snapshot is `command-code@1.94.0`. Verified display pricing now covers all 108 models advertised at release, including Ergo 1.0, Step 5, GLM-5.4, and MiniMax M4. GLM-5.4 and Ergo 1.0 gain image input, reasoning controls, and explicit output limits; Step 5 replaces Step 5 Preview. Reviewed per-million display prices stay `claude-fable-5-2` at $8.00 input / $40.00 output / $0.20 cache read / $10.00 cache write, `google/gemini-4-carbon` at $2.00 / $10.00 / $0.10 with no cache-write charge, and `meta/muse-ember` at $0.10 / $0.50 / $0.004 with no cache-write charge. `Qwen/Qwen4-Max` is $1.50 / $4.50 / $0.075 / $1.875, and `tencent/hy4-flash` is $0.07 / $0.281 / $0.003 with no cache-write charge. `recursive/flint-v1.0:free` is zero while that free tier lasts. Fable, Carbon, Muse, Inkling 2 Small Free, Qwen4 Max, and Hy4 Flash accept image input and a selectable reasoning effort. Flint is text-only reasoning with no selectable effort. Inkling 2 Small's output limit is 131,072 tokens. Costs shown in Pi remain estimates based on public rates. Refresh checks the stored key with `whoami` before returning it. A 401 fails that refresh with `401 invalid_token` and does not hand the key back. A network error or HTTP 5xx fails the refresh without that message. Responses requests for `zai-org/GLM-5.3` tag untyped system, developer, and user items as `type: "message"` and drop a reasoning block that is only `effort: "none"`. When that model returns its chain of thought only as plaintext `encrypted_content` on a completed reasoning item, the stream shows that text. A canonical summary or an earlier reasoning delta is left alone. Other models keep `encrypted_content` invisible. `mistral/mistral-large-4` drops that same inert block and leaves item types unchanged. Every other model keeps the host body. A reasoning effort other than `none` is left in place. The retired `stealth/crouton-alpha` and `reflection/beam:free` prices and capability flags are gone, so a listing without a price is unknown. TypeSafe's Command Code judge backend stays opt-in and uses that backend's own key. This aggregate does not also bundle `pi-login-manager` or `@iaziz786/pi-cmd-login`.

### Footer

The configurable status bar is provided by `@herbertgao/pi-cc-extensions` and enabled by default (`/ccstyle` → Footer page: chips, lines, ordering, plain-text icons). `pi-footer` is no longer bundled. If `pi-footer` was installed separately, remove it so only one footer extension owns the status bar; a leftover `$PI_CODING_AGENT_DIR/extensions/pi-footer.json` can be deleted.

Pi 0.85.1 or newer should use native `fullscreen` TUI mode.

See the [repository README](https://github.com/HerbertGao/pi-extensions#readme) for the complete package list and provenance.

## License

[MIT](LICENSE). Bundled upstream notices are included in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
