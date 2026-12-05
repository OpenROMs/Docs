---
title: Translations
description: Help translate the OpenROM interface — locales, Crowdin and credit policy.
sidebar:
  order: 4
---

The OpenROM interface is translated by volunteers. Translations are managed on
Crowdin, so you do not need to write Dart or edit `.arb` files by hand.

## Current scope

The GUI ships 11 locales. Each locale is an `.arb` file under
`gui/lib/l10n/`, generated into Dart at build time. `crowdin.yml` at the
repository root defines the source and target files.

## How to help

1. Join the project on Crowdin via the link in
   [TRANSLATORS.md](https://github.com/M5Devs/OpenROM/blob/main/TRANSLATORS.md).
2. Pick a language and translate the untranslated strings.
3. Keep placeholders (`{count}`, `{name}`) and markup exactly as they appear.
4. Leave technical terms — CHD, CUE, GDI, ISO, DAT — untranslated.

Crowdin syncs approved translations back to the repository, so there is no pull
request to open for a normal translation contribution.

## Adding a new language

Adding a locale touches more than strings:

1. Add the locale in Crowdin and translate a first pass.
2. Register the locale in the app's localisation delegate and `LocaleProvider`.
3. Confirm the layout at 125 % and 150 % text scale — German and Finnish are the
   usual stress tests.
4. Check right-to-left rendering if the language needs it.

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
