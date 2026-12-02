import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('./public/', import.meta.url);
const app = new URL('mintora/', root);
const source = await readFile(new URL('index.html', app), 'utf8');
const assets = new URL('assets/', app);
const names = await readdir(assets);
const scripts = names.filter(name => name.endsWith('.js'));
const styles = names.filter(name => name.endsWith('.css'));
const references = new Set([...source.matchAll(/(?:href|src)="\/(?!\/)([^"]+)"/g)].map(match => match[1]));
const expectedPages = ['home', 'accounts', 'transactions', 'analytics', 'reports', 'settings', 'help'];
for (const page of expectedPages) {
  for (const extension of ['.css', '.js']) {
    assert.ok(names.some(name => name.startsWith(page + '-') && name.endsWith(extension)), `Missing ${page} ${extension}`);
  }
}
for (const script of scripts) {
  const url = new URL(script, assets);
  execFileSync(process.execPath, ['--check', fileURLToPath(url)], { stdio: 'inherit' });
  const javascript = await readFile(url, 'utf8');
  for (const [,file] of javascript.matchAll(/(?:\.\/|assets\/)([\w-]+\.(?:js|css))["'`]/g)) {
    references.add('mintora/assets/' + file);
  }
}
for (const style of styles) {
  const css = await readFile(new URL(style, assets), 'utf8');
  for (const [,file] of css.matchAll(/url\(\s*["']?\/(?!\/)([^)"']+)["']?\s*\)/g)) references.add(file);
}
for (const file of references) {
  const info = await stat(new URL(file, root));
  assert.ok(info.isFile() && info.size > 0, 'Missing or empty asset ' + file);
}

const portraits = await readdir(new URL('photos/337-mintora/people/', app));
assert.equal(portraits.filter(name => name.endsWith('.jpg')).length, 11);
console.log(`Verified ${scripts.length} JavaScript bundles, ${styles.length} stylesheets, and ${portraits.length} portraits.`);
