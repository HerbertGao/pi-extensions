---
"@herbertgao/pi-agency": patch
"@herbertgao/pi-extensions": patch
---

Stop `agency_register` text output placing `(color)` and `[tools]` directly after `subagent_type` (e.g. `subagent_type: X (slate) [none]`), which models read as part of the type name and passed verbatim to `Agent` — silently falling back to `general-purpose`, losing the registered persona and `tools: "none"` surface. Lines now emit `subagent_type="..."` with explicit `color=` / `tools=` metadata, and `promptGuidelines` / tool description state that only the quoted value belongs in `subagent_type`.
