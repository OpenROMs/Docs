#!/usr/bin/env node
// Verifies that every internal link and asset reference in the built site
// resolves to a file in dist/. External URLs, anchors and mail links are skipped.
import { readdir, readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const BASE = process.env.DOCS_BASE ?? '/Docs';
const BASE_PREFIX = BASE.replace(/\/$/, '');

if (!existsSync(DIST)) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const hrefPattern = /(?:href|src)="([^"]+)"/g;

function urlPathForFile(file) {
  let rel = path.relative(DIST, file).split(path.sep).join('/');
  if (rel.endsWith('index.html')) rel = rel.slice(0, -'index.html'.length);
  return `${BASE_PREFIX}/${rel}`;
}

function targetExists(urlPath) {
  let rel = decodeURIComponent(urlPath);
  if (BASE_PREFIX && rel.startsWith(BASE_PREFIX)) rel = rel.slice(BASE_PREFIX.length);
  rel = rel.replace(/^\//, '');

  const candidates =
    rel === ''
      ? ['index.html']
      : [rel, path.join(rel, 'index.html'), `${rel.replace(/\/$/, '')}.html`];

  return candidates.some((candidate) => {
    const full = path.join(DIST, candidate);
    return existsSync(full) && statSync(full).isFile();
  });
}

const files = await walk(DIST);
const broken = [];
let checked = 0;

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const pageUrl = `https://docs.invalid${urlPathForFile(file)}`;

  for (const match of html.matchAll(hrefPattern)) {
    const raw = match[1];
    if (
      !raw ||
      raw.startsWith('http://') ||
      raw.startsWith('https://') ||
      raw.startsWith('mailto:') ||
      raw.startsWith('tel:') ||
      raw.startsWith('#') ||
      raw.startsWith('data:') ||
      raw.startsWith('javascript:')
    ) {
      continue;
    }

    const withoutHash = raw.split('#')[0].split('?')[0];
    if (!withoutHash) continue;

    let resolved;
    try {
      resolved = new URL(withoutHash, pageUrl).pathname;
    } catch {
      broken.push({ page: file, href: raw, reason: 'unparseable URL' });
      continue;
    }

    checked += 1;
    if (!targetExists(resolved)) {
      broken.push({ page: file, href: raw, reason: `missing ${resolved}` });
    }
  }
}

const relative = (file) => path.relative(DIST, file);

if (broken.length > 0) {
  console.error(`✖ ${broken.length} broken internal link(s) across ${files.length} pages:`);
  for (const item of broken) {
    console.error(`  ${relative(item.page)} → ${item.href} (${item.reason})`);
  }
  process.exit(1);
}

console.log(`✔ ${checked} internal links checked across ${files.length} pages — no broken links.`);
