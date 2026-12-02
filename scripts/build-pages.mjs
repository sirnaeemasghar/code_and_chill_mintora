import assert from 'node:assert/strict';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';

const publicRoot = new URL('../public/', import.meta.url);
const source = new URL('mintora/', publicRoot);
const output = new URL('../dist/', import.meta.url);
const base = (process.env.PAGES_BASE_PATH ?? '/code_and_chill_mintora').replace(/\/$/, '');
assert.match(base, /^(?:\/[A-Za-z0-9][A-Za-z0-9._-]*)*$/, 'Invalid Pages base path');

const pages = {
  home: [],
  accounts: ['overview', 'overview/main', 'overview/savings', 'overview/business', 'cards', 'goals'],
  transactions: ['all', 'recurring', 'transfer'],
  analytics: ['spending', 'cashflow', 'budgets'],
  reports: ['builder', 'statements', 'tax'],
  settings: ['profile', 'security', 'notifications', 'appearance', 'data'],
  help: [],
};

const rebase = text => text
  .replaceAll('/mintora/', base + '/')
  .replaceAll('/favicon.svg', base + '/favicon.svg')
  .replaceAll('/fonts/oswald/', base + '/fonts/oswald/');

await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
await cp(new URL('favicon.svg', publicRoot), new URL('favicon.svg', output));

const assetDirectory = new URL('assets/', output);
for (const name of await readdir(assetDirectory)) {
  if (!/\.(?:js|css)$/.test(name)) continue;
  const asset = new URL(name, assetDirectory);
  await writeFile(asset, rebase(await readFile(asset, 'utf8')));
}

const index = rebase(await readFile(new URL('index.html', source), 'utf8'));
const routes = Object.entries(pages).flatMap(([page, children]) => [
  page, ...children.map(child => page + '/' + child),
]);

await Promise.all(routes.map(async path => {
  const directory = new URL(path + '/', output);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL('index.html', directory), index);
}));
await Promise.all([
  writeFile(new URL('index.html', output), index),
  writeFile(new URL('404.html', output), index),
  writeFile(new URL('.nojekyll', output), ''),
]);

console.log(`Built GitHub Pages preview at ${base || '/'} with ${routes.length} direct routes.`);
