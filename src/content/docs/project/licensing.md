---
title: Licensing
description: GPL-3.0 for the app, CC-BY-SA-4.0 for docs, MIT for this site's code, and the bundled tools' licences.
sidebar:
  order: 3
---

OpenROM mixes several licences by design. This page states which licence applies
to what.

## At a glance

| Component | Licence |
| --- | --- |
| OpenROM application and `openrom` CLI | **GPL-3.0-or-later** |
| Documentation content (this site, wiki pages, guides) | **CC-BY-SA-4.0** |
| This documentation site's code, theme and configuration | **MIT** |
| Bundled third-party tools | Their upstream licences |

## The application — GPL-3.0

The app, the `openrom` CLI and the Qt Widgets GUI are licensed under the GNU
General Public License v3.0 or later. You may use, study, share and modify them;
derivative works must remain under the same licence and ship their source.

Full text: [LICENSE](https://github.com/M5Devs/OpenROM/blob/main/LICENSE).

## Documentation content — CC-BY-SA-4.0

Prose, tables and diagrams in this documentation are licensed under Creative
Commons Attribution-ShareAlike 4.0 International. You may quote and adapt them,
including commercially, as long as you credit the project and license your
adaptation under the same terms.

Full text: [CC-BY-SA-4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode).

## Site code — MIT

The Astro Starlight configuration, layouts, custom CSS and build scripts in this
repository are MIT licensed so that other projects can reuse the structure
without inheriting the documentation licence.

Full text: [MIT](https://opensource.org/license/mit).

## Bundled third-party tools

Every tool OpenROM ships keeps its own licence. Copies are installed alongside
the application under `licenses/`, and the source repositories are listed in
[`SOURCES.md`](https://github.com/OpenROMs/bins/blob/main/SOURCES.md).

| Tool | Role | Upstream licence family |
| --- | --- | --- |
| `chdman` (MAME) | CHD create / extract / verify | BSD-3-Clause style |
| `maxcso` | CSO / ZSO | MIT / ISC style |
| `ecm` / `unecm` | ECM compression | GPL |
| `nodtool` (Dolphin) | RVZ / WIA / WBFS / GCZ | GPL-2.0+ |
| `xdelta3` | VCDIFF patching | GPL-2.0+ |

Always consult the licence file that ships with the binary for the exact terms of
the version you have.

## Assets

The OpenROM name, logo and icon are project marks. The documentation licence
covers reproduction in reviews, tutorials and forks of this documentation; it
does not grant trademark rights for branding a different product.

## Reporting a licence problem

If you believe a file in this repository is misattributed, open an issue or email
the maintainers through the
[security advisory channel](https://github.com/M5Devs/OpenROM/security/advisories/new)
for anything sensitive.
