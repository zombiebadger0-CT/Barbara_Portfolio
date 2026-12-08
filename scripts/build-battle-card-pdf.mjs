// cspell:ignore Segoe Neue
/**
 * Builds the downloadable PDF version of the portfolio battle card.
 *
 *   npm run pdf:battle-card
 *
 * The PDF is generated from the same Markdown file as the web page
 * (docs/sales-enablement/battle-card.md), so the two versions can't drift
 * apart. After you edit the page, run this command again and commit the
 * updated PDF in static/files/.
 *
 * How it works:
 *   1. Reads the Markdown file and removes the front matter, the page title,
 *      the introduction, and the download button (they only make sense on the web).
 *   2. Converts the Markdown to HTML with markdown-it, and changes links to
 *      other pages into full https://barbaramorach.me addresses, so they work
 *      from the PDF.
 *   3. Lays the sections out on one US Letter page, in the site's colors, and
 *      prints it to PDF with Puppeteer (Google Chrome).
 *
 * Check mode (used in CI by the "PDFs are up to date" check):
 *
 *   node scripts/build-battle-card-pdf.mjs --check
 *
 * Measures the battle card without saving a PDF, and fails if it's longer
 * than one page.
 */
import {readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import puppeteer from 'puppeteer';

const SOURCE = 'docs/sales-enablement/battle-card.md';
const OUTPUT = 'static/files/barbara-morach-battle-card.pdf';
const SITE = 'https://barbaramorach.me';
const PAGE_URL = `${SITE}/portfolio/sales-enablement/battle-card`;
const CHECK_ONLY = process.argv.includes('--check');

// Sections that need the full page width because their tables have three columns
// or long text. All other sections share a row with a neighbor.
const WIDE_SECTIONS = ['The pitch', 'Why me', 'Competitive alternatives'];

/** Turns a link in the Markdown file into a full web address. */
function toAbsoluteUrl(href) {
  if (/^(https?:|mailto:|#)/.test(href)) return href;
  if (href.startsWith('/')) return SITE + href;
  // A relative file link, such as ../docs-as-code-pipeline.md.
  // Docs live under /portfolio/ on the site, without file extensions.
  const docPath = path.posix
    .join('sales-enablement', href)
    .replace(/\.mdx?$/, '')
    .replace(/\/index$/, '');
  return `${SITE}/portfolio/${docPath}`;
}

function markdownToSections(markdown) {
  const body = markdown
    .replace(/^---[\s\S]*?---\s*/, '') // front matter
    .replace(/<a[\s\S]*?<\/a>\s*/, ''); // download button (JSX)

  // Keep everything from the first "## " heading on: drops the title and intro.
  const content = body.slice(body.indexOf('\n## ') + 1);

  const md = new MarkdownIt({html: false});
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    token.attrSet('href', toAbsoluteUrl(token.attrGet('href')));
    return self.renderToken(tokens, idx, options);
  };

  return content
    .split(/\n(?=## )/)
    .map((section) => {
      const heading = section.match(/^## (.+)/)[1].trim();
      const wide = WIDE_SECTIONS.includes(heading);
      return `<section class="${wide ? 'wide' : ''}">${md.render(section)}</section>`;
    })
    .join('\n');
}

function buildHtml(sections) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Barbara Morach: portfolio battle card</title>
<style>
  @page { size: Letter; margin: 0.4in 0.45in; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-size: 7.2pt;
    line-height: 1.28;
    color: #243447;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    background: #0b0f14;
    color: #f4f6f8;
    padding: 7pt 12pt;
    border-bottom: 3pt solid #c6ff00;
    margin-bottom: 6pt;
  }
  header h1 { margin: 0; font-size: 15pt; font-weight: 650; color: #ffffff; }
  header .role { margin: 2pt 0 0; font-size: 8pt; color: #c6ff00; }
  header .contact { text-align: right; font-size: 7.5pt; }
  header a { color: #f4f6f8; }
  main {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-auto-flow: dense; /* moves a later half-width section up to fill an empty slot */
    gap: 5pt 10pt;
  }
  section { break-inside: avoid; }
  section.wide { grid-column: 1 / -1; }
  h2 {
    margin: 0 0 3pt;
    padding-bottom: 2pt;
    font-size: 9.5pt;
    font-weight: 650;
    color: #0b0f14;
    border-bottom: 1.5pt solid #c6ff00;
  }
  p { margin: 0 0 3pt; }
  ul { margin: 0; padding-left: 11pt; }
  li { margin-bottom: 1.5pt; }
  table { width: 100%; border-collapse: collapse; }
  th, td {
    text-align: left;
    vertical-align: top;
    padding: 1.5pt 4pt;
    border-bottom: 0.5pt solid #dde2e8;
  }
  th { background: #e8ecf0; color: #0b0f14; font-weight: 650; }
  a { color: #243447; }
  footer {
    margin-top: 8pt;
    padding-top: 4pt;
    border-top: 0.5pt solid #dde2e8;
    font-size: 7pt;
    color: #55657a;
  }
</style>
</head>
<body>
  <header>
    <div>
      <h1>Barbara Morach: portfolio battle card</h1>
      <p class="role">Senior Technical Writer | Product Enablement Content | Knowledge Base Manager</p>
    </div>
    <div class="contact">
      <a href="${SITE}">barbaramorach.me</a><br>
      <a href="https://www.linkedin.com/in/barbaramorach">linkedin.com/in/barbaramorach</a>
    </div>
  </header>
  <main>
${sections}
  </main>
  <footer>
    A sales enablement writing sample. Web version with the personas and demo script:
    <a href="${PAGE_URL}">${PAGE_URL.replace('https://', '')}</a>
  </footer>
</body>
</html>`;
}

const html = buildHtml(markdownToSections(readFileSync(SOURCE, 'utf8')));

// GitHub's Linux runners need Chrome's sandbox turned off (as in .pa11yci.json).
// GitHub Actions sets CI=true.
const browser = await puppeteer.launch({
  args: process.env.CI ? ['--no-sandbox'] : [],
});
try {
  const page = await browser.newPage();
  await page.setContent(html, {waitUntil: 'load'});

  // Lay the page out at print width to measure how tall the content is.
  // Printable area of US Letter with the @page margins: 7.6 x 10.2 inches (96 px per inch).
  await page.emulateMediaType('print');
  await page.setViewport({width: Math.round(7.6 * 96), height: 1000});
  const contentHeight = await page.evaluate(() => document.body.scrollHeight);
  const pageCount = Math.ceil(contentHeight / (10.2 * 96));

  if (CHECK_ONLY) {
    if (pageCount > 1) {
      console.error(`❌ The battle card is ${pageCount} pages. It must fit on one page.`);
      console.error(`   Shorten the content in ${SOURCE}, then run "npm run pdf:battle-card".`);
      process.exitCode = 1;
    } else {
      console.log('✅ The battle card fits on one page.');
    }
  } else {
    const pdf = await page.pdf({
      format: 'Letter',
      printBackground: true,
      preferCSSPageSize: true,
      tagged: true, // adds structure so screen readers can read the PDF
    });
    writeFileSync(OUTPUT, pdf);

    console.log(`Created ${OUTPUT} (${pageCount} page${pageCount === 1 ? '' : 's'}).`);
    if (pageCount > 1) {
      console.warn('Warning: the battle card is longer than one page. Shorten the content in', SOURCE);
    }
  }
} finally {
  await browser.close();
}
