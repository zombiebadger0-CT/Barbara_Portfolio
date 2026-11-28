// Local branch cleanup
//
// GitHub deletes a branch after its pull request is merged, but the copy on
// your computer stays. This script removes every local branch that is already
// merged into main, so `git branch` only lists work in progress.
//
// It's safe to run at any time:
// - It never deletes main or the branch you're on.
// - It uses `git branch -d`, which refuses to delete a branch with unmerged work.
// - Pull requests are squash merged, so main gets one new commit instead of
//   the branch's own commits, and Git can't tell the branch was merged. For
//   branches already deleted on GitHub, the script checks whether main
//   contains the same changes. If it does, the branch is deleted.
// - Branches that are gone from GitHub but NOT merged are listed, not deleted,
//   so you can decide what to do with them.
//
// Run it from the project folder with: npm run clean:branches

import {execFileSync} from 'node:child_process';

const MAIN = 'main';
const git = (...args) => execFileSync('git', args, {encoding: 'utf8'}).trim();
const lines = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean);

// Get the latest main from GitHub and forget branches deleted there.
git('fetch', '--prune', '--quiet', 'origin');

const current = git('branch', '--show-current');
const merged = lines(git('branch', '--format=%(refname:short)', '--merged', `origin/${MAIN}`))
  .filter((branch) => branch !== MAIN && branch !== current);

for (const branch of merged) {
  git('branch', '-d', branch);
  console.log(`Deleted ${branch} (already merged into ${MAIN})`);
}

// True if main already contains this branch's changes as a single squashed
// commit. Builds a temporary commit holding all of the branch's changes, then
// asks `git cherry` whether main has an identical change ("-" means it does).
const isSquashMerged = (branch) => {
  const base = git('merge-base', `origin/${MAIN}`, branch);
  const squashed = git('commit-tree', `${branch}^{tree}`, '-p', base, '-m', 'squash check');
  return git('cherry', `origin/${MAIN}`, squashed).startsWith('-');
};

// Branches whose GitHub copy is gone but that Git doesn't see as merged.
const gone = lines(git('branch', '--format=%(refname:short) %(upstream:track)'))
  .filter((line) => line.endsWith('[gone]'))
  .map((line) => line.split(' ')[0])
  .filter((branch) => !merged.includes(branch) && branch !== current);

let squashedCount = 0;
for (const branch of gone) {
  if (isSquashMerged(branch)) {
    // -D is needed because Git doesn't recognize a squash merge as merged.
    git('branch', '-D', branch);
    squashedCount += 1;
    console.log(`Deleted ${branch} (squash merged into ${MAIN})`);
  } else {
    console.log(`Kept ${branch}: deleted on GitHub but not merged into ${MAIN}. Check it before deleting.`);
  }
}

if (merged.length === 0 && gone.length === 0 && squashedCount === 0) {
  console.log('No merged branches to clean up.');
}
