---
title: Quick Start
description: Convert your first ROM in under a minute with the desktop app or the CLI.
sidebar:
  order: 3
---

This page walks through one conversion in the GUI and then shows the same job in
the CLI.

## In the desktop app

1. **Drop a file.** Drag an ISO, BIN, CUE, GDI, CHD, CSO, ZSO, ECM or IMG onto
   the drop zone. You can also click it to browse.
2. **Check the detection.** OpenROM reads the file's magic bytes and shows the
   platform it found — for example *PlayStation 2* or *GameCube*. If a modified
   image is misdetected, use **Force platform**.
3. **Pick an output format.** The right-hand panel only offers formats that make
   sense for the detected platform.
4. **Convert.** The live log shows the underlying tool's output. A CHD job can
   be verified automatically with `chdman verify`.
5. **Find the result.** By default the output is written next to the source file.
   Change the destination in **Settings → Output folder**.

:::note[Originals are never modified]
Conversions write a new file. The only destructive-looking operation — header
removal — keeps a `.bak` backup and writes the cleaned ROM to a separate file.
:::

## The same job in the CLI

```bash
openrom-core --input "Cool Game.iso" --format CHD --verify
```

Batch the whole folder instead:

```bash
openrom-core --folder /roms/ps2 --format CHD --compression Max --verify
```

Detect a file without converting it:

```bash
openrom-core --detect "Cool Game.iso"
```

## Choosing a format

| Your goal | Use |
| --- | --- |
| Save space, keep lossless quality | CHD |
| PSP / PS Vita (Adrenaline-safe) | ZSO or CSO with 2048-byte blocks |
| GameCube / Wii, Dolphin-native | RVZ |
| Archive a cartridge collection | ZIP or 7Z |
| Xbox | XISO (`.orplug` extension) |
| Wii U | WUA (`.orplug` extension) |

The full compatibility table lives in
[Formats & magic bytes](../../guides/format-conversion/).

## Next steps

- [Patching a ROM](../../guides/patching/)
- [Cleaning up a collection with 1G1R](../../guides/watch-folder-1g1r/)
- [Auditing a MAME set](../../guides/mame-auditor/)
