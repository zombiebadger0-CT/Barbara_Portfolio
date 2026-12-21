// Color check
//
// The site uses one palette: Deep Charcoal, Slate Blue, Cool Gray, Acid
// Green, and Soft Gray. src/css/palette.json lists those colors, the shades
// and tints made from them, and a few documented exceptions. This check fails
// if any CSS file in src/ uses a color that isn't in that file, and lists each
// file and line so it's easy to fix.
//
// It reads hex colors (#abc, #aabbcc, and the versions with transparency) and
// rgb() or rgba() colors. Transparency is ignored, so rgba(198, 255, 0, 0.2)
// counts as Acid Green.
//
// Run it locally from the project folder with: npm run lint:colors

import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';

const PALETTE_FILE = 'src/css/palette.json';
const palette = JSON.parse(readFileSync(PALETTE_FILE, 'utf8'));

// Exceptions to the palette are allowed only for these kinds of color (see
// the rules in palette.json). Every other element, especially custom
// elements that hold content, uses the palette.
const EXCEPTION_KINDS = {
  'api-standard': 'standard API documentation colors, such as HTTP method colors',
  label: 'small tags or labels that need to stand out from each other',
};

const badExceptions = palette.exceptions.filter(
  (color) => !(color.kind in EXCEPTION_KINDS) || !color.use,
);
if (badExceptions.length > 0) {
  console.error(
    `Every exception in ${PALETTE_FILE} needs a "use" and one of these kinds:\n`,
  );
  for (const [kind, meaning] of Object.entries(EXCEPTION_KINDS)) {
    console.error(`  ${kind}: ${meaning}`);
  }
  console.error('\nThese exceptions need fixing:\n');
  for (const color of badExceptions) {
    console.error(`  ${color.hex}  kind: ${color.kind ?? '(missing)'}`);
  }
  console.error(
    '\nAny other element, especially one that holds content, must use the palette.',
  );
  process.exit(1);
}

const allowed = new Set(
  [...palette.palette, ...palette.derived, ...palette.exceptions].map((color) =>
    color.hex.toLowerCase(),
  ),
);

// Turn a hex or rgb() color into lowercase #rrggbb, dropping transparency.
function normalize(color) {
  if (color.startsWith('#')) {
    let hex = color.slice(1).toLowerCase();
    if (hex.length === 3 || hex.length === 4) {
      hex = [...hex.slice(0, 3)].map((digit) => digit + digit).join('');
    }
    return `#${hex.slice(0, 6)}`;
  }
  const [r, g, b] = color
    .replace(/^rgba?\(/i, '')
    .split(/[\s,/]+/)
    .map(Number);
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

const COLOR =
  /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{4}|[0-9a-f]{3})\b|rgba?\(\s*\d+[\s,]+\d+[\s,]+\d+[^)]*\)/gi;

// Only check CSS files tracked by Git, so build output and node_modules are ignored.
const files = execFileSync('git', ['ls-files', 'src/**/*.css'], {
  encoding: 'utf8',
})
  .split('\n')
  .filter(Boolean);

const problems = [];
for (const file of files) {
  // Blank out comments (keeping their line breaks), so colors mentioned in
  // explanations aren't checked and line numbers stay correct.
  const text = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (comment) =>
    comment.replace(/[^\n]/g, ' '),
  );
  text.split('\n').forEach((line, index) => {
    for (const [match] of line.matchAll(COLOR)) {
      if (!allowed.has(normalize(match))) {
        problems.push(`${file}:${index + 1}  ${match}`);
      }
    }
  });
}

if (problems.length > 0) {
  console.error(
    `Found ${problems.length} color(s) that aren't in the site palette:\n`,
  );
  for (const problem of problems) {
    console.error(`  ${problem}`);
  }
  console.error(
    `\nUse a palette variable from src/css/custom.css, such as var(--site-slate),` +
      `\nor, if the color is really needed, add it to ${PALETTE_FILE} with a reason.`,
  );
  process.exit(1);
}

console.log(`Color check passed: ${files.length} CSS files use only palette colors.`);
