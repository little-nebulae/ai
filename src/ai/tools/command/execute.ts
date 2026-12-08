import type { UUID } from "@little-nebulae/core";
import type { Tagged } from "type-fest";

import { UUIDV7Schema } from "@little-nebulae/core";
import { tool } from "ai";
import { type } from "arktype";

export const EXECUTE_COMMAND_MAX_TIMEOUT_MS = 120_000;
export const EXECUTE_COMMAND_DEFAULT_TIMEOUT_MS = 30_000;

export type CommandIdTagName = "CommandId";
export type CommandId = Tagged<UUID<"7">, CommandIdTagName>;
export const CommandIdSchema = UUIDV7Schema.as<CommandId>();

export const ExecuteCommandInputSchema = type({
  command: "string.nonblank",
  "cwd?": "string.nonblank",
  "timeoutMs?": type("number.integer")
    .moreThan(0)
    .atMost(EXECUTE_COMMAND_MAX_TIMEOUT_MS),
});
export type ExecuteCommandInput = typeof ExecuteCommandInputSchema.infer;

export const ExecuteCommandOutputSchema = type({
  commandId: CommandIdSchema,
  exitCode: "number",
  stdout: { isTruncated: "boolean", content: "string" },
  stderr: { isTruncated: "boolean", content: "string" },
  cwd: "string.nonblank",
  durationMs: "number.integer >= 0",
  startedAt: "string.date.iso",
});
export type ExecuteCommandOutput = typeof ExecuteCommandOutputSchema.infer;

export const executeCommandTool = tool({
  description: "Execute a command with bash, blocking until completion.",
  inputSchema: ExecuteCommandInputSchema,
  outputSchema: ExecuteCommandOutputSchema,
});
