---
"@herbertgao/pi-extensions": patch
---

Stop bundling `@estebanforge/pi-antigravity-bridge` and `pi-commandcode-provider` in the aggregate installer. Install them with `pi install npm:<package>` when Antigravity (`agy` on the host) or Command Code models are needed.
