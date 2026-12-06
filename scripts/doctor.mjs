#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const target = process.cwd();
const checks = [];

function abs(relPath) {
  return path.join(target, relPath);
}

function exists(relPath) {
  return fs.existsSync(abs(relPath));
}

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(abs(relPath), "utf8"));
}

function countFilesRecursive(relDir, filter = () => true) {
  const fullDir = abs(relDir);
  if (!fs.existsSync(fullDir)) return 0;

  let count = 0;
  for (const entry of fs.readdirSync(fullDir, { withFileTypes: true })) {
    const relative = path.join(relDir, entry.name);
    if (entry.isDirectory()) count += countFilesRecursive(relative, filter);
    else if (filter(relative)) count += 1;
  }
  return count;
}

function addCheck(name, ok, details) {
  checks.push({ name, ok, details });
}

function finish() {
  const passed = checks.filter((check) => check.ok).length;
  const failed = checks.filter((check) => !check.ok);

  console.log("boost-uxdesign doctor");
  console.log(`Target: ${target}\n`);
  for (const check of checks) {
    console.log(`${check.ok ? "[pass]" : "[fail]"} ${check.name}`);
    console.log(`       ${check.details}`);
  }
  console.log(`\nChecks passed: ${passed}/${checks.length}`);

  if (failed.length === 0) {
    console.log("Status: OK");
    process.exit(0);
  }

  console.log(`Status: Incomplete setup (${failed.length} failed)`);
  console.log("Install or repair with: npx boost-uxdesign");
  process.exit(1);
}

function runInstalledChecks() {
  const manifestRelPath = ".github/.boost-boost-uxdesign.manifest.json";
  if (!exists(manifestRelPath)) {
    addCheck("Installation manifest", false, `Missing ${manifestRelPath}. Run npx boost-uxdesign.`);
    finish();
    return;
  }

  let manifest;
  try {
    manifest = readJson(manifestRelPath);
    if (manifest.package !== "boost-uxdesign" || !Array.isArray(manifest.files)) {
      addCheck("Installation manifest", false, "Manifest package or files list is invalid.");
      finish();
      return;
    }
    addCheck(
      "Installation manifest",
      true,
      `${manifest.files.length} installed paths recorded.`
    );
  } catch (error) {
    addCheck("Installation manifest", false, `Invalid JSON: ${error.message}`);
    finish();
    return;
  }

  const missingFiles = manifest.files.filter((file) => !exists(file));
  addCheck(
    "Installed files",
    missingFiles.length === 0,
    missingFiles.length === 0
      ? "Every path recorded in the manifest exists."
      : `Missing: ${missingFiles.slice(0, 5).join(", ")}${missingFiles.length > 5 ? ", ..." : ""}`
  );

  const prefix = manifest.prefix || "uxdesign";
  const requiredAgents = [
    "ux-ui-expert",
    "design-system-architect",
    "figma-design-auditor",
    "component-inventory-mapper"
  ].map((name) => `.github/agents/${prefix}-${name}.agent.md`);
  const missingAgents = requiredAgents.filter((file) => !exists(file));
  addCheck(
    "Discoverable agents",
    missingAgents.length === 0,
    missingAgents.length === 0 ? `${requiredAgents.length} core agent files are present.` : `Missing: ${missingAgents.join(", ")}`
  );

  const skillCount = countFilesRecursive(".github/skills", (file) => path.basename(file) === "SKILL.md");
  addCheck("Discoverable skills", skillCount >= 13, `Found ${skillCount} SKILL.md files; expected at least 13 core skills.`);

  const promptCount = countFilesRecursive(".github/prompts", (file) => file.endsWith(".prompt.md"));
  addCheck("Discoverable prompts", promptCount >= 6, `Found ${promptCount}; expected at least 6.`);

  const instructionCount = countFilesRecursive(".github/instructions", (file) => file.endsWith(".instructions.md"));
  addCheck("Topic instructions", instructionCount >= 3, `Found ${instructionCount}; expected at least 3.`);
  const hasGlobalGuidance =
    exists(".github/copilot-instructions.md") ||
    countFilesRecursive(".github/instructions", (file) => /-global\.instructions\.md$/.test(file)) > 0;
  addCheck(
    "Global guidance",
    hasGlobalGuidance,
    hasGlobalGuidance ? "Global Copilot guidance is present." : "Missing .github/copilot-instructions.md or a boost global instruction file."
  );

  const designTokenPaths = [
    "docs/design-tokens/palette.json",
    "docs/design-tokens/typography.json",
    "docs/design-tokens/tokens.json",
    "docs/design-tokens/patterns.json",
    "docs/design-tokens/accessibility.md"
  ];
  const missingTokens = designTokenPaths.filter((file) => !exists(file));
  addCheck(
    "Design-token starter files",
    missingTokens.length === 0,
    missingTokens.length === 0 ? "All five starter files are present." : `Missing: ${missingTokens.join(", ")}`
  );

  finish();
}

