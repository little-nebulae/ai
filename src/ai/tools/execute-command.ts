import { tool } from "ai";
import { type } from "arktype";

export const EXECUTE_COMMAND_MAX_TIMEOUT_MS = 120_000;
export const EXECUTE_COMMAND_DEFAULT_TIMEOUT_MS = 30_000;

export const executeCommandTool = tool({
  description: "Execute a command with bash, blocking until completion.",
  inputSchema: type({
    command: "string.nonblank",
    "cwd?": "string.nonblank",
    "timeoutMs?": type("number.integer")
      .moreThan(0)
      .atMost(EXECUTE_COMMAND_MAX_TIMEOUT_MS),
  }),
});
