---
title: Installation
description: Install OpenROM with Winget, Chocolatey, Homebrew, Flatpak, AppImage, or the portable ZIP.
sidebar:
  order: 2
---

Every release ships the Qt Widgets desktop app (`OpenROM-GUI`) together with
the headless CLI (`openrom`) and the five platform Core CLI archives. Windows
builds also include an unsigned MSIX package for Microsoft Store submission.
Pick the method that matches how you like to manage software.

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

The Chocolatey package wraps the same NSIS installer that the release
publishes.

### Microsoft Store MSIX

The release carries an unsigned `OpenROM-v5.2.0-x64.msix` package:

```text
https://store.openrom.dpdns.org/dl/windows-msix
```

Upload it through Partner Center to have Microsoft sign and publish it for the
Store. MSIX targets Windows 10 1809 or newer; Windows 7 SP1, 8.1 and Windows 10
builds before 1809 should use the Setup executable or Portable ZIP. For direct
installation, Windows only installs an MSIX that is signed or sideloaded with
developer mode enabled.

### Setup executable

Download the installer and run it:

```text
https://store.openrom.dpdns.org/dl/windows-setup
```

### Portable ZIP

No installer, no registry entries, no admin rights:

1. Download <https://store.openrom.dpdns.org/dl/windows-portable>.
2. Extract the ZIP anywhere — a USB stick works.
3. Run `OpenROM-GUI.exe`.

Keep the extracted folder intact: `OpenROM-GUI.exe` loads its bundled tools and
assets from alongside itself.

### Windows Core CLI

The standalone CLI archive contains `openrom.exe` and no Qt runtime:

```text
https://store.openrom.dpdns.org/dl/windows-core
```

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
curl -L -o OpenROM.AppImage https://store.openrom.dpdns.org/dl/linux-appimage
chmod +x OpenROM.AppImage
./OpenROM.AppImage

# arm64 (Raspberry Pi, ARM laptops, some handhelds)
curl -L -o OpenROM-arm64.AppImage https://store.openrom.dpdns.org/dl/linux-appimage-arm64
chmod +x OpenROM-arm64.AppImage
./OpenROM-arm64.AppImage
```

### Flatpak

Download the bundle first — Flatpak refuses remote bundle URLs:

```bash
curl -L -o OpenROM.flatpak https://store.openrom.dpdns.org/dl/flatpak
flatpak install --user OpenROM.flatpak
flatpak run io.github.M5Devs.OpenROM
```

The bundle embeds its runtime repository, so the required
`org.kde.Platform` runtime is fetched automatically on first install.

### Core CLI archive

The release also carries a standalone `openrom` CLI archive for x86_64 and
arm64 with no Qt runtime:

```bash
# x86_64
curl -L -o OpenROM-Core.zip https://store.openrom.dpdns.org/dl/linux-core
unzip OpenROM-Core.zip -d openrom-cli
./openrom-cli/openrom --help

# arm64
curl -L -o OpenROM-Core-arm64.zip https://store.openrom.dpdns.org/dl/linux-core-arm64
unzip OpenROM-Core-arm64.zip -d openrom-cli-arm64
./openrom-cli-arm64/openrom --help
```

## macOS

| Chip | Download |
| --- | --- |
| Apple Silicon (M1–M4) | <https://store.openrom.dpdns.org/dl/macos-arm64> |
| Intel | <https://store.openrom.dpdns.org/dl/macos-x86_64> |

Open the `.dmg`, drag **OpenROM** into **Applications**, then launch it.

### macOS Core CLI

Standalone `openrom` archives are available for both architectures:

| Chip | Download |
| --- | --- |
| Apple Silicon | <https://store.openrom.dpdns.org/dl/macos-core-arm64> |
| Intel | <https://store.openrom.dpdns.org/dl/macos-core-x86_64> |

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
- **Portable ZIP / AppImage / Core CLI archive**: delete the folder or file.
  Settings and logs live in the OS config directory and can be removed separately.
