import { type } from "arktype";

import { CommandIdSchema } from "@/ai/tools/command/id";

export const GetCommandInputSchema = type({
  id: CommandIdSchema,
  truncateOutput: "boolean = true",
});
export type GetCommandInput = typeof GetCommandInputSchema.infer;
