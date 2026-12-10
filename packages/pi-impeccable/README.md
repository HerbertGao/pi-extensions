# @herbertgao/pi-impeccable

The [Impeccable](https://github.com/pbakaus/impeccable) design skill for [Pi](https://pi.dev/), vendored from the official `4.13.6` Pi skill payload (`skill-v4.13.6`). It provides design steering, critique, audit, and deterministic anti-pattern detection without an installer, background service, or global skill directory.

## Install

```bash
pi install npm:@herbertgao/pi-impeccable
```

Restart Pi or run `/reload`, then invoke the skill:

```text
/skill:impeccable init
/skill:impeccable critique src
/skill:impeccable audit src
/skill:impeccable polish src
```

The package does not register a separate `/impeccable` command. Pi does not install Impeccable's post-edit hooks, so detection runs only when requested.

## Engine setup

The skill's launcher downloads the pinned native engine on first use and verifies it against the bundled SHA-256 checksums. This requires network access and a writable `~/.impeccable` cache. For offline or preinstalled setups, set `IMPECCABLE_BIN` to a compatible engine binary.

Upstream `pin` and `unpin` only discover skill installations in project harness directories. They do not support this npm-loaded package; invoke commands through `/skill:impeccable` instead.

## Updates and provenance

This package vendors the official Pi payload from annotated tag [`skill-v4.13.6`](https://github.com/pbakaus/impeccable/releases/tag/skill-v4.13.6) at commit [`7575ff632afee3551a59b28d46ee08fefef07a62`](https://github.com/pbakaus/impeccable/commit/7575ff632afee3551a59b28d46ee08fefef07a62). npm publishes no gitHead for `impeccable@4.13.6`; tarball integrity is `sha512-isylnoKo0rZpTC+bpypBP8hkO1MkVa6yjO0gl0FlHv8CSc4Yx1xRRC3q8Xgr7a2oSwV4l/FXnq+JLJ52RJCPkA==`. `scripts/live-browser.js` has two local fixes on top of that release: Go still cleans edit markers on the live selection, but it no longer detaches a staged removal, so Undo and Discard can restore the hidden node. A user exit still keeps Live down for a minute, and that early return clears the live init flag so a later inject on the same page can start. The launcher pins engine `0.1.40`. Updates are reviewed and released through this repository rather than the upstream auto-updater.

## License

[Apache-2.0](LICENSE). See [NOTICE.md](NOTICE.md) for upstream third-party notices. This package is an independent distribution and is not affiliated with or endorsed by the Impeccable project.
