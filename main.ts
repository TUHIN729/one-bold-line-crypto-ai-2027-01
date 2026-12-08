#!/usr/bin/env node
/**
 * One Bold Line: Crypto and AI Predictions for 2027.
 *
 * Writes a single bold, specific, falsifiable prediction for crypto and AI
 * in 2027 to /output/entry.txt. Deterministic, no network access.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION: string =
  "By December 2027, autonomous AI agents will settle more stablecoin payments than all human traders combined — without a human signing any of them.";

// The gate requires 1–200 characters; fail loudly instead of writing an invalid line.
if (PREDICTION.length < 1 || PREDICTION.length > 200) {
  throw new Error(`Prediction is ${PREDICTION.length} characters; must be 1–200.`);
}

const OUTPUT_DIR = "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), PREDICTION + "\n", "utf8");
