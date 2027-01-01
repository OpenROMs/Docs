// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The default target is the custom-domain root:
//   https://docs.openrom.dpdns.org/
// Cloudflare Pages builds from the same tree at the domain root; set
// DOCS_SITE/DOCS_BASE to override, as the deploy workflows do.
const site = process.env.DOCS_SITE ?? 'https://docs.openrom.dpdns.org';
const base = process.env.DOCS_BASE ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'OpenROM Docs',
      description:
        'Documentation for OpenROM — the universal retro gaming toolkit for converting, patching, compressing and organising ROM libraries.',
      logo: {
        src: './src/assets/logo.svg',
        alt: 'OpenROM',
      },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      lastUpdated: true,
      pagination: true,
      credits: false,
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/M5Devs/OpenROM' },
        { icon: 'discord', label: 'Discord', href: 'https://discord.gg/FYEjpcFYXc' },
        { icon: 'puzzle', label: 'Marketplace', href: 'https://store.openrom.dpdns.org/' },
        { icon: 'download', label: 'Download OpenROM', href: 'https://openrom.dpdns.org/download' },
        { icon: 'external', label: 'Project website', href: 'https://openrom.dpdns.org/' },
      ],
      editLink: {
        baseUrl: 'https://github.com/OpenROMs/docs/edit/main/',
      },
      head: [
        { tag: 'meta', attrs: { name: 'theme-color', content: '#0a0a0f' } },
        {
          tag: 'meta',
          attrs: { property: 'og:type', content: 'website' },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: `${site}${base.replace(/\/$/, '')}/images/openrom-converter-1920x1080.png`,
          },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1920' },
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '1080' },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'OpenROM converter showing a ROM card and conversion queue',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'keywords',
            content:
              'OpenROM docs, chdman GUI, ISO to CHD, RVZ converter, ROM patcher, MAME CHD auditor, CSO, ZSO, BIN CUE',
          },
        },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.gstatic.com',
            crossorigin: 'true',
          },
        },
      ],
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Introduction', slug: 'getting-started/introduction' },
            { label: 'Installation', slug: 'getting-started/installation' },
            { label: 'Quick Start', slug: 'getting-started/quick-start' },
            { label: 'Settings & Options', slug: 'getting-started/settings' },
          ],
        },
        {
          label: 'Core Guides',
          items: [
            { label: 'Formats & Magic Bytes', slug: 'guides/format-conversion' },
            { label: 'Patching — 11 Formats', slug: 'guides/patching' },
            { label: 'MAME / CHD Auditor', slug: 'guides/mame-auditor' },
            { label: 'Watch Folder & 1G1R', slug: 'guides/watch-folder-1g1r' },
            { label: 'Dreamcast Tools', slug: 'guides/dreamcast' },
            { label: 'RetroAchievements & Hasheous', slug: 'guides/online-features' },
            { label: 'ROM Renamer & DATs', slug: 'guides/rom-renamer' },
            { label: 'Compression & Headers', slug: 'guides/compression-headers' },
          ],
        },
        {
          label: 'CLI Reference',
          items: [
            { label: 'openrom', slug: 'cli/reference' },
            { label: 'Scripting & Automation', slug: 'cli/scripting' },
          ],
        },
        {
          label: 'Ecosystem',
          items: [
            { label: 'Plugins (.orplug)', slug: 'ecosystem/plugins' },
            { label: 'Themes (.orskin v2)', slug: 'ecosystem/themes' },
            { label: 'Marketplace', slug: 'ecosystem/marketplace' },
          ],
        },
        {
          label: 'Troubleshooting & Security',
          items: [
            { label: 'FAQ', slug: 'troubleshooting/faq' },
            { label: 'Windows Defender False Positives', slug: 'troubleshooting/defender' },
            { label: 'Checksums & Verification', slug: 'troubleshooting/checksums' },
            { label: 'Platform Issues', slug: 'troubleshooting/platforms' },
          ],
        },
        {
          label: 'Project',
          items: [
            { label: 'Steam Deck', slug: 'project/steam-deck' },
            { label: 'Contributing', slug: 'project/contributing' },
            { label: 'Translations', slug: 'project/translations' },
            { label: 'Security & Privacy', slug: 'project/security' },
            { label: 'Licensing', slug: 'project/licensing' },
          ],
        },
      ],
    }),
  ],
});
