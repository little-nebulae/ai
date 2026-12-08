import type { Sandbox } from "@vercel/sandbox";
import type {
  ExcludeStrict,
  ExtractStrict,
  OverloadParameters,
} from "type-fest";

export type VercelSandboxRunCommandParams = ExcludeStrict<
  OverloadParameters<Sandbox["runCommand"]>[0],
  string
>;

export type VercelSandboxRunDetachedCommandParams = ExtractStrict<
  VercelSandboxRunCommandParams,
  { detached: true }
>;

export type VercelSandboxRunNonDetachedCommandParams = ExtractStrict<
  VercelSandboxRunCommandParams,
  { detached?: false }
>;
