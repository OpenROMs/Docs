---
title: Introduction
description: What OpenROM is, what it does, and how the desktop app and CLI fit together.
sidebar:
  order: 1
---

OpenROM is a free, open-source **Universal Retro Gaming Toolkit**. It replaces a
drawer full of one-off ROM utilities with a single desktop application: convert
disc images, apply translation and hack patches, compress your collection, clean
copier headers, and keep everything named consistently.

The app is local-first. Your ROMs are never uploaded, there is no telemetry, and
the optional online features (update checks, RetroAchievements and Hasheous
lookups) are off until you turn them on.

## The two halves

| Component | What it is | When to use it |
| --- | --- | --- |
| **OpenROM** | A Flutter desktop app with drag-and-drop, a job queue, live logs and themed UI. | Day-to-day work: a handful of files, previewing options, editing CUE sheets. |
| **openrom-core** | The headless CLI that powers the GUI. It ships in every release. | Scripting, batch jobs, servers, Steam Deck, and anything you want to automate. |

Both share the same conversion engine, so a job started in the GUI can be
reproduced exactly on the command line.

## Supported platforms

| Platform | Packages |
| --- | --- |
| Windows | Winget, Chocolatey, Setup `.exe`, Portable `.zip` |
| Linux (x86_64 and arm64) | AppImage, Flatpak, tarball |
| macOS (Apple Silicon and Intel) | `.dmg`, Homebrew cask |

## What's in the box

- **Conversion** for the common disc and cartridge image formats, with magic-byte
  platform detection and correct CHD CD/DVD routing.
- **Patching** across 11 patch formats, with CRC32 checks before and after.
- **Compression** to ZIP (built in) and 7Z (via a 7-Zip binary you install).
- **Collection tools**: No-Intro/Redump DAT matching, renaming, 1G1R, M3U
  playlists, BIN merging and CUE editing.
- **Auditing** for MAME and Logiqx DAT sets, including BIOS and CHD checks.
- **Dreamcast tools**: IP.BIN editor, GDI track inspector, DCP patcher.
- **Plugins and themes**: `.orplug` extensions and `.orskin` skins from the
  [Marketplace](https://openrom-store.pages.dev/).

## Where to go next

- [Install OpenROM](../installation/) on your platform.
- Run your [first conversion](../quick-start/).
- Learn the [conversion matrix and magic bytes](../../guides/format-conversion/).
- Automate a library with the [CLI reference](../../cli/reference/).
