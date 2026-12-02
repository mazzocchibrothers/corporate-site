// check-tablet — the tablet range stays defined once, and pages keep using it.
//
// The tablet layout (DESIGN.md §3.1) is a set of `tablet:` overrides written
// next to the desktop classes: a page that adds a container, a full-height
// section or a four-up row without its override compiles, looks right on a
// laptop and a phone, and is wrong only on an iPad, where nobody looks while
// writing it. Those are the rules this gate holds, line by line:
//
//   - every `lg:px-12` gutter carries `tablet:px-8` (and `lg:-mx-12` its
//     `tablet:-mx-8`): one 32px gutter on tablet, the navbar included;
//   - every `min-h-screen` carries `tablet:min-h-0`: nothing is screen-tall on
//     a tablet, where 100vh sits under Safari's toolbar;
//   - no inline `minHeight: '100vh'`: a class cannot override an inline style;
//   - every `lg:grid-cols-4` / `xl:grid-cols-4` row carries `tablet:grid-cols-2`.
//
// And the definition itself: TABLET_MEDIA in tailwind.config.ts keeps both
// halves (portrait by width; landscape only on a touch screen, so a 1366px
// laptop keeps its layout), and the variant keeps its extra specificity, or
// every `lg:` utility would silently win over its `tablet:` override.
//
// Out of scope, as for the rest of the tablet work: the /lp and /demo pages and
// the components only they render.
//
// Run: npm run check:tablet

import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// ── The rules, as functions of one source line ─────────────────────────────
// A line that is a comment is not markup: the rule names live in prose too.
const isComment = (line) => /^\s*(\/\/|\*|\/\*|\{\/\*)/.test(line);

export const RULES = [
  { id: 'gutter', test: (l) => /(?<![\w-])lg:px-12(?![\w-])/.test(l) && !l.includes('tablet:px-8'),
    fix: 'add tablet:px-8 beside lg:px-12' },
  { id: 'bleed', test: (l) => /(?<![\w-])lg:-mx-12(?![\w-])/.test(l) && !l.includes('tablet:-mx-8'),
    fix: 'add tablet:-mx-8 beside lg:-mx-12' },
  { id: 'full-height', test: (l) => /(?<![\w\[-])(?:(?:md|lg|xl):)?min-h-screen(?![\w-])/.test(l) && !l.includes('tablet:min-h-0'),
    fix: 'add tablet:min-h-0 beside min-h-screen' },
  { id: 'inline-100vh', test: (l) => /minHeight:\s*['"]100vh['"]/.test(l),
    fix: "use the min-h-screen class (with tablet:min-h-0); an inline style cannot be overridden" },
  { id: 'four-up', test: (l) => /(?<![\w-])(?:lg|xl):grid-cols-4(?![\w-])/.test(l) && !l.includes('tablet:grid-cols-2'),
    fix: 'add tablet:grid-cols-2 beside the four-column grid' },
];

export const violations = (line) => (isComment(line) ? [] : RULES.filter((r) => r.test(line)));

// Deliberate exceptions, each with its reason. Path + a fragment of the line.
const ALLOWED = [
  ['app/[locale]/layout.tsx', 'min-h-screen', 'the document shell, not a section: it only keeps the footer at the bottom of a short page'],
  ['app/[locale]/resources/insights/[slug]/body.tsx', 'min-h-screen flex items-center justify-center', 'the not-found fallback, a single centred line'],
];
const allowed = (file, line) => ALLOWED.some(([f, frag]) => f === file && line.includes(frag));

// ── The gate checks itself first: each rule catches its case and passes the fix
const BAD = {
  gutter: 'className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12"',
  bleed: 'className="pt-12 -mx-5 md:-mx-8 lg:-mx-12"',
  'full-height': 'className="section-light min-h-screen flex"',
  'inline-100vh': "style={{ minHeight: '100vh' }}",
  'four-up': 'className="grid sm:grid-cols-2 lg:grid-cols-4"',
};
const GOOD = [
  'className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8"',
  'className="pt-12 -mx-5 md:-mx-8 lg:-mx-12 tablet:-mx-8"',
  'className="section-light min-h-screen tablet:min-h-0 flex"',
  'className="hidden lg:block lg:min-h-screen tablet:min-h-0"',
  'className="grid sm:grid-cols-2 lg:grid-cols-4 tablet:grid-cols-2"',
  'className="pt-[80px] min-h-[60vh]"', // an arbitrary min-height is not min-h-screen
  '// lg:px-12 and min-h-screen, named in a comment',
  '{/* the old max-md:min-h-screen fix */}',
];
for (const [id, line] of Object.entries(BAD)) {
  assert.deepEqual(violations(line).map((r) => r.id), [id], `the ${id} rule should catch: ${line}`);
}
for (const line of GOOD) assert.deepEqual(violations(line), [], `no rule should fire on: ${line}`);

// ── The definition ─────────────────────────────────────────────────────────
const config = readFileSync(join(ROOT, 'tailwind.config.ts'), 'utf8');
const media = config.match(/export const TABLET_MEDIA =\s*((?:'[^']*'\s*\+?\s*)+);/);
assert.ok(media, 'tailwind.config.ts must export TABLET_MEDIA, the one definition of the tablet range');
const query = media[1].replace(/'\s*\+\s*'/g, '').replace(/'/g, '');
const [portrait, landscape] = query.split(/,\s*/);
assert.ok(portrait && landscape, 'TABLET_MEDIA has a portrait half and a landscape half');
for (const c of ['(min-width: 768px)', '(max-width: 1100px)', '(orientation: portrait)']) {
  assert.ok(portrait.includes(c), `portrait half must include ${c}`);
}
for (const c of ['(min-width: 768px)', '(max-width: 1366px)', '(min-height: 600px)', '(orientation: landscape)', '(hover: none)', '(pointer: coarse)']) {
  assert.ok(landscape.includes(c), `landscape half must include ${c}: without the touch condition a 1366px laptop gets the tablet layout`);
}
assert.ok(/addVariant\('tablet',\s*`@media \$\{TABLET_MEDIA\} \{ :root & \}`\)/.test(config),
  "the tablet variant must stay `@media ${TABLET_MEDIA} { :root & }`: without :root the lg: utilities win over tablet: ones");

// ── The scan ───────────────────────────────────────────────────────────────
const OUT_OF_SCOPE = [/\/lp\//, /\/demo\//, /^components\/landing\/(sba|mvi)\//, /^components\/demo\//];
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.tsx')) files.push(p);
  }
};
walk(join(ROOT, 'app'));
walk(join(ROOT, 'components'));

const problems = [];
let scanned = 0;
for (const abs of files) {
  const file = relative(ROOT, abs).split('\\').join('/');
  if (OUT_OF_SCOPE.some((re) => re.test(file))) continue;
  scanned++;
  readFileSync(abs, 'utf8').split('\n').forEach((line, i) => {
    if (allowed(file, line)) return;
    for (const r of violations(line)) problems.push(`${file}:${i + 1}  [${r.id}] ${r.fix}\n      ${line.trim().slice(0, 140)}`);
  });
}
assert.ok(scanned > 50, `expected to scan the site's pages and components, found only ${scanned} files`);
assert.equal(problems.length, 0, `tablet rules broken (DESIGN.md §3.1):\n  ${problems.join('\n  ')}`);

console.log(`[OK] tablet range defined once; ${scanned} files keep its gutter, height and grid rules`);
