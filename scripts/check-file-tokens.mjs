#!/usr/bin/env node
// Fails when a file is over the token budget. Tokens are estimated as
// bytes / 4, which is cheap and close enough to keep files agent-sized.
//
// Usage: node scripts/check-file-tokens.mjs <file>...

import { statSync } from "node:fs";
import { relative } from "node:path";

const MAX_TOKENS = 5000;
const BYTES_PER_TOKEN = 4;

// Generated or vendored files nobody splits by hand.
const IGNORED = [
  /(^|\/)package-lock\.json$/,
  /(^|\/)skills-lock\.json$/,
  /^drizzle\/meta\//,
  /\.(png|jpe?g|gif|webp|ico|svg|woff2?|ttf|otf|mp4|mp3|pdf|db|db-shm|db-wal)$/i,
];

const offenders = [];

// lint-staged passes absolute paths; match and report repo-relative ones.
for (const file of process.argv
  .slice(2)
  .map((f) => relative(process.cwd(), f))) {
  if (IGNORED.some((pattern) => pattern.test(file))) continue;

  let bytes;
  try {
    bytes = statSync(file).size;
  } catch {
    continue; // deleted or renamed away
  }

  const tokens = Math.ceil(bytes / BYTES_PER_TOKEN);
  if (tokens > MAX_TOKENS) offenders.push({ file, tokens });
}

if (offenders.length === 0) process.exit(0);

console.error(
  `\n✖ ${offenders.length} file(s) over the ${MAX_TOKENS}-token budget (estimated as bytes / ${BYTES_PER_TOKEN}):\n`
);
for (const { file, tokens } of offenders) {
  console.error(`  ${file}  ~${tokens} tokens`);
}
console.error(`
Split each file before committing. A file this large cannot be read in one
pass by an agent, so it gets read in fragments and edited without context.

How to split it:

  1. Find the seams. Look for groups of functions, components, or tests that
     change together and share nothing (or little) with the rest of the file.
     Each group becomes its own file.

  2. Route files (app/routes/*): keep the loader, action, and default
     component in the route file. Move server logic into a deep module under
     app/modules/ (see app/modules/README.md for the rules), and move large
     sub-components into app/components/ or a sibling file.

  3. Modules (app/modules/*): split internals into separate files inside the
     module, and keep the module's public interface in its index. Callers
     must not need to change their imports.

  4. Tests: split one test file into several by behaviour (one describe block
     per file is a good default). Move shared fixtures and setup into a
     helper file next to the tests.

  5. Markdown/docs: split by topic into separate documents and link them from
     a short index, instead of one long page.

  6. Do not just shorten names, strip comments, or minify to get under the
     budget. The goal is smaller units of meaning, not fewer bytes.

After splitting, run \`npm run check\` and stage the new files.
`);
process.exit(1);
