---
title: FAQ
description: Short answers to the questions that come up most often.
sidebar:
  order: 1
---

## Is OpenROM legal?

OpenROM is a conversion tool. It does not download, distribute or include ROMs.
Converting a dump you own is generally treated as fair use in many
jurisdictions, but the law differs by country. You are responsible for how you
use it.

## Does it delete or modify my originals?

No. Conversions write a new file. Header removal keeps a `.bak` backup and writes
the cleaned ROM to a separate file. The only operations that remove data are the
ones you explicitly ask for: `--delete-source` after compression or conversion,
and 1G1R moving duplicates into `_duplicates/`.

## Why is CHD so much smaller than the ISO?

An ISO of a CD-based game contains the raw sector layout, including error
correction data that an emulator does not need. CHD stores the useful sectors and
compresses the audio and data losslessly. The result is typically 30–50 % smaller
with intact game data.

## Can I convert back?

Almost everything is reversible:

| From | To |
| --- | --- |
| CHD | ISO or BIN/CUE |
| CSO / ZSO | ISO |
| ECM | ISO / BIN |
| RVZ / WIA / WBFS / GCZ | ISO |

## Why not convert BIN directly to ISO?

Multi-track discs (most PS1 games) keep audio in separate BIN files. A plain ISO
has no place for them, so a direct BIN → ISO conversion drops the music and sound
effects. Convert the CUE to CHD instead, or go BIN/CUE → CHD → ISO.

## Does it support 3DS, Switch or NDS?

3DS and Switch are outside the tool's scope: 3DS needs crypto-key handling and
Switch is an active console. NDS ROMs are cartridge images that do not need
conversion in the first place.

## My antivirus flagged OpenROM

It is a known false positive caused by the bundled emulation binaries. Read
[Windows Defender false positives](../defender/) for the explanation, the
detection history and the exclusion steps. Verify your download against the
[checksums](../checksums/) before doing anything else.

## My modded ISO fails to convert

Fan translations sometimes overwrite the magic bytes detection relies on. Force
the platform:

```bash
openrom --input "modded.iso" --format CHD --force-platform PS2
```

## Is there a Flatpak?

Yes. Download the `.flatpak` bundle and install it locally:

```bash
curl -L -o OpenROM.flatpak https://store.openrom.dpdns.org/dl/flatpak
flatpak install --user OpenROM.flatpak
```

## Is there an Android build?

There is an Android companion project in the
[OpenROMs organization](https://github.com/OpenROMs/Android). Android does not
run the Qt Widgets desktop build.

## Does it work on Steam Deck?

Yes. Use the AppImage or Flatpak build and follow the
[Steam Deck guide](../../project/steam-deck/).

## Can I use it without the GUI?

`openrom` is a complete headless C++17 CLI included in every release, with
standalone Core CLI archives for Windows, Linux x86_64/arm64 and macOS
arm64/x86_64. See the [CLI reference](../../cli/reference/).

## Does OpenROM phone home?

No. There is no telemetry and no analytics. The optional update check,
RetroAchievements verification, Hasheous lookup and Sentry crash reporting are
off by default and only send what they must. Crash reports are scrubbed of file
paths, ROM names, usernames and CLI arguments — see
[Online features](../../guides/online-features/).

## How do I report a security issue?

Use GitHub Security Advisories, not a public issue:
<https://github.com/M5Devs/OpenROM/security/advisories/new>. See
[Security & Privacy](../../project/security/) for the full policy.
