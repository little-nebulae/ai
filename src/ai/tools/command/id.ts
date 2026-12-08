import type { UUID } from "@little-nebulae/core";
import type { Tagged } from "type-fest";

import { UUIDV7Schema } from "@little-nebulae/core";

export type CommandIdTagName = "CommandId";
export type CommandId = Tagged<UUID<"7">, CommandIdTagName>;
export const CommandIdSchema = UUIDV7Schema.as<CommandId>();
