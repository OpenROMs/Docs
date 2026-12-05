---
title: Installation
description: Install OpenROM with Winget, Chocolatey, Homebrew, Flatpak, AppImage, or the portable ZIP.
sidebar:
  order: 2
---

Every release ships the Flutter desktop app (`OpenROM`) together with the
headless CLI (`openrom-core`). Pick the method that matches how you like to
manage software.

:::tip[Always-latest links]
The links on this page use the Marketplace's `/dl/<target>` redirects. They
resolve the newest GitHub release at request time, so they never go stale. The
same files are attached to every
[GitHub release](https://github.com/M5Devs/OpenROM/releases/latest) and mirrored
on [SourceForge](https://sourceforge.net/projects/openrom/files/latest/download).
:::

## Windows

### Winget

```powershell
winget install M5Dev.OpenROM
```

Winget installs the current release and can upgrade it later with
`winget upgrade M5Dev.OpenROM`.

### Chocolatey

```powershell
choco install openrom
```

The Chocolatey package wraps the same signed-off installer that the release
publishes.

### Setup executable

Download the installer and run it:

```text
https://openrom-store.pages.dev/dl/windows-setup
```

### Portable ZIP

No installer, no registry entries, no admin rights:

1. Download <https://openrom-store.pages.dev/dl/windows-portable>.
2. Extract the ZIP anywhere — a USB stick works.
3. Run `OpenROM.exe`.

Keep the extracted folder intact: `OpenROM.exe` loads its bundled tools and
assets from alongside itself.

:::caution[SmartScreen]
The installer and portable build are not code-signed with an EV certificate, so
Windows may show **"Windows protected your PC"**. Check the release page and the
troubleshooting notes before choosing **More info → Run anyway** — see
[Windows Defender false positives](../../troubleshooting/defender/).
:::

## Linux

### AppImage

```bash
# x86_64
curl -L -o OpenROM.AppImage https://openrom-store.pages.dev/dl/linux-appimage
chmod +x OpenROM.AppImage
./OpenROM.AppImage

# arm64 (Raspberry Pi, ARM laptops, some handhelds)
curl -L -o OpenROM-arm64.AppImage https://openrom-store.pages.dev/dl/linux-appimage-arm64
chmod +x OpenROM-arm64.AppImage
./OpenROM-arm64.AppImage
```

### Flatpak

Download the bundle first — Flatpak refuses remote bundle URLs:

```bash
curl -L -o OpenROM.flatpak https://openrom-store.pages.dev/dl/flatpak
flatpak install --user OpenROM.flatpak
flatpak run io.github.M5Devs.OpenROM
```

The bundle embeds its runtime repository, so the required
`org.freedesktop.Platform` runtime is fetched automatically on first install.

### Tarball

The release also carries a plain Linux tarball with the app and CLI binaries.
Extract it and run `./OpenROM` from the extracted directory, or copy
`openrom-core` into your `PATH` for command-line use.

## macOS

| Chip | Download |
| --- | --- |
| Apple Silicon (M1–M4) | <https://openrom-store.pages.dev/dl/macos-arm64> |
| Intel | <https://openrom-store.pages.dev/dl/macos-x86_64> |

Open the `.dmg`, drag **OpenROM** into **Applications**, then launch it.

The app is not notarised with an Apple Developer certificate. On first launch,
right-click the app and choose **Open**, or clear the quarantine flag:

```bash
xattr -cr /Applications/OpenROM.app
```

### Homebrew

```bash
brew tap OpenROMs/tap
brew install --cask openrom
```

## Verify the download

The project publishes SHA-256 checksums for every bundled third-party tool, and
the Marketplace publishes a digest for each extension and theme release. See
[Checksums & verification](../../troubleshooting/checksums/) for the exact
commands on Windows, Linux and macOS.

## Uninstall

- **Winget / Chocolatey / Homebrew**: use the matching uninstall command
  (`winget uninstall M5Dev.OpenROM`, `choco uninstall openrom`,
  `brew uninstall --cask openrom`).
- **Flatpak**: `flatpak uninstall io.github.M5Devs.OpenROM`.
- **Portable ZIP / AppImage / tarball**: delete the folder or file. Settings and
  logs live in the OS config directory and can be removed separately.
