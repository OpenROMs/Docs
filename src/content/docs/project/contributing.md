---
title: Contributing
description: Report bugs, request features, send pull requests and translate the app.
sidebar:
  order: 2
---

OpenROM is GPL-3.0 open source and welcomes contributions of every size — a bug
report with a good log is as valuable as a feature pull request.

The repository's
[CONTRIBUTING.md](https://github.com/M5Devs/OpenROM/blob/main/CONTRIBUTING.md)
is the canonical version; this page summarises it.

## Reporting bugs

Check that you are on the latest release and search existing issues first. Then
include:

| Detail | Example |
| --- | --- |
| OS and version | Windows 11, Ubuntu 22.04, macOS 15 |
| OpenROM version | Help → About, or `openrom --version` |
| Steps to reproduce | the file, the conversion, the settings |
| Expected vs actual | what you expected, what happened |
| Log file | attached, not pasted inline |

Log locations:

| Platform | Path |
| --- | --- |
| Windows | `%APPDATA%\OpenROM\logs\` |
| Linux | `~/.config/OpenROM/logs/` |
| macOS | `~/Library/Application Support/OpenROM/logs/` |

## Suggesting features

Open an issue with the `enhancement` label and describe the problem the feature
solves, what the experience should look like, and any tools or references that
could help implement it.

## Pull requests

```bash
git checkout -b feature/your-feature-name
```

Keep commits focused and descriptive, test a real conversion end to end, and
open the pull request against `main` with a clear title and a short rationale.
Screenshots or terminal output help reviewers.

## Adding a conversion format

New routes normally belong in the core engine:

1. Add the format to the detection table in `core/src/detector.cpp`.
2. Add the route to the conversion map in `core/src/converter.cpp`.
3. Implement the tool dispatch in `core/src/process.cpp`.
4. Parse tool output into progress events for the GUI terminal log.
5. Add a Catch2 fixture and a real-file smoke test in `core/tests/`.

Formats that wrap a third-party binary can ship as a `.orplug` extension instead
— see [Plugins](../../ecosystem/plugins/). That is usually the better choice for
console-specific or licensed tooling.

## Code style

- **C++17 and Qt Widgets** — keep the core headless and the GUI on Qt 5.15 or
  Qt 6. Avoid Windows 10-only APIs; the desktop build targets Windows 7 SP1+.
- User-facing Qt strings use `tr(...)`; add them to every `gui/i18n/*.ts`
  catalog and run `python3 scripts/check_qt_translations.py`.
- Log through the core logger; never `print()` in core logic.
- No hardcoded paths: resolve tools and directories through the core config.
- Keep long work on worker threads; never block the Qt UI thread.

## Building from source

```bash
# CLI and core
cmake -S core -B core/build -DCMAKE_BUILD_TYPE=Release
cmake --build core/build --parallel
ctest --test-dir core/build --output-on-failure

# Qt Widgets GUI (Qt 5 or Qt 6)
cmake -S gui -B gui/build -DOPENROM_QT_MAJOR=5
cmake --build gui/build --parallel
xvfb-run -a ctest --test-dir gui/build --output-on-failure
```

Use `-DOPENROM_QT_MAJOR=6` for Qt 6. Platform packaging lives in
`.github/workflows/` and `packaging/`.

## Translating

The app ships 12 locales and translations are managed on Crowdin via
`crowdin.yml`. You do not need to touch C++ or Qt code to translate. See
[TRANSLATORS.md](https://github.com/M5Devs/OpenROM/blob/main/TRANSLATORS.md) for
the current language list, credit policy and how to claim a locale.

## Licence of contributions

By contributing you agree that your work is licensed under **GPL-3.0** for code,
and under **CC-BY-SA-4.0** for documentation.
