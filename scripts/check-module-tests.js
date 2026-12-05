// Fails when a module under app/modules has no tests. A module's tests are
// what keeps its interface honest, so a module ships with at least one
// `tests/*.test.ts(x)`. See app/modules/README.md.
// Usage: node scripts/check-module-tests.js

import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const MODULES = "app/modules";

const untested = readdirSync(MODULES, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => join(MODULES, entry.name))
  .filter((dir) => {
    const tests = join(dir, "tests");
    return (
      !existsSync(tests) ||
      !readdirSync(tests).some((file) => /\.test\.tsx?$/.test(file))
    );
  });

if (untested.length > 0) {
  console.error("These modules have no tests/*.test.ts:");
  for (const dir of untested) console.error(`  ${dir}`);
  console.error(
    "A module ships with tests that exercise it through its entry points. Copy app/modules/example/tests/ to start."
  );
  process.exit(1);
}
