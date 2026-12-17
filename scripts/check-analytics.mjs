// Analytics check
//
// The live site counts visits with Cloudflare Web Analytics. The script that
// counts them is added in docusaurus.config.js, only when the build runs with
// ENABLE_ANALYTICS=true. If that setting or the script were removed by mistake,
// the site would still work, but visits would quietly stop being counted.
// This check reads every page in the built site and fails if any page is
// missing the Cloudflare script or its site token.
//
// Run it locally from the project folder, after building with analytics on:
//   ENABLE_ANALYTICS=true npm run build
//   npm run test:analytics

import {readdirSync, readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';

const BUILD_DIR = 'build';
const BEACON_SRC = 'https://static.cloudflareinsights.com/beacon.min.js';
const TOKEN = /data-cf-beacon="\{&quot;token&quot;:&quot;[0-9a-f]{32}&quot;\}"|data-cf-beacon='\{"token":"[0-9a-f]{32}"\}'/;

if (!existsSync(BUILD_DIR)) {
  console.error('No build folder found. Run: ENABLE_ANALYTICS=true npm run build');
  process.exit(1);
}

// Every HTML file in the build folder, in all subfolders.
const pages = readdirSync(BUILD_DIR, {recursive: true})
  .filter((file) => file.endsWith('.html'))
  .map((file) => join(BUILD_DIR, file));

const missing = pages.filter((page) => {
  const html = readFileSync(page, 'utf8');
  return !html.includes(BEACON_SRC) || !TOKEN.test(html);
});

if (pages.length === 0) {
  console.error('The build folder has no HTML pages to check.');
  process.exit(1);
}

if (missing.length > 0) {
  console.error(`${missing.length} of ${pages.length} pages are missing the Cloudflare Web Analytics script:\n`);
  console.error(missing.slice(0, 20).map((page) => `  ${page}`).join('\n'));
  if (missing.length > 20) console.error(`  ...and ${missing.length - 20} more`);
  console.error('\nCheck that the build ran with ENABLE_ANALYTICS=true and that');
  console.error('docusaurus.config.js still adds the script (see analyticsScripts).');
  process.exit(1);
}

console.log(`All ${pages.length} pages include the Cloudflare Web Analytics script.`);
