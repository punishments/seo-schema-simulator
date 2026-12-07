/**
 * Layer 2: JSON-LD 1.1 processing (expansion), offline.
 * Remote contexts are never fetched. Documents must use inline contexts,
 * so results do not depend on the network or on a third-party server.
 */
import jsonld from "jsonld";

export interface ProcessingError {
  /** JSON-LD error code, e.g. "loading remote context failed". */
  code: string;
  message: string;
}

export type ProcessingResult =
  | { ok: true; expanded: unknown[] }
  | { ok: false; error: ProcessingError };

/** Refuses every remote load, so processing is fully offline. */
const offlineDocumentLoader = async (url: string): Promise<never> => {
  const err = new Error(`remote document not loaded offline: ${url}`) as Error & {
    code: string;
  };
  err.code = "loading remote context failed";
  throw err;
};

export async function processJsonLd(document: unknown): Promise<ProcessingResult> {
  try {
    const expanded = (await jsonld.expand(
      document as Parameters<typeof jsonld.expand>[0],
      { documentLoader: offlineDocumentLoader },
    )) as unknown as unknown[];
    return { ok: true, expanded };
  } catch (err) {
    // jsonld.js reports the JSON-LD error code in details.code (and sometimes
    // in details.cause.code); the top-level name is the error class.
    const e = err as {
      name?: string;
      message?: string;
      details?: { code?: string; cause?: { code?: string } };
    };
    return {
      ok: false,
      error: {
        code: e.details?.code ?? e.details?.cause?.code ?? e.name ?? "unknown",
        message: e.message ?? String(err),
      },
    };
  }
}
