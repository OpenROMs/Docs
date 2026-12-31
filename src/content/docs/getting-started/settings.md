---
title: Settings & Options
description: Every option in the Preferences screen, what it changes, and the safe defaults.
sidebar:
  order: 4
---

Open **Settings** from the sidebar, or the gear icon in the title bar. Options
apply to new jobs; a conversion already running keeps the settings it started
with.

## Conversion defaults

### Compression level

| Level | Speed | Output size | Use it for |
| --- | --- | --- | --- |
| Fast | Fastest | Largest | Quick tests, files you will delete |
| Normal | Balanced | Balanced | Everyday conversions |
| Max | Slowest | Smallest | Long-term archives |

Default: **Normal**. Max mainly helps CD-based systems where the audio tracks
dominate; on already-compressed data the gain is small.

### CD audio codec (CHD)

| Codec | Trade-off |
| --- | --- |
| **FLAC** (default) | Lossless audio, larger CHD |
| **Vorbis** | Smaller CHD, lossy audio |

Choose FLAC if you care about audio fidelity or might re-derive other formats
later. Vorbis is fine for space-constrained handheld setups.

### Verify after conversion

Runs `chdman verify` on each CHD the moment it is written. Default: **on**.

Verification reads the whole file again, so bulk jobs take noticeably longer.
Keep it on for archival work; disable it for throwaway test conversions.

### Output location

- **Same folder as source** — the default; keeps a converted file next to its
  original.
- **Custom directory** — pick one folder for every job, useful when you want
  converted files on a different drive.

## Interface

### Language

Twelve locales ship with the app: English, Arabic, German, Spanish, French,
Italian, Japanese, Portuguese, Russian, Turkish, Simplified Chinese and
Traditional Chinese. Changing the language applies immediately and does not
restart the app. See [Translations](../../project/translations/) if your language
is incomplete.

### Theme

- **System** — follows the OS light/dark preference.
- **Light** / **Dark** — fixed.
- **Custom themes** — import or export an `.orskin` v2 bundle. See
  [Themes](../../ecosystem/themes/).

## Tools

Tool paths let you override the bundled binaries. Leave a field blank to use the
copy shipped in `assets/`.

Override when:

- you need a newer `chdman`, `maxcso`, `nodtool` or `xdelta3`,
- the bundled binary will not run on your distribution,
- you keep tools in a system location managed by a package manager.

Pointing at incompatible builds is the usual cause of "unknown option" errors
from a tool; clear the field to fall back to the bundled version.

## Privacy and online features (opt-in)

Everything here is **off by default**. Nothing is uploaded until you enable it.

| Feature | What leaves your machine |
| --- | --- |
| RetroAchievements | Your username and API key, plus the game hash for lookups |
| Hasheous | The ROM's SHA-1, to identify the game |
| Sentry crash reporting | OpenROM version, OS/architecture and an anonymized stack trace; paths, ROM names, usernames and CLI arguments are scrubbed |

The first-launch consent dialog and **Settings → Privacy → Send anonymous crash
reports (Sentry)** control crash reporting. See [Security & Privacy](../../project/security/)
for the full policy and [RetroAchievements & Hasheous](../../guides/online-features/)
for the exact request flow and how to revoke access.

## Updates

The app checks for a new release on startup and shows a banner when one exists.
It does not download or install anything on its own; use the
[download page](https://store.openrom.dpdns.org/download) or your package manager.

## Logs

| Platform | Location |
| --- | --- |
| Windows | `%APPDATA%\OpenROM\logs\` |
| Linux | `~/.config/OpenROM/logs/` |
| macOS | `~/Library/Application Support/OpenROM/logs/` |

The newest file is written per launch. When reporting a bug, attach the log from
the session that failed rather than a later one.
