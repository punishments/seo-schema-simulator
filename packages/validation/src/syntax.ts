/**
 * Layer 1: JSON syntax validity, with the location of the first error.
 * Deterministic. Uses the platform JSON parser (RFC 8259 grammar).
 */

export interface SyntaxError {
  message: string;
  /** 1-based line of the error. */
  line: number;
  /** 1-based column of the error. */
  column: number;
  /** 0-based character offset of the error. */
  offset: number;
}

export type SyntaxResult =
  | { ok: true; value: unknown }
  | { ok: false; error: SyntaxError };

/** Convert a character offset in text to a 1-based line and column. */
function locate(text: string, offset: number): { line: number; column: number } {
  const before = text.slice(0, offset);
  const lines = before.split("\n");
  return { line: lines.length, column: (lines[lines.length - 1] ?? "").length + 1 };
}

export function checkJsonSyntax(text: string): SyntaxResult {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (err) {
    if (!(err instanceof SyntaxError)) throw err;

    // V8 reports "... at position N"; when the error is at end of input,
    // the position is the text length.
    const match = /position (\d+)/.exec(err.message);
    const offset = match ? Number(match[1]) : text.length;
    const { line, column } = locate(text, offset);
    return {
      ok: false,
      error: { message: err.message, line, column, offset },
    };
  }
}
