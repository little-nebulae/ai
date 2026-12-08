import type { Sandbox } from "@vercel/sandbox";

import {
  composeErrorMessage,
  produceAsyncResult,
  UnexpectedError,
} from "@little-nebulae/core";
import { APIError } from "@vercel/sandbox";

import {
  VERCEL_SANDBOX_API_ERROR_ENUM,
  VercelSandboxApiError,
} from "@/sandbox/providers/vercel/errors/api";

interface VercelDeleteSandboxParams extends NonNullable<
  Parameters<Sandbox["delete"]>[0]
> {
  sandbox: Sandbox;
}

export async function vercelDeleteSandbox(
  { sandbox, ...params }: VercelDeleteSandboxParams,
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceAsyncResult({
    tryFn: () => sandbox.delete(params),
    catchFn: (error) => {
      const operation = "delete a sandbox on Vercel";
      if (error instanceof APIError) {
        const responseStatus = error.response.status;
        if (responseStatus === VERCEL_SANDBOX_API_ERROR_ENUM.NOT_FOUND.STATUS) {
          return new VercelSandboxApiError({
            shortCode: "NOT_FOUND",
            cause: error,
          });
        }
        if (
          responseStatus ===
          VERCEL_SANDBOX_API_ERROR_ENUM.INTERNAL_SERVER_ERROR.STATUS
        ) {
          return new VercelSandboxApiError({
            shortCode: "INTERNAL_SERVER_ERROR",
            cause: error,
          });
        }
        return new VercelSandboxApiError({
          shortCode: "UNEXPECTED",
          cause: error,
        });
      }
      return new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
      });
    },
    details: {
      source: "src/sandbox/vercel/operations/delete.ts",
      input: params,
    },
    measurePerf,
  });
}
