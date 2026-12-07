import { describe, it, expect } from "vitest";
import { checkJsonSyntax } from "../src/syntax.js";

describe("Layer 1: JSON syntax", () => {
  it("accepts valid JSON and returns the parsed value", () => {
    const result = checkJsonSyntax('{"@type": "WebPage", "name": "Services"}');
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toEqual({ "@type": "WebPage", name: "Services" });
  });

  it("reports the line and column of a missing comma", () => {
    const text = [
      "{",
      '  "@type": "WebPage"',
      '  "name": "Services"',
      "}",
    ].join("\n");
    const result = checkJsonSyntax(text);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.line).toBe(3);
      expect(result.error.column).toBe(3);
      expect(result.error.message.length).toBeGreaterThan(0);
    }
  });

  it("reports an unescaped quote inside a string value", () => {
    const text = '{"description": "Dr. "Lee" practices here"}';
    const result = checkJsonSyntax(text);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.line).toBe(1);
  });

  it("reports the position of an error at the end of input", () => {
    const result = checkJsonSyntax('{"name": "x"');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.line).toBe(1);
  });
});
