import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const palette = JSON.parse(fs.readFileSync(path.join(root, "docs", "design-tokens", "palette.json"), "utf8"));

function luminance(hex) {
  const channels = hex.match(/[0-9a-f]{2}/gi).map((channel) => parseInt(channel, 16) / 255);
  const linear = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("published palette contrast ratios match their declared foreground/background pairs", () => {
  const white = "#ffffff";
  const pairs = [
    [palette.brand.primary.DEFAULT, palette.brand.primary.contrast.onDefault, palette.brand.primary.contrast.ratio],
    [palette.brand.secondary.DEFAULT, palette.brand.secondary.contrast.onDefault, palette.brand.secondary.contrast.ratio],
    ...Object.values(palette.semantic).map((color) => [color.DEFAULT, color.contrast.onDefault, color.contrast.ratio]),
    ...Object.entries(palette.text).filter(([, color]) => color && typeof color === "object").map(([name, color]) => [
      color.value,
      name === "inverse" ? "#0f172a" : white,
      color.ratio
    ])
  ];

  for (const [foreground, background, label] of pairs) {
    const declaredRatio = Number(label.match(/^\d+(?:\.\d+)?/)[0]);
    assert.ok(
      Math.abs(contrastRatio(foreground, background) - declaredRatio) <= 0.06,
      `${foreground} on ${background}: declared ${label}, calculated ${contrastRatio(foreground, background).toFixed(2)}:1`
    );
  }
});
