---
title: Translations
description: Help translate the OpenROM interface — locales, Crowdin and credit policy.
sidebar:
  order: 4
---

The OpenROM interface is translated by volunteers. Translations are managed on
Crowdin, so you do not need to write C++ or edit Qt source files by hand.

## Current scope

The Qt Widgets GUI ships 12 locales: `en`, `ar`, `de`, `es`, `fr`, `it`, `ja`,
`pt`, `ru`, `tr`, `zh` and `zh_TW`. Each locale is a Qt TS catalog under
`gui/i18n/openrom_<locale>.ts`, compiled to `.qm` at build time. `crowdin.yml`
at the repository root defines the source and target files. The source catalog
is `gui/i18n/openrom_en.ts`.

## How to help

1. Join the project on Crowdin via the link in
   [TRANSLATORS.md](https://github.com/M5Devs/OpenROM/blob/main/TRANSLATORS.md).
2. Pick a language and translate the untranslated strings.
3. Keep Qt placeholders (`%1`, `%n`) and markup exactly as they appear.
4. Leave technical terms — CHD, CUE, GDI, ISO, DAT — untranslated.
5. Run `python3 scripts/check_qt_translations.py` before opening a pull request.

Crowdin syncs approved translations back to the repository, so there is no pull
request to open for a normal translation contribution.

## Adding a new language

Adding a locale touches more than strings:

1. Add the locale in Crowdin and translate a first pass.
2. Add `gui/i18n/openrom_<locale>.ts` with the same message ids as
   `openrom_en.ts`.
3. Register the locale in `OPENROM_LOCALES` (`gui/CMakeLists.txt`), the checker,
   `crowdin.yml` and both selector lists in `gui/src/main_window.cpp` and
   `gui/src/settings_page.cpp`.
4. Confirm the layout at 125 % and 150 % text scale — German is the usual stress
   test.
5. Check right-to-left rendering for Arabic; the Qt layout must remain RTL-safe.

Open an issue first so the maintainers can confirm the locale is not already in
progress.

## Credit policy

Translators are credited in `TRANSLATORS.md` and in the release notes for the
version that first ships their language. If you would rather be credited under a
pseudonym, say so in the Crowdin profile.

## Fixing a bad translation

Small fixes can be made directly in Crowdin. If a string is technically wrong —
for example a format name that no longer exists — open an issue instead so the
source string can be corrected for every language at once.
