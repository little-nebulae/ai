import type { APIError } from "@vercel/sandbox";

import { BaseError } from "@little-nebulae/core";

export const VERCEL_SANDBOX_INTERNAL_ERROR_CODE =
  "VERCEL_SANDBOX_INTERNAL_ERROR";
export type VercelSandboxInternalErrorCode =
  typeof VERCEL_SANDBOX_INTERNAL_ERROR_CODE;

export class VercelSandboxInternalError extends BaseError<
  VercelSandboxInternalErrorCode,
  APIError<unknown>
> {
  readonly code = VERCEL_SANDBOX_INTERNAL_ERROR_CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: APIError<unknown>;
  }) {
    super(message ?? cause.message, cause);
    this.name = "VercelSandboxInternalError";
  }
}
