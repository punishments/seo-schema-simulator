import { describe, it, expect } from "vitest";
import { processJsonLd } from "../src/jsonld.js";

const page = {
  "@context": { "@vocab": "https://schema.org/" },
  "@type": "WebPage",
  "@id": "https://clinic.example/services/",
  name: "Services",
};

describe("Layer 2: JSON-LD processing (offline)", () => {
  it("expands a document with a bundled context to full IRIs", async () => {
    const result = await processJsonLd(page);
    expect(result.ok).toBe(true);
    if (result.ok) {
      const node = result.expanded[0] as Record<string, unknown>;
      expect(node["@type"]).toEqual(["https://schema.org/WebPage"]);
      expect(node["@id"]).toBe("https://clinic.example/services/");
    }
  });

  it("reports a processing error for an invalid @id value", async () => {
    const result = await processJsonLd({
      "@context": { "@vocab": "https://schema.org/" },
      "@type": "WebPage",
      "@id": 42,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toMatch(/invalid/i);
  });

  it("refuses to load a remote context, so results never depend on the network", async () => {
    const result = await processJsonLd({
      "@context": "https://schema.org/",
      "@type": "WebPage",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe("loading remote context failed");
  });
});
