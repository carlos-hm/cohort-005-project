// Fails when a change adds a file to any exemption in .oxlintrc.json: an
// override that turns a rule off for a list of files. The lists only shrink.
// A file that grows past a limit gets split, not exempted, and a split file
// does not hand its exemption on to its pieces.
//
// The base is the merge base with origin/main (else main). A clone with
// neither has nothing to compare against, so it passes.
// Usage: node scripts/check-lint-exemptions.js

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const CONFIG = ".oxlintrc.json";

const git = (...args) => {
  try {
    return execFileSync("git", args, { encoding: "utf8" }).trim();
  } catch {
    return null;
  }
};

// The config is JSON with whole-line `//` comments.
const parse = (text) =>
  JSON.parse(
    text
      .split("\n")
      .filter((line) => !/^\s*\/\//.test(line))
      .join("\n")
  );

// Every "<rule> off for <file>" pair the config grants.
const exemptions = (config) =>
  new Set(
    (config.overrides ?? []).flatMap(({ files = [], rules = {} }) =>
      Object.entries(rules)
        .filter(([, level]) => level === "off" || level === 0)
        .flatMap(([rule]) => files.map((file) => `${rule} off for ${file}`))
    )
  );

const base =
  git("merge-base", "HEAD", "origin/main") ?? git("merge-base", "HEAD", "main");
const before = base && git("show", `${base}:${CONFIG}`);
if (!before) process.exit(0);

const old = exemptions(parse(before));
const added = [...exemptions(parse(readFileSync(CONFIG, "utf8")))].filter(
  (pair) => !old.has(pair)
);

if (added.length > 0) {
  console.error(`${CONFIG} gained exemptions since ${base.slice(0, 7)}:`);
  for (const pair of added) console.error(`  ${pair}`);
  console.error(
    "Exemptions only shrink. Bring the file under the rule instead: split the function or the file."
  );
  process.exit(1);
}
