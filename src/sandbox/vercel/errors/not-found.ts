import type { APIError } from "@vercel/sandbox";

import { BaseError } from "@little-nebulae/core";

export const VERCEL_SANDBOX_NOT_FOUND_ERROR_CODE =
  "VERCEL_SANDBOX_NOT_FOUND_ERROR";
export type VercelSandboxNotFoundErrorCode =
  typeof VERCEL_SANDBOX_NOT_FOUND_ERROR_CODE;

export class VercelSandboxNotFoundError extends BaseError<
  VercelSandboxNotFoundErrorCode,
  APIError<unknown>
> {
  readonly code = VERCEL_SANDBOX_NOT_FOUND_ERROR_CODE;

  constructor({
    message,
    cause,
  }: {
    message?: string;
    cause: APIError<unknown>;
  }) {
    super(message ?? cause.message, cause);
    this.name = "VercelSandboxNotFoundError";
  }
}
