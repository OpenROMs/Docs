---
title: Steam Deck
description: Install OpenROM on SteamOS and run it from Game Mode or Desktop Mode.
sidebar:
  order: 1
---

OpenROM runs on SteamOS as a normal Linux application. The AppImage is the
simplest path; the Flatpak works too if you prefer sandboxed installs.

## Desktop Mode (recommended)

1. Switch to **Desktop Mode**.
2. Download the x86_64 AppImage:

   ```bash
   curl -L -o OpenROM.AppImage https://openrom-store.pages.dev/dl/linux-appimage
   chmod +x OpenROM.AppImage
   ```

3. Move it somewhere permanent, for example `~/Applications/OpenROM.AppImage`.
4. Run it once to confirm it starts.

### Add it to Steam

1. **Games → Add a Non-Steam Game → Browse** and pick the AppImage.
2. Open its **Properties → Compatibility** and enable **Proton** only if a
   native run fails — OpenROM is a native Linux build and normally needs no
   Proton layer.
3. Rename the entry to **OpenROM** and pick artwork if you like.

### Flatpak alternative

```bash
curl -L -o OpenROM.flatpak https://openrom-store.pages.dev/dl/flatpak
flatpak install --user OpenROM.flatpak
```

Add `flatpak run io.github.M5Devs.OpenROM` as the non-Steam command.

## Game Mode

Once added to Steam, OpenROM launches from Game Mode like any other title. The
window controls work with the Deck's gamepad mapping, but file picking is easier
with Desktop Mode's trackpad, so convert large batches in Desktop Mode.

## Where to keep ROMs

Keep your collection under `$HOME` (for example `~/roms`). Both the AppImage and
the Flatpak can read that without extra permissions. For an SD card, mount it and
grant the Flatpak access:

```bash
flatpak override --user --filesystem=/run/media/deck/ROMs io.github.M5Devs.OpenROM
```

## Performance notes

- CHD conversion is CPU-bound; expect the Deck to get warm during large batches.
- Use **Normal** compression for bulk work and **Max** only for long-term
  archives.
- `chdman` and `maxcso` are multithreaded where the source tool allows it; avoid
  running several large jobs at once to keep the fan quiet.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| AppImage does nothing | `chmod +x` it, then run it from Konsole to see the error. |
| FUSE error | Use the Flatpak, or run `--appimage-extract-and-run`. |
| Flatpak cannot see the SD card | `flatpak override --user --filesystem=...`. |
| No controller input | Launch from Game Mode; Desktop Mode expects mouse and keyboard. |
