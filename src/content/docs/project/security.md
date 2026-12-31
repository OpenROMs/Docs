---
title: Security & Privacy
description: How OpenROM handles local data, optional online features, crash reports and vulnerability reports.
sidebar:
  order: 4
---

OpenROM is a local desktop application. This page summarises the security and
privacy policy that ships with the app. The canonical version is
[`SECURITY.md`](https://github.com/M5Devs/OpenROM/blob/main/SECURITY.md); this
page mirrors its privacy, network and reporting sections for the documentation
site.

## Privacy by default

Nothing is collected by default. OpenROM does not transmit or store personal
data unless you explicitly enable an optional online feature.

| What | Where | Why |
| --- | --- | --- |
| Application settings | OS config directory | Save your preferences |
| Conversion logs | OS config directory `logs/` | Debug and audit trail |

Config directories:

- Windows: `%APPDATA%\OpenROM\`
- macOS: `~/Library/Application Support/OpenROM/`
- Linux: `~/.config/OpenROM/`

You can delete these files at any time.

## Your ROM files

- ROMs are processed entirely on your machine.
- Files are never uploaded, scanned externally or shared.
- Temporary files are deleted after each job.

## Network access

OpenROM makes no network requests by default. Every online feature is disabled
until you opt in:

| Feature | What leaves your machine | When |
| --- | --- | --- |
| Update check | A version request; nothing about your library | Only if enabled in Settings |
| RetroAchievements | Your username and API key, plus the game hash | Only when you run a check |
| Hasheous | The ROM's SHA-1 | Only when you run a lookup |
| Crash reporting (Sentry) | OpenROM version, OS/architecture and an anonymized stack trace | Only after you enable it |

There is no telemetry, no analytics and no cloud sync.

## Crash reporting (Sentry)

Crash reporting is **off by default**. On first launch OpenROM asks once. The
answer is stored in `config.json`:

- `crash_reporting_asked` — whether the consent dialog has been shown.
- `crash_reporting_enabled` — whether reporting is enabled. Default: `false`.

Change the choice at any time under **Settings → Privacy → Send anonymous crash
reports (Sentry)**.

A report contains only:

- the OpenROM version;
- the operating system and CPU architecture;
- anonymized stack traces.

A `before_send` hook removes file paths, ROM filenames, usernames and
command-line arguments before anything leaves your machine. The `user`,
`request`, `breadcrumbs`, `extra`, `tags`, `modules` and `debug_meta` sections
are dropped entirely. Local builds without a compiled-in DSN never initialize
the SDK and make zero network calls.

## Reporting a vulnerability

Do not open a public GitHub issue for a security vulnerability. Use GitHub
Security Advisories:

<https://github.com/M5Devs/OpenROM/security/advisories/new>

We aim to respond within 72 hours and release a fix as soon as possible.

## Bundled tools

Every bundled tool is open source and verifiable. Checksums and source links
live in [`SECURITY.md`](https://github.com/M5Devs/OpenROM/blob/main/SECURITY.md)
and on the [Checksums & Verification](../../troubleshooting/checksums/) page.
Each tool's licence is installed alongside the app under `licenses/`.

## Licence

The OpenROM application and `openrom` CLI are licensed under GPL-3.0-or-later.
See [Licensing](../licensing/) for the documentation and bundled-tool licences.
