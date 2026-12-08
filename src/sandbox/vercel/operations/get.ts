import {
  composeErrorMessage,
  produceAsyncResult,
  UnexpectedError,
} from "@little-nebulae/core";
import { APIError, Sandbox } from "@vercel/sandbox";

import { VercelSandboxNotFoundError } from "@/sandbox/vercel/errors/not-found";

export async function vercelGetSandbox(
  params: Parameters<typeof Sandbox.get>[0],
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceAsyncResult({
    tryFn: () => Sandbox.get(params),
    catchFn: (error) => {
      const operation = "get a sandbox on Vercel";
      if (error instanceof APIError) {
        const responseStatus = error.response.status;
        if (responseStatus === 404) {
          return new VercelSandboxNotFoundError({ cause: error });
        }
      }
      return new UnexpectedError({
        message: composeErrorMessage({ operation }),
        cause: error,
      });
    },
    details: {
      source: "src/sandbox/vercel/operations/get.ts",
      input: params,
    },
    measurePerf,
  });
}
