---
title: RetroAchievements & Hasheous
description: Optional online lookups for achievement support and game identification — off by default.
sidebar:
  order: 6
---

OpenROM is offline by default. Two optional integrations add online lookups; both
are disabled until you enable them, and both are deliberately narrow about what
they send.

## Privacy model

| Feature | What leaves your machine | When |
| --- | --- | --- |
| **RetroAchievements check** | The ROM hash | Only when you explicitly run a check |
| **Hasheous lookup** | The ROM's SHA-1 | Only when you pass `--identify` |
| **Update check** | Nothing about your library; a version request | Only if enabled in Settings |

No telemetry, no analytics, no accounts, and no automatic uploads. See the
[Security & privacy policy](../../troubleshooting/checksums/) and the upstream
[SECURITY.md](https://github.com/M5Devs/OpenROM/blob/main/SECURITY.md).

## Hashing a ROM

The hasher reads the file once, in 1 MiB chunks, and computes four digests in
that single pass — even for multi-gigabyte ISOs:

```bash
openrom-core --hash game.iso
openrom-core --json --hash game.iso
```

Output includes CRC32, MD5, SHA-1 and SHA-256. Use `--json` when feeding the
result into a script.

## Hasheous identification

[Hasheous](https://hasheous.org/) is a key-free preservation database that maps
hashes to game metadata.

```bash
openrom-core --json --hash game.iso --identify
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

## Disabling everything

Turn both integrations off in **Settings → Online features**. With them off, the
application makes no network requests at all. You can also block the process at
the OS firewall level; nothing in the core workflow requires the network.
