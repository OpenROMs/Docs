---
title: Marketplace
description: Browse, install and publish OpenROM extensions and themes.
sidebar:
  order: 3
---

The [OpenROM Marketplace](https://openrom-store.pages.dev/) is the official
catalogue for `.orplug` extensions and `.orskin` themes. It is a metadata-only
store: bundles are hosted on SourceForge, the catalogue verifies them by SHA-256,
and nothing is served that has not been reviewed.

## Browse and install

Every listing shows the publisher, supported platforms, conversion routes, the
version history and the download count. Installing is one of:

- **In the app** — Plugins tab → browse, or paste an `openrom://install/<id>`
  deep link. OpenROM asks for confirmation, downloads the bundle, checks it
  against the published SHA-256, then installs it.
- **From the command line** — download the `.orplug` and run
  `openrom-core --install-plugin <file>`.
- **Themes** — import an `.orskin` via **Settings → Import .orskin**, the Theme
  Editor, or by dropping the file on the window.

Download counts on the storefront are live numbers read from the catalogue, not
marketing figures.

## Categories

| Category | Examples |
| --- | --- |
| Nintendo | GameCube / Wii / handheld tooling |
| Sega | Dreamcast, Saturn, NKit conversion |
| PlayStation | PSP, PS2, PS1 routes |
| Xbox | XISO and Xbox 360 containers |
| Utility | Hashers, organisers, format helpers |
| Patchers | SSP, DCP and patch builders |

Themes are labelled separately with a 🎨 badge.

## Catalogue API

The storefront exposes a read-only JSON catalogue used by the desktop app:

```bash
curl -s https://openrom-store.pages.dev/api/plugins.json | jq '.[0]'
```

Each entry carries `id`, `name`, `version`, `minCoreVersion`, `publisherId`,
`publisherName`, `publisherVerified`, `category`, `description`, `routes`,
`platforms`, `downloadUrl`, `sha256`, `icon`, `downloads` and `createdAt`.

The response is cached for 60 seconds at the edge (300 seconds shared), so a
newly published extension appears within a few minutes without a redeploy.

## Publish a plugin or theme

1. **Create a publisher profile.** Sign in to the storefront with GitHub. The
   first visit registers a publisher slug that credits every listing you ship.
2. **Package your build.**
   - Extensions: `openrom-core --plugin-pack <dir> --out <id>-<version>.orplug`
   - Themes: export `.orskin` from the Theme Editor.
   - Include a manifest with per-platform binaries and SHA-256 checksums — see
     [Plugins](../plugins/).
3. **Submit on Discord.** Join the [M5 Dev Discord](https://discord.gg/FYEjpcFYXc)
   and post the bundle in `#publish-requests`.

Review covers four things:

| Check | What happens |
| --- | --- |
| Manifest validated | Platforms, executable paths and checksums are verified against the archive. |
| Binary tested | The tool is run against a real image. |
| Hosted on SourceForge | The bundle gets a stable URL and a reproducible SHA-256. |
| Publisher verified | Your profile earns the verification checkmark. |

## Why the store does not host files

Keeping bundles on SourceForge keeps the storefront small and cacheable, and
lets the catalogue stay a thin metadata layer over a signed supply chain. The
desktop app always verifies the digest before installing, so a tampered mirror is
rejected.

## Related links

- Marketplace: <https://openrom-store.pages.dev/>
- Desktop app downloads: <https://openrom-store.pages.dev/download>
- Plugin format: [Plugins (.orplug)](../plugins/)
- Theme format: [Themes (.orskin v2)](../themes/)
