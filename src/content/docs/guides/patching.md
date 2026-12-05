---
title: Patching — 11 Formats
description: Apply IPS, BPS, UPS, xdelta and other patches safely, and build your own.
sidebar:
  order: 2
---

OpenROM's Patcher tab applies community translations, bug fixes and hacks without
any external tools. The patching engine lives in the desktop app; the CLI only
exposes Dreamcast `.dcp` patching directly (see [Dreamcast tools](../dreamcast/)).

## Supported formats

| Format | Typical systems | Notes |
| --- | --- | --- |
| **IPS** | NES, SNES, GBA, most cartridge systems | The classic 24-bit offset format |
| **IPS32** | Large ROMs | IPS with 32-bit offsets |
| **UPS** | Universal | |
| **BPS** | Universal | Floating-point checksummed, the modern default |
| **PPF** | PS1 / PS2 | Disc patching, including PPF3 |
| **APS (GBA)** | Game Boy Advance | |
| **APS (N64)** | Nintendo 64 | Different layout from the GBA variant |
| **EBP** | EarthBound / SNES | |
| **DPS** | DOS / PC | |
| **xdelta3** | Large ROMs and disc images | VCDIFF; `.xdelta`, `.xdelta3`, `.xd`, `.vcdiff` |
| **SSP** | Sega Saturn | Saturn Patcher format |
| **DCP** | Dreamcast | Dreamcast Patch Container, xdelta3-based |

OpenROM recognises the format from the patch file's extension and validates the
payload before touching your ROM. `.ssp` and `.dcp` are disc-level formats and
follow their own flows.

## Apply a patch in the GUI

1. Open the **Patcher** tab.
2. Drop the **ROM** into the ROM zone.
3. Drop the **patch file** into the patch zone. The detected format appears as a
   badge.
4. Review the checksum report. OpenROM compares the ROM's CRC32 with the value
   recorded in the patch (when the format carries one).
5. Click **Apply Patch**. The patched file is written next to the source with a
   suffix; the original is left untouched.

If the checksum does not match, OpenROM warns you first. You can still apply the
patch — useful when the ROM is already patched or when the patch author shipped a
loose checksum — but the result is not guaranteed.

## Checksum verification

| Stage | What it checks |
| --- | --- |
| Before patching | That the source ROM matches the version the patch was built for. |
| After patching | That the output matches the patch's expected result hash, when present. |

A mismatch usually means one of:

- the wrong region (a Europe ROM with a USA patch),
- the ROM is already patched,
- the ROM carries a copier header that the patch does not expect.

In the last case, run [header removal](../compression-headers/#copier-headers)
first. Patches are almost always built against headerless dumps.

## Building patches

The Patcher also works in reverse. The **Patch Builder** produces IPS, IPS32,
BPS, UPS, PPF, EBP, APS (GBA / N64) and xdelta3 patches from an original and a
modified ROM. This is useful for distributing your own hack without shipping
copyrighted data.

## Practical tips

- **Keep the untouched original.** Re-apply patches from the clean source rather
  than stacking patches on top of each other.
- **xdelta is strict.** It embeds source-window checksums; a single byte of
  difference fails the patch. Verify the ROM hash first.
- **PPF patches a disc image, not a file inside it.** Extract, patch, and rebuild
  if the patch targets a file inside an ISO.
- **Saturn SSP** patches are applied through the bundled Saturn Patcher
  extension flow; check the [Marketplace](https://openrom-store.pages.dev/) for
  the current package.

## Where to find patches

- [ROMhacking.net](https://www.romhacking.net/) — translations, fixes and hacks.
- GBAtemp — handheld translations, especially DS and 3DS.

Always read the patch's readme: it names the exact ROM revision the author
tested against.
