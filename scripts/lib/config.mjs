// Zero-dependency config loader for d2c-guard.config.json.
// Works out of the box with sensible defaults when no config file exists.
import fs from "node:fs";
import path from "node:path";

export const CONFIG_FILENAME = "d2c-guard.config.json";

export const DEFAULT_CONFIG = {
  branches: {
    base: "dev",
    staging: "test",
    production: "main",
  },
  maxPrLines: 400,
  gates: {
    issue: true,
    figma: true,
    playwright: true,
    scopeSeparation: true,
  },
  paths: {
    design: [],
    screen: [],
  },
  hygiene: {
    ignorePaths: [],
    allowHex: [],
  },
};

export function loadConfig(startDir = process.cwd()) {
  try {
    const full = path.join(startDir, CONFIG_FILENAME);
    if (!fs.existsSync(full)) return DEFAULT_CONFIG;
    const raw = JSON.parse(fs.readFileSync(full, "utf8"));
    return {
      branches: { ...DEFAULT_CONFIG.branches, ...(raw.branches || {}) },
      maxPrLines:
        typeof raw.maxPrLines === "number" && raw.maxPrLines > 0
          ? raw.maxPrLines
          : DEFAULT_CONFIG.maxPrLines,
      gates: { ...DEFAULT_CONFIG.gates, ...(raw.gates || {}) },
      paths: {
        design: Array.isArray(raw.paths?.design) ? raw.paths.design : [],
        screen: Array.isArray(raw.paths?.screen) ? raw.paths.screen : [],
      },
      hygiene: {
        ignorePaths: Array.isArray(raw.hygiene?.ignorePaths)
          ? raw.hygiene.ignorePaths
          : [],
        allowHex: Array.isArray(raw.hygiene?.allowHex)
          ? raw.hygiene.allowHex.map((h) => String(h).toLowerCase())
          : [],
      },
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}
