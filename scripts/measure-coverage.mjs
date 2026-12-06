#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const target = process.cwd();
const args = process.argv.slice(2);
const minFlagIndex = args.indexOf("--min");
const minScore = minFlagIndex >= 0 ? Number(args[minFlagIndex + 1]) : 100;

if (!Number.isFinite(minScore) || minScore < 0 || minScore > 100) {
  console.error("Invalid --min value. Use a number between 0 and 100.");
  process.exit(2);
}

function abs(relPath) {
  return path.join(target, relPath);
}

function exists(relPath) {
  return fs.existsSync(abs(relPath));
}

function countFilesRecursive(relDir, filter = () => true) {
  const fullDir = abs(relDir);
  if (!fs.existsSync(fullDir)) {
    return 0;
  }

  let count = 0;
  for (const entry of fs.readdirSync(fullDir, { withFileTypes: true })) {
    const childRelPath = path.join(relDir, entry.name);
    if (entry.isDirectory()) {
      count += countFilesRecursive(childRelPath, filter);
    } else if (filter(childRelPath)) {
      count += 1;
    }
  }
  return count;
}

function readText(relPath) {
  return fs.readFileSync(abs(relPath), "utf8");
}

const metricChecks = [];

function addMetric(name, ok, details) {
  metricChecks.push({ name, ok, details });
}

const inventories = [
  ["agent definitions", "agents", (file) => file.endsWith(".agent.md"), 4],
  ["topic instructions", "instructions", (file) => file.endsWith(".instructions.md"), 3],
  ["skill definitions", "skills", (file) => path.basename(file) === "SKILL.md", 13],
  ["specifications", "specs", (file) => file.endsWith(".md"), 3],
  ["templates", "templates", (file) => file.endsWith(".md"), 5],
  ["evaluation rubrics", "evals", (file) => file.endsWith(".eval.md"), 3],
  ["examples", "examples", (file) => file.endsWith(".md"), 2],
  ["prompts", "prompts", (file) => file.endsWith(".prompt.md"), 4],
  ["evaluation fixtures", "evals/fixtures", () => true, 6]
];

for (const [label, directory, filter, minimum] of inventories) {
  const count = countFilesRecursive(directory, filter);
  addMetric(`${label} >= ${minimum}`, count >= minimum, `found ${count}`);
}
addMetric("traceability matrix exists", exists("docs/architecture/traceability-matrix.md"), "required for cross-domain mapping");
addMetric("agent interaction map exists", exists("agents/AGENT-INTERACTION.md"), "required for orchestration transparency");

if (exists("docs/architecture/traceability-matrix.md")) {
  const matrix = readText("docs/architecture/traceability-matrix.md");
  const rows = matrix.split(/\r?\n/).filter((line) => /^\|[^-].*\|$/.test(line));
  const capabilityRows = rows.slice(1);
  const validRows = capabilityRows.length > 0 && capabilityRows.every((line) => {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    return cells.length === 7 && cells.every(Boolean) && cells[6] === "Covered";
  });
  addMetric(
    "traceability rows complete",
    validRows,
    `${capabilityRows.length} capability rows; each needs seven populated columns and Covered status`
  );
}

const passed = metricChecks.filter((c) => c.ok).length;
const total = metricChecks.length;
const score = Math.round((passed / Math.max(total, 1)) * 100);

const report = {
  generatedAt: new Date().toISOString(),
  threshold: minScore,
  score,
  passed,
  total,
  checks: metricChecks
};

const reportPath = abs("evals/coverage-report.json");
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log("boost-uxdesign artifact inventory report");
console.log(`Target: ${target}`);
for (const check of metricChecks) {
  const mark = check.ok ? "[pass]" : "[fail]";
  console.log(`${mark} ${check.name} (${check.details})`);
}
console.log(`Artifact inventory score: ${score}% (${passed}/${total})`);
console.log(`Report: evals/coverage-report.json`);

if (score < minScore) {
  console.error(`Artifact inventory gate failed: score ${score}% is below threshold ${minScore}%.`);
  process.exit(1);
}

console.log("Artifact inventory gate passed.");
