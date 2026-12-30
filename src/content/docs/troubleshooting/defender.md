---
title: Windows Defender False Positives
description: Why Windows flags OpenROM, what the detection history looks like, and how to install safely.
sidebar:
  order: 2
---

If Windows Defender, SmartScreen or a third-party antivirus flags an OpenROM
download, you are almost certainly looking at a heuristic false positive. This
page explains why it happens and how to proceed safely.

## Why it happens

OpenROM bundles open-source command-line tools — `chdman`, `maxcso`, `ecm`,
`nodtool` and `xdelta3` — as native executables inside the release archive.
Heuristic engines flag that pattern for three reasons:

| Heuristic | What triggers it |
| --- | --- |
| **Spreader** | A ZIP containing several executables |
| **`ml.score`** | Compression code using SIMD / AVX2 instructions |
| **`sets-process-name`** | A program that launches child processes |

All three describe normal emulation tooling. None of them indicates malware.

## Detection history

| Release line | VirusTotal score | Cause |
| --- | --- | --- |
| v2.6.0 (PyInstaller) | 27 / 67 | PyInstaller onefile heuristic |
| v2.6.1 (Nuitka) | 14 / 67 | Nuitka onefile heuristic |
| v3.5.0 through v4.1.1 (legacy builds) | 0–2 / 67 | Native binary — near zero flags |
| v5.0.0+ (C++17 / Qt Widgets) | 0–2 / 67 | Native C++17 binaries — no script packer |

The move to native binaries removed essentially all detections. If you see a
score far above this range, you may not have an official build.

### Which tools still get flagged

| Tool | Flagged by | Signature |
| --- | --- | --- |
| `ecm.exe` | MaxSecure | `suspicious.gen` |
| `maxcso.exe` | Trapmine | `ml.score` |

Both are open-source compressors. Their source is linked in
[Checksums & verification](../checksums/#bundled-tools).

## Install safely

The order matters: verify first, then install, then add an exclusion if your
scanner keeps interfering.

### 1. Verify the download

Do not click through a warning until the file matches the published hash. Use
the [checksum instructions](../checksums/) for your platform.

### 2. Portable ZIP (recommended when a scanner is aggressive)

The Portable ZIP is the easiest build to reason about: nothing is installed, and
you can see exactly what is in the folder.

1. Download <https://store.openrom.dpdns.org/dl/windows-portable>.
2. Extract it to a folder you control, for example `C:\Tools\OpenROM`.
3. Verify the bundled tools against the published SHA-256 list — see
   [Checksums & verification](../checksums/).
4. Add **that folder** to your antivirus exclusions if the scanner quarantines
   `chdman.exe` or `maxcso.exe`. Exclude the folder, not the whole drive.
5. Run `OpenROM-GUI.exe` from inside the extracted folder.

If Defender quarantines a bundled tool, restore it from **Protection history**
after the exclusion is in place, then re-run the checksum verification.

### 3. Winget

Winget installs the current release and keeps it upgradeable:

```powershell
winget install M5Dev.OpenROM
```

Notes for managed or locked-down machines:

- Winget installs per-user by default; an administrator may need to approve the
  installer on first run if your organisation blocks unsigned executables.
- If `winget install` reports the package as blocked, check the Defender
  protection history first — winget may have downloaded a file that was
  quarantined mid-install.
- After a false-positive quarantine, add the exclusion and run
  `winget install M5Dev.OpenROM` again. Winget will repair the installation.
- To upgrade later: `winget upgrade M5Dev.OpenROM`.

### 4. Setup executable

The `.exe` installer is the most likely to trigger SmartScreen because it is not
code-signed with an EV certificate. Choose **More info → Run anyway** only after
verifying the hash.

## Report the false positive

Submitting the file helps every future user:

1. Open **Windows Security → Virus & threat protection → Protection history**.
2. Select the detection and choose **Report a false positive** (or use
   [Microsoft's submission form](https://www.microsoft.com/en-us/wdsi/filesubmission)).
3. Point at the specific file — usually `ecm.exe` or `maxcso.exe` — not the whole
   app.

Third-party vendors have their own submission forms; MaxSecure and Trapmine are
the two that still flag individual bundled tools.

## What OpenROM never does

- It does not install services, drivers or scheduled tasks.
- It does not modify `PATH` or system directories.
- It does not phone home; the optional online features are off by default.
- It does not bundle anything closed-source.

If a scanner reports behaviour outside that list, treat it as suspicious and
[open an issue](https://github.com/M5Devs/OpenROM/issues).
