import {
  composeErrorMessage,
  produceAsyncResult,
  UnexpectedError,
} from "@little-nebulae/core";
import { APIError, Sandbox } from "@vercel/sandbox";

import {
  VERCEL_SANDBOX_API_ERROR_ENUM,
  VercelSandboxApiError,
} from "@/sandbox/providers/vercel/errors/api";

export async function vercelCreateSandbox(
  params?: Parameters<typeof Sandbox.create>[0],
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceAsyncResult({
    tryFn: () => Sandbox.create(params),
    catchFn: (error) => {
      const operation = "create a sandbox on Vercel";
      if (error instanceof APIError) {
        const responseStatus = error.response.status;
        if (responseStatus === VERCEL_SANDBOX_API_ERROR_ENUM.CONFLICT.STATUS) {
          return new VercelSandboxApiError({
            shortCode: "CONFLICT",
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
      source: "src/sandbox/vercel/operations/create.ts",
      input: params,
    },
    measurePerf,
  });
}
