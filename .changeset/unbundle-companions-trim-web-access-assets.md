---
"@herbertgao/pi-extensions": patch
---

Stop bundling pi-lens, pi-provider-qoder, @narumitw/pi-btw, @pi-plugins/fast-mode, and pi-typesafe in the aggregate installer. Install them with `pi install npm:<package>` when needed. Strip bundled pi-web-access marketing assets (demo video and banner image) during pack so search and fetch stay available with a smaller tarball.
