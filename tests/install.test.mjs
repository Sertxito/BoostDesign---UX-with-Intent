import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const installer = path.join(root, "scripts", "install.mjs");
const doctor = path.join(root, "scripts", "doctor.mjs");

function runNode(script, args, cwd) {
  return spawnSync(process.execPath, [script, ...args], {
    cwd,
    encoding: "utf8"
  });
}

test("installs discoverable assets and the doctor validates the consumer layout", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "boost-uxdesign-install-"));
  try {
    const installResult = runNode(installer, ["--target", target], root);
    assert.equal(installResult.status, 0, installResult.stderr || installResult.stdout);

    const installedAgent = path.join(target, ".github", "agents", "uxdesign-ux-ui-expert.agent.md");
    const agentText = fs.readFileSync(installedAgent, "utf8");
    assert.match(agentText, /^name:\s*'uxdesign-ux-ui-expert'$/m);
    assert.ok(fs.existsSync(path.join(target, "docs", "design-tokens", "palette.json")));

    const checkResult = runNode(installer, ["--check", "--target", target], root);
    assert.equal(checkResult.status, 0, checkResult.stderr || checkResult.stdout);

    const doctorResult = runNode(doctor, [], target);
    assert.equal(doctorResult.status, 0, doctorResult.stderr || doctorResult.stdout);
    assert.match(doctorResult.stdout, /Status: OK/);
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("does not overwrite a consumer's existing design-token file", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "boost-uxdesign-preserve-"));
  try {
    const palettePath = path.join(target, "docs", "design-tokens", "palette.json");
    fs.mkdirSync(path.dirname(palettePath), { recursive: true });
    fs.writeFileSync(palettePath, '{"consumer":"owned"}\n');

    const result = runNode(installer, ["--target", target], root);
    assert.equal(result.status, 0, result.stderr || result.stdout);
    assert.equal(fs.readFileSync(palettePath, "utf8"), '{"consumer":"owned"}\n');
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("doctor reports a malformed installation manifest without crashing", () => {
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "boost-uxdesign-invalid-manifest-"));
  try {
    const manifestPath = path.join(target, ".github", ".boost-boost-uxdesign.manifest.json");
    fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
    fs.writeFileSync(manifestPath, JSON.stringify({ package: "boost-uxdesign", files: null }));

    const result = runNode(doctor, [], target);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /Manifest package or files list is invalid/);
    assert.doesNotMatch(result.stderr, /TypeError/);
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});
