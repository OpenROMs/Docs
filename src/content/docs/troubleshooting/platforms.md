---
title: Platform Issues
description: Fix Gatekeeper, AppImage FUSE, Flatpak sandbox, permissions and tool-discovery problems.
sidebar:
  order: 4
---

## Windows

### "Windows protected your PC"

SmartScreen blocks unsigned installers. Verify the file, then choose **More info →
Run anyway**. The full explanation is in
[Windows Defender false positives](../defender/).

### A bundled tool disappeared

Defender quarantined `chdman.exe`, `maxcso.exe` or `ecm.exe`. Add the OpenROM
folder to exclusions, restore the file from **Protection history**, then verify
its hash against the [published checksums](../checksums/).

### Conversion fails with a tool error

- Confirm the source file is not still being written by a download client.
- Check free space: a CHD job needs roughly the size of the source plus the
  output on the same volume.
- Long paths: Windows caps paths at 260 characters unless long-path support is
  enabled. Move the ROM to a shorter directory such as `C:\roms`.

### Portable build cannot find its tools

`OpenROM-GUI.exe` expects `assets/` next to it. If you moved only the `.exe`,
move the whole extracted folder instead.

## Linux

### AppImage will not start

```bash
chmod +x OpenROM.AppImage
./OpenROM.AppImage
```

If you see a FUSE error on a distribution that ships only FUSE 3 (Ubuntu 24.04 and
newer, for example), install the compatibility library:

```bash
sudo apt install libfuse2
```

Or extract and run without FUSE:

```bash
./OpenROM.AppImage --appimage-extract-and-run
```

### Flatpak cannot see my ROMs

The Flatpak sandbox only sees `$HOME` by default. Either keep your collection
under your home directory, or grant access explicitly:

```bash
flatpak override --user --filesystem=/mnt/roms io.github.M5Devs.OpenROM
```

Also note that `flatpak install` rejects remote bundle URLs. Download the bundle
first, then install the local file.

### "Permission denied" on a mounted drive

Files on NTFS or exFAT volumes often mount without the executable bit. Copy the
ROM to a native filesystem, or mount with sensible `exec` and `uid` options. This
affects running bundled tools from that volume, not OpenROM itself.

### 7Z jobs fail

No 7-Zip binary was found. Install `p7zip-full` (or `7zip`) and confirm `7z` is on
`PATH`. You can also point OpenROM at a specific binary:

```bash
export OPENROM_7Z=/usr/bin/7zz
```

### Fractional scaling looks blurry on Wayland

Qt Widgets uses the desktop scale factor. If the window looks soft at 125 % or
150 %, set an explicit scale or run under XWayland as a workaround:

```bash
QT_SCALE_FACTOR=1.25 ./OpenROM-GUI
```

## macOS

### "OpenROM is damaged and can't be opened"

Gatekeeper quarantined an unsigned app. Clear the attribute:

```bash
xattr -cr /Applications/OpenROM.app
```

Then launch it normally. If macOS still refuses, right-click the app and choose
**Open** once.

### `openrom` is not executable

Archives do not always preserve the executable bit:

```bash
chmod +x ./openrom
```

### Homebrew cask reports a checksum mismatch

The cask pins a hash per architecture. A mismatch means the download was
truncated or you are on an architecture the release does not target. Re-download,
then check the hash against the [published values](../checksums/) where
available.

## All platforms

### Wrong platform detected

Fan translations and hacks overwrite header bytes. Force the platform:

```bash
openrom --input game.iso --format CHD --force-platform PS2
```

### "Unsupported format" for a route I expect

Xbox XISO, Wii U WUA, NKit and Saturn SSP are plugin-provided. Install the
matching `.orplug` from the [Marketplace](https://store.openrom.dpdns.org/), then
check `openrom --list-formats`.

### A job finishes but the output will not boot

Usually one of:

- the source was a multi-track disc converted to ISO (audio tracks lost),
- the source was already patched,
- the emulator needs a CUE that was not copied along with the BIN.

Re-run with `--verify`, and inspect the CUE in the GUI's CUE editor.

### Where are logs?

The GUI keeps a live log per job; use **Copy log** before closing a failed job.
The CLI writes to stdout and stderr, and `--json` gives you a structured record
you can attach to a bug report.
