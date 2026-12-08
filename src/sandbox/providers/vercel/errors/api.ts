import type { APIError } from "@vercel/sandbox";

import { BaseError } from "@little-nebulae/core";

export const VERCEL_SANDBOX_API_ERROR_ENUM = {
  UNEXPECTED: {
    CODE: "VERCEL_SANDBOX_API_UNEXPECTED_ERROR",
  },
  NOT_FOUND: {
    CODE: "VERCEL_SANDBOX_API_NOT_FOUND_ERROR",
    STATUS: 404,
  },
  CONFLICT: { CODE: "VERCEL_SANDBOX_API_CONFLICT_ERROR", STATUS: 409 },
  INTERNAL_SERVER_ERROR: {
    CODE: "VERCEL_SANDBOX_API_INTERNAL_SERVER_ERROR",
    STATUS: 500,
  },
} as const satisfies Record<
  string,
  { CODE: `VERCEL_SANDBOX_API_${string}_ERROR`; STATUS?: number }
>;

type VercelSandboxApiErrorEnum = typeof VERCEL_SANDBOX_API_ERROR_ENUM;
type VercelSandboxApiErrorShortCode = keyof VercelSandboxApiErrorEnum;

export class VercelSandboxApiError<
  TShortCode extends VercelSandboxApiErrorShortCode,
> extends BaseError<
  VercelSandboxApiErrorEnum[TShortCode]["CODE"],
  APIError<unknown>
> {
  readonly code: VercelSandboxApiErrorEnum[TShortCode]["CODE"];

  constructor({
    message,
    shortCode,
    cause,
  }: {
    message?: string;
    shortCode: TShortCode;
    cause: APIError<unknown>;
  }) {
    super(message ?? cause.message, cause);
    this.name = "VercelSandboxApiError";
    this.code = VERCEL_SANDBOX_API_ERROR_ENUM[shortCode].CODE;
  }
}
