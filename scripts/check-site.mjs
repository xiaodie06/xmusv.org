// Post-build quality gate: verifies every internal link/asset resolves and that no
// placeholder text was published. Runs automatically after `npm run build` and in CI.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BANNED = [/lorem ipsum/i, /coming soon/i, /under construction/i, /\bTODO\b/, /\bTBD\b/, /placeholder/i, /敬请期待/, /建设中/, /info@xmusv\.org/i];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
function resolves(url) {
  const clean = decodeURI(url.split('#')[0].split('?')[0]);
  if (!clean || clean === '/') return existsSync(join(DIST, 'index.html'));
  const p = join(DIST, clean);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
}

const files = walk(DIST);
const html = files.filter((f) => f.endsWith('.html'));
const errors = [];
for (const f of html) {
  const src = readFileSync(f, 'utf8');
  const rel = f.replace(DIST, '/');
  const text = src.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  for (const re of BANNED) if (re.test(text)) errors.push(`${rel}: contains banned placeholder text ${re}`);
  for (const m of src.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const url = m[1];
    if (url.startsWith('//')) continue;
    if (!resolves(url)) errors.push(`${rel}: broken internal link ${url}`);
  }
}
const site = readFileSync(new URL('../content/site.yaml', import.meta.url), 'utf8');
if (/^\s*email:\s*""/m.test(site)) console.warn('⚠  content/site.yaml: contact.email is empty — no public contact email is shown on the site.');

if (errors.length) {
  console.error(`\n✖ Site check failed (${errors.length} problem(s)):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log(`✓ Site check passed: ${html.length} pages, all internal links resolve, no placeholder text.`);
