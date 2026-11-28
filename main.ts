import assert from "node:assert/strict";
import { cpSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// Resolve assets beside this entry point, wherever the command is launched.
const sourceRoot = fileURLToPath(new URL(".", import.meta.url));
const submissionRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Keep the dossier within the hand-in's text, screenshot, and app budgets.
const dossierCaps = {
  text_max_bytes: 65536,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function countScreenshots(root: string): number {
  // Match the builder's capture list: visible, regular files directly in screenshots/.
  return readdirSync(join(root, "screenshots"), { withFileTypes: true })
    .filter((entry) => entry.isFile() && !entry.name.startsWith(".")).length;
}

function validateInputs(): void {
  assert(
    lstatSync(join(sourceRoot, "app", "index.html"), { throwIfNoEntry: false })?.isFile(),
    "Cannot hand in: app/index.html must exist as a regular file.",
  );
  assert(
    lstatSync(join(sourceRoot, "screenshots"), { throwIfNoEntry: false })?.isDirectory(),
    "Cannot hand in: screenshots/ must exist as a directory.",
  );
  const captures = countScreenshots(sourceRoot);
  assert(captures >= 3, `Cannot hand in: at least 3 screenshots are required; found ${captures}.`);
}

function stageAssets(): void {
  mkdirSync(submissionRoot, { recursive: true });

  for (const folder of ["app", "screenshots"]) {
    cpSync(join(sourceRoot, folder), join(submissionRoot, folder), { recursive: true });
  }
}

function handIn(): void {
  // Fail before staging anything if the minimum hand-in inputs are absent.
  validateInputs();
  stageAssets();

  // Describe the staged files so the dossier reflects the delivered bundle.
  const dossierBytes = buildDossier(submissionRoot, dossierCaps);
  writeFileSync(join(submissionRoot, "dossier.json"), dossierBytes);

  const appFiles = readdirSync(join(submissionRoot, "app"), {
    recursive: true,
    withFileTypes: true,
  }).filter((entry) => entry.isFile()).length;
  const screenshots = countScreenshots(submissionRoot);
  console.log(
    `Hand-in ready: ${appFiles} app files, ${screenshots} screenshots; ${join(submissionRoot, "dossier.json")}`,
  );
}

handIn();
