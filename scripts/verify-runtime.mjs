import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

const expectedNode = readFileSync(new URL("../.node-version", import.meta.url), "utf8").trim();

const actualNode = process.versions.node;

const expectedPnpm = pkg.packageManager.replace(/^pnpm@/, "");

const actualPnpm = execSync("pnpm --version", {
  encoding: "utf8",
}).trim();

const [major, minor, patch] = actualNode.split(".").map(Number);

const [baselineMajor, baselineMinor, baselinePatch] = expectedNode.split(".").map(Number);

const nodeSupported =
  major === baselineMajor &&
  (minor > baselineMinor || (minor === baselineMinor && patch >= baselinePatch));

const exactNodeRequired = Boolean(process.env.CI);

let failed = false;

console.log(`Node.js installed: ${actualNode}`);
console.log(`Node.js baseline:  ${expectedNode}`);
console.log(`pnpm installed:    ${actualPnpm}`);
console.log(`pnpm required:     ${expectedPnpm}`);

if (!nodeSupported) {
  console.error("Unsupported Node.js runtime.");
  failed = true;
}

if (exactNodeRequired && actualNode !== expectedNode) {
  console.error("CI Node.js version does not match baseline.");
  failed = true;
}

if (actualPnpm !== expectedPnpm) {
  console.error("Unsupported pnpm version.");
  failed = true;
}

if (failed) {
  process.exitCode = 1;
} else {
  console.log("Botmatic runtime verification passed.");
}
