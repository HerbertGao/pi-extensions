---
"@herbertgao/pi-cc-extensions": patch
---

Replay onto upstream pi-cc-extensions 1.0.28: settled codemode and ask_user_question collapsed output is cached for smoother rendering, and compact mode defers lazy-container child reads to avoid Pi-Bolt re-entry stack overflows, while keeping local mouse policy and write-diff cooperation.
