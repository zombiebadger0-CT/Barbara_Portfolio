// Out-of-date PDF check
//
// Some pages on the site have a downloadable PDF copy. This check fails if a
// pull request changes one of those pages but not its PDF, so the PDF can't
// fall behind the web page.
//
// If a change only affects the web page (for example, fixing a link that the
// PDF doesn't have), add the "pdf-not-needed" label to the pull request. The
// workflow then sets PDF_NOT_NEEDED=true and this check passes.
//
// To run it locally, from the project folder, on your branch:
//   node scripts/check-pdfs.mjs
// It compares your branch with origin/main. Set BASE_REF to compare with
// something else.

import {execFileSync} from 'node:child_process';

// Each page that has a PDF copy. "sources" are the files that affect the PDF.
const PDFS = [
  {
    name: 'CV',
    sources: ['cv/cv.md'],
    pdf: 'static/files/barbara-morach-cv.pdf',
    howToUpdate: [
      'Update the CV in Pages, export it to Word, and export the Word file to PDF.',
      'Save the PDF as static/files/barbara-morach-cv.pdf and commit it.',
    ],
  },
  {
    name: 'Battle card',
    sources: [
      'docs/sales-enablement/battle-card.md',
      'scripts/build-battle-card-pdf.mjs',
    ],
    pdf: 'static/files/barbara-morach-battle-card.pdf',
    howToUpdate: [
      'Run "npm run pdf:battle-card" and commit the updated PDF.',
    ],
  },
];

if (process.env.PDF_NOT_NEEDED === 'true') {
  console.log('✅ Skipped: the pull request has the "pdf-not-needed" label.');
  process.exit(0);
}

// The files this branch changes, compared with where it split from main.
const base = process.env.BASE_REF || 'origin/main';
const changed = new Set(
  execFileSync('git', ['diff', '--name-only', `${base}...HEAD`], {encoding: 'utf8'})
    .split('\n')
    .filter(Boolean),
);

let failed = false;
for (const {name, sources, pdf, howToUpdate} of PDFS) {
  const changedSources = sources.filter((file) => changed.has(file));
  if (changedSources.length === 0) {
    console.log(`✅ ${name}: the page didn't change.`);
  } else if (changed.has(pdf)) {
    console.log(`✅ ${name}: the page and the PDF both changed.`);
  } else {
    failed = true;
    console.error(`❌ ${name}: ${changedSources.join(', ')} changed, but ${pdf} didn't.`);
    for (const step of howToUpdate) console.error(`   ${step}`);
    console.error('   If this change doesn\'t affect the PDF, add the "pdf-not-needed" label to the pull request.');
  }
}

process.exit(failed ? 1 : 0);
