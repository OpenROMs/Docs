---
title: Checksums & Verification
description: Verify the bundled tools and your ROMs with SHA-256, CRC32, MD5 and SHA-1.
sidebar:
  order: 3
---

There are three different things worth verifying in OpenROM, and they use
different sources:

| What | Where the expected hash comes from |
| --- | --- |
| Bundled third-party tools | The published table below (also in `SECURITY.md`) |
| Marketplace extensions and themes | The release entry on the Store, verified automatically at install |
| Your own ROMs | You compute a baseline and compare later |

## Bundled tools

These are the exact binaries shipped in the release archives. The same values
are maintained in
[`checksums.sha256`](https://github.com/OpenROMs/bins/blob/main/checksums.sha256)
and in the repository's `SECURITY.md`.

### Windows

```text
972cad9fc243ba8d393cd9bfe566af0740e9df543b628b076b99fe77b8d24d20  chdman.exe
d49e12f3ebb6d75ed59d95368ed323f7ab2b0f5351e42fd7417ff43593cacb81  ecm.exe
05f90b74c4ccdb48f93f9e4c51cc96eb959fd7596d79ba80cf6d8008495fadfb  maxcso.exe
139ec57bea9b184497a19190c44414508c9aca45b99f29d9086cf084f95288d1  nodtool.exe
45f597a50d868f2fce11877f52983b2097cf6b9ac569c35122cc3fdc28d03705  unecm.exe
53d90226615f217d3380c39892833311b4e24acd863e1ca01f14b5e772e2e6d0  xdelta3.exe
```

```powershell
Get-FileHash .\assets\windows\chdman.exe -Algorithm SHA256
```

### Linux

```text
88c4a766745d6610da26a2c9c34919336d82e073c165e5fffed620a464fddb4c  chdman
bb1bb971985fed6a8d92a2e8bebd6a41cfaa775879b462636dd25c78fba06b42  ecm
1e4a395b104ed4ffe8127bcf665e98738b5061bc6548552c5338552f14699ba3  maxcso
690c8de88589b8831b8d0064eb98048ad86610b77f4ef2ece41e370b1a6c6d2e  nodtool
5b5f1077fcd0fdbd105a5edc95c3e580ab4291242936a40677554e8458fdc5af  unecm
0d38d86de5ab6bbc1adae531331d64585b5a09ce3604a5f090c27f71b6a64b23  xdelta3
```

```bash
sha256sum assets/linux/chdman
```

### macOS — Apple Silicon (arm64)

```text
375a31e0fe0b3bc55dbc03cadd29ddc698a5f0fc8b03bb1aff658b1a3c74fede  chdman
8eb577701167b22a4bd8226475a653a831d01e9aa4204e3d6468acea3e8bb3e5  ecm
1b3bf24ee995f7313b5ba9d89afcd40e69bdf331020f42635ad1996a2c9b9e3e  maxcso
206f78c3598fe66d277fbace86f9cb7e163f92a9e5881df2354aced452b7ce91  nodtool
99eafff431f343f352a24cf5dafe5ef43c8b67178e0f4249b3fdcdaf2067ed4b  unecm
244a2643774155ab7dc563258a203674feafbbddc7f1f4a4f4486b00e78c1941  xdelta3
```

### macOS — Intel (x86_64)

```text
b0e143f52ce4ad0505a859914154efee13900609d047e9d885bf0ed552892c16  chdman
114079a1b564d487adea99d0c30f505709158f10f7033dd0d765c1f7fc16784e  ecm
5e61a500d54e565cb88266d2346cdb9cc864e15316a59933872cee5ffc3dbd0d  maxcso
4603f0171fda5f4beae794dec84d423e3bb5309c34f5af9842d38ab2507d2bb6  nodtool
06b1e0fe9574a140f7b7aab70155e3415e631c90be3184b33f396cdb9a2cf113  unecm
244a2643774155ab7dc563258a203674feafbbddc7f1f4a4f4486b00e78c1941  xdelta3
```

```bash
shasum -a 256 assets/macos/arm64/chdman
```

## Verify a whole folder at once

Rather than checking files one by one, save the expected hashes to a file and let
the OS do the comparison.

```bash
# Linux
sha256sum -c checksums.sha256

# macOS (same format works)
shasum -a 256 -c checksums.sha256
```

On Windows, compare the `Get-FileHash` output to the table by hand, or use
`certutil -hashfile <file> SHA256`.

## Marketplace bundles

Every published extension and theme release carries a SHA-256 on its Store page.
The desktop app fetches the bundle, compares the digest, and refuses to install a
mismatch. When installing manually, verify the archive before use:

```bash
sha256sum my-tool-1.0.0.orplug
# compare with the value on the listing page
```

The Store shows the digest per version, so older releases stay verifiable.

## ROM hashes

`openrom-core --hash` computes CRC32, MD5, SHA-1 and SHA-256 in a single streaming
pass, even for multi-gigabyte images:

```bash
openrom-core --hash "game.iso"
openrom-core --json --hash "game.iso"
```

| Digest | Used for |
| --- | --- |
| CRC32 | DAT matching, patch verification |
| MD5 | Legacy No-Intro / Redump references |
| SHA-1 | RetroAchievements and Hasheous lookups |
| SHA-256 | Integrity baselines and modern set databases |

### Build an integrity baseline

```bash
find /roms -type f \( -name '*.iso' -o -name '*.chd' -o -name '*.bin' \) -print0 |
while IFS= read -r -d '' f; do
  openrom-core --json --hash "$f" |
    jq -r '"\(.sha256)  \($f)"' --arg f "$f"
done > roms.sha256
```

Re-run the same command later and diff the output to detect bit rot or an
accidental overwrite.

## Open source, verifiable

Every bundled tool is open source. Sources and upstream links are listed in
[`SOURCES.md`](https://github.com/OpenROMs/bins/blob/main/SOURCES.md), and each
tool's licence is installed alongside the app under `licenses/`.

If any digest does not match, do not run the binary. Re-download from the
[GitHub release](https://github.com/M5Devs/OpenROM/releases/latest) or the
[SourceForge mirror](https://sourceforge.net/projects/openrom/files/).
