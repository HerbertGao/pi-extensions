---
"@herbertgao/pi-cc-extensions": patch
"@herbertgao/pi-extensions": patch
---

Fix ccstyle expanded group rows stacking spinners (`├ ⠋ ⠋` and an extra `⠏` on Agent's running stats line) by stripping braille/`⚠` icons from child title lines and replacing the leading spinner on pi-subagents' running status line with a space. Uncolored Agent types (`general-purpose`, etc.) now render pi-subagents' plain label (`Agent`, run `name`, or `displayName`) instead of raw `Subagent general-purpose` text, while types with a configured `color` keep their background badge.
