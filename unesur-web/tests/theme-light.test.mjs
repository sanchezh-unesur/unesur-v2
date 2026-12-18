import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The project is light-only for now. This guards against dark-theme classes,
// selectors, tokens or color-scheme media queries creeping back into src.
const srcDir = fileURLToPath(new URL('../src/', import.meta.url));
const extensions = new Set(['.ts', '.tsx', '.css', '.html', '.svg']);

const collectFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return collectFiles(full);
    return extensions.has(extname(entry.name)) ? [full] : [];
  });

const files = collectFiles(srcDir);

const FORBIDDEN = [
  ['Tailwind dark variant', /(^|\s)dark:/],
  ['.dark selector', /\.dark(?=[\s.{:#[])/],
  ['prefers-color-scheme query', /prefers-color-scheme/i],
  ['darkMode config', /darkMode\b/],
  ['background-dark token', /background-dark/],
];

test('src stays light-only with no dark theme references', () => {
  for (const file of files) {
    const content = readFileSync(file, 'utf8');
    for (const [label, pattern] of FORBIDDEN) {
      assert.ok(!pattern.test(content), `${label} found in ${file}`);
    }
  }
});
