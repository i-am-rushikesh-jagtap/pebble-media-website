/**
 * Runs TypeScript entry points with plain Node: esbuild bundles the project's
 * own TS (resolving the `@/` alias from tsconfig.json) and leaves every
 * node_modules package external, so Node resolves dependencies itself.
 *
 *   node scripts/run-ts.mjs scripts/journal-check.mts
 *   node scripts/run-ts.mjs --test tests/a.test.mts [tests/b.test.mts ...]
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";

const args = process.argv.slice(2);
const testMode = args[0] === "--test";
const entries = testMode ? args.slice(1) : args.slice(0, 1);

if (entries.length === 0) {
  console.error("usage: node scripts/run-ts.mjs [--test] <entry.mts> [...]");
  process.exit(2);
}

// Inside node_modules so externalised packages resolve from here.
const outDir = path.resolve("node_modules", ".cache", "pebble-ts");
fs.mkdirSync(outDir, { recursive: true });

const outfiles = [];
for (const entry of entries) {
  const outfile = path.join(outDir, `${path.basename(entry).replace(/\.\w+$/, "")}.mjs`);
  await build({
    entryPoints: [entry],
    outfile,
    bundle: true,
    platform: "node",
    format: "esm",
    target: "node20",
    packages: "external",
    tsconfig: "tsconfig.json",
    logLevel: "error",
  });
  outfiles.push(outfile);
}

const result = spawnSync(
  process.execPath,
  testMode ? ["--test", ...outfiles] : outfiles,
  { stdio: "inherit" },
);
process.exit(result.status ?? 1);
