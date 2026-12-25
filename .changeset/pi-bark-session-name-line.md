---
"@herbertgao/pi-bark": patch
---

Show the explicit session name as a `🏷` body line (capped at 32 display columns with an ellipsis) and track `rpiv:ask-user:blocked` lifecycles so needs-input alerts re-check that a prompt is still open before firing.
