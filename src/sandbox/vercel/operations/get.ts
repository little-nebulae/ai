import {
  composeErrorMessage,
  produceAsyncResult,
  UnexpectedError,
} from "@little-nebulae/core";
import { Sandbox } from "@vercel/sandbox";

export async function vercelGetSandbox(
  params: Parameters<typeof Sandbox.get>[0],
  { measurePerf = false }: { measurePerf?: boolean } = {},
) {
  return produceAsyncResult({
    tryFn: () => Sandbox.get(params),
    catchFn: (error) =>
      new UnexpectedError({
        message: composeErrorMessage({
          operation: "get a sandbox on Vercel",
        }),
        cause: error,
      }),
    details: {
      source: "src/sandbox/vercel/operations/get.ts",
      input: params,
    },
    measurePerf,
  });
}