function runSourceChecks() {
  const requiredPaths = [
    ".github/copilot-instructions.md",
    "agents/ux-ui-expert.agent.md",
    "agents/design-system-architect.agent.md",
    "agents/figma-design-auditor.agent.md",
    "agents/component-inventory-mapper.agent.md",
    "instructions/ux-ui-best-practices.instructions.md",
    "instructions/design-consistency.instructions.md",
    "skills/ux-audit/SKILL.md",
    "skills/design-system-generator/SKILL.md",
    "docs/design-tokens/palette.json",
    "docs/design-tokens/typography.json",
    "docs/design-tokens/tokens.json",
    "docs/design-tokens/patterns.json",
    "docs/design-tokens/accessibility.md"
  ];
  const missingCore = requiredPaths.filter((file) => !exists(file));
  addCheck(
    "Source artifacts",
    missingCore.length === 0,
    missingCore.length === 0 ? `${requiredPaths.length} required source paths are present.` : `Missing: ${missingCore.join(", ")}`
  );

  let platform;
  let boost;
  let pkg;
  try {
    platform = readJson("platform.json");
    boost = readJson("boost.json");
    pkg = readJson("package.json");
    addCheck("JSON manifests", true, "platform.json, boost.json and package.json parse successfully.");
  } catch (error) {
    addCheck("JSON manifests", false, `Invalid JSON: ${error.message}`);
  }

  if (platform && boost && pkg) {
    const agentFiles = platform.agents ?? [];
    const missingAgents = agentFiles.filter((agent) => !agent.file || !exists(agent.file));
    const mismatchedAgents = agentFiles.filter((agent) => {
      if (!agent.file || !exists(agent.file)) return false;
      const source = fs.readFileSync(abs(agent.file), "utf8");
      const name = source.match(/^name:\s*['"]?([^'"\r\n]+)['"]?\s*$/m)?.[1];
      return name !== agent.id;
    });
    addCheck(
      "Agent registry and names",
      missingAgents.length === 0 && mismatchedAgents.length === 0,
      missingAgents.length === 0 && mismatchedAgents.length === 0
        ? `${agentFiles.length} registered agents resolve and their names match their IDs.`
        : `Missing files: ${missingAgents.map((agent) => agent.file).join(", ") || "none"}; mismatched names: ${mismatchedAgents.map((agent) => agent.id).join(", ") || "none"}.`
    );

    const platformSkills = platform.skills ?? [];
    const missingSkills = platformSkills.filter((skill) => !skill.path || !exists(skill.path));
    const coreSkills = boost.coreSkillSet ?? [];
    const missingCoreSkills = coreSkills.filter((file) => !exists(file));
    addCheck(
      "Skill registries",
      missingSkills.length === 0 && missingCoreSkills.length === 0,
      missingSkills.length === 0 && missingCoreSkills.length === 0
        ? `${platformSkills.length} platform skills and ${coreSkills.length} core skills resolve.`
        : `Missing platform skills: ${missingSkills.map((skill) => skill.path).join(", ") || "none"}; missing core skills: ${missingCoreSkills.join(", ") || "none"}.`
    );

    const optionalHallmark = boost.integrations?.hallmark?.enabled === true;
    const hallmarkSkillRegistered = platformSkills.some((skill) => skill.id === "hallmark" && exists(skill.path));
    addCheck(
      "Optional Hallmark bridge",
      !optionalHallmark || hallmarkSkillRegistered,
      optionalHallmark ? "Bridge artifacts are bundled; external engine installation is opt-in." : "Hallmark bridge is disabled."
    );

    addCheck(
      "CLI aliases",
      pkg.bin?.["boost-uxdesign"] === "scripts/install.mjs" &&
        pkg.bin?.["boost-uxdesign-init"] === "scripts/install.mjs" &&
        pkg.bin?.["boost-uxdesign-scaffold"] === "scripts/install.mjs" &&
        boost.cliCapabilities?.init === "boost-uxdesign-init" &&
        boost.cliCapabilities?.doctor === "boost-uxdesign-doctor",
      "Installer aliases in package.json and boost.json must resolve to the canonical installer."
    );
  }

  const fileMinimums = [
    ["evals", 4],
    ["specs", 4],
    ["templates", 6],
    ["examples", 3],
    ["prompts", 6],
    ["evals/fixtures", 10]
  ];
  for (const [directory, minimum] of fileMinimums) {
    const count = countFilesRecursive(directory);
    addCheck(
      `Artifact inventory: ${directory}`,
      count >= minimum,
      `Found ${count} files; expected at least ${minimum}. This is an inventory check, not a behavioral evaluation.`
    );
  }

  addCheck(
    "Traceability and release docs",
    exists("docs/architecture/traceability-matrix.md") && exists("agents/AGENT-INTERACTION.md") && exists("docs/quality/release-checklist.md"),
    "Traceability matrix, interaction guide and release checklist are present."
  );

  finish();
}

const isSourceRepository = exists("package.json") && exists("boost.json") && exists("platform.json");
if (isSourceRepository) runSourceChecks();
else runInstalledChecks();
