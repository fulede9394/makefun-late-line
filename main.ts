// Late Line, Big Laugh — make.fun entry
// Writes one funny late-to-work excuse to /output/entry.txt.
// The excuse is held in a small config object so the text, the gate
// limits and the output path stay in one place.

import { promises as fs } from "node:fs";
import { dirname, join } from "node:path";

interface ExcuseConfig {
  text: string;
  minChars: number;
  maxChars: number;
  outDir: string;
  outFile: string;
}

const excuseConfig: ExcuseConfig = {
  text: "I got stuck behind a hearse, a wedding, and a tractor, so I was late out of respect for the dead, the married, and the slow.",
  minChars: 1,
  maxChars: 140,
  outDir: "/output",
  outFile: "entry.txt",
};

function validate(cfg: ExcuseConfig): void {
  const trimmed = cfg.text.trim();
  if (trimmed.length === 0) throw new Error("excuse must not be blank");
  if (trimmed.length < cfg.minChars || trimmed.length > cfg.maxChars) {
    throw new Error(
      `excuse must be ${cfg.minChars}-${cfg.maxChars} chars, got ${trimmed.length}`,
    );
  }
  if (trimmed.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
}

async function emitExcuse(cfg: ExcuseConfig): Promise<string> {
  validate(cfg);
  await fs.mkdir(cfg.outDir, { recursive: true });
  const target = join(cfg.outDir, cfg.outFile);
  await fs.writeFile(target, cfg.text, "utf8");
  return target;
}

const writtenTo = await emitExcuse(excuseConfig);
console.log(`Wrote excuse (${excuseConfig.text.length} chars) to ${writtenTo}`);
