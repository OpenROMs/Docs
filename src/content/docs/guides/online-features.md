---
title: RetroAchievements & Hasheous
description: Optional online lookups for achievement support and game identification — off by default.
sidebar:
  order: 6
---

OpenROM is offline by default. Three optional integrations add online lookups or
reporting; all are disabled until you enable them, and each is deliberately
narrow about what it sends.

## Privacy model

| Feature | What leaves your machine | When |
| --- | --- | --- |
| **RetroAchievements check** | The ROM hash | Only when you explicitly run a check |
| **Hasheous lookup** | The ROM's SHA-1 | Only when you pass `--identify` |
| **Update check** | Nothing about your library; a version request | Only if enabled in Settings |
| **Crash reporting (Sentry)** | OpenROM version, OS/architecture and anonymized stack trace | Only after you opt in; paths, ROM names, usernames and CLI arguments are scrubbed |

No telemetry, no analytics, no accounts, and no automatic uploads. Crash
reports are never sent unless you opt in. See the
[Security & privacy policy](../../troubleshooting/checksums/) and the upstream
[SECURITY.md](https://github.com/M5Devs/OpenROM/blob/main/SECURITY.md).

## Hashing a ROM

The hasher reads the file once, in 1 MiB chunks, and computes four digests in
that single pass — even for multi-gigabyte ISOs:

```bash
openrom --hash game.iso
openrom --json --hash game.iso
```

Output includes CRC32, MD5, SHA-1 and SHA-256. Use `--json` when feeding the
result into a script.

## Hasheous identification

[Hasheous](https://hasheous.org/) is a key-free preservation database that maps
hashes to game metadata.

```bash
openrom --json --hash game.iso --identify
```

Only the SHA-1 is sent. The response adds the matched title, platform and
database identifiers to the JSON output. The GUI shows the same result as an
illustrated card with copy buttons for each field.

This is useful when a file has a meaningless name: hash it, identify it, then
rename it with the [ROM renamer](../rom-renamer/).

## RetroAchievements

[RetroAchievements](https://retroachievements.org/) tracks achievements per ROM
revision. Only specific hashes are supported, and a ROM that has been trimmed,
headered or patched usually will not match.

Enable the check in **Settings → Online features**, sign in with a free
RetroAchievements account, and OpenROM will tell you whether the loaded ROM is
supported before you invest time converting it.

If a ROM reports as unsupported:

1. Remove any copier header — see [Compression & headers](../compression-headers/).
2. Check that you have the revision the achievement set targets.
3. Try the unmodified dump; translations and hacks change the hash.

## Crash reporting (Sentry)

Crash reporting is **off by default**. On first launch OpenROM asks once; choose
**No thanks** to keep it off, or **Enable Crash Reporting** to opt in. Change the
choice at any time under **Settings → Privacy → Send anonymous crash reports
(Sentry)**.

A report contains only the OpenROM version, OS/architecture and an anonymized
stack trace. The `before_send` hook strips file paths, ROM filenames, usernames
and command-line path arguments before the SDK sends anything. Local builds
without a compiled-in DSN never initialize Sentry and make no network calls.

## Disabling everything

Turn every integration off in **Settings → Online features** and **Settings →
Privacy**. With them off, the application makes no network requests at all. You
can also block the process at the OS firewall level; nothing in the core
workflow requires the network.
