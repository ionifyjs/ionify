#!/usr/bin/env node
import {
  init_esm_shims
} from "./chunk-N7RHLGQS.js";

// src/cli/utils/logger.ts
init_esm_shims();
import chalk from "chalk";
function logInfo(message) {
  console.log(chalk.cyan(`[Ionify] ${message}`));
}
function logWarn(message) {
  console.warn(chalk.yellow(`[Ionify] ${message}`));
}
function namedRefusalText(err) {
  if (!(err instanceof Error) || typeof err.message !== "string") return null;
  const code = err.code;
  if (typeof code !== "string" || !/^IONIFY_[A-Z0-9_]+$/.test(code)) return null;
  return err.message.startsWith(`${code}: `) && err.message.length > code.length + 2 ? err.message : null;
}
function logError(message, err) {
  console.error(chalk.red(`[Ionify] ${message}`));
  if (!err) return;
  const refusal = namedRefusalText(err);
  console.error(refusal ?? err);
}

export {
  logInfo,
  logWarn,
  logError
};
