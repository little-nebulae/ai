import {
  composeErrorMessage,
  produceAsyncResult,
  UnexpectedError,
} from "@little-nebulae/core";
import { Sandbox } from "@vercel/sandbox";

export async function createVercelSandbox(
  params?: Parameters<typeof Sandbox.create>[0],
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceAsyncResult({
    tryFn: () => Sandbox.create(params),
    catchFn: (error) =>
      new UnexpectedError({
        message: composeErrorMessage({
          operation: "create a sandbox on Vercel",
        }),
        cause: error,
      }),
    details: {
      source: "src/sandbox/vercel/operations/create.ts",
      input: params,
    },
    measurePerf,
  });
}
