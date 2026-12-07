import { describe, it, expect } from "vitest";
import { buildGraph } from "../src/index.js";

const ORG = "https://clinic.example/#org";
const PAGE = "https://clinic.example/services/";

const page = {
  "@type": "WebPage",
  "@id": PAGE,
  name: "Services",
  publisher: { "@id": ORG },
};

const org = {
  "@type": "Organization",
  "@id": ORG,
  name: "Riverside Family Clinic",
};

describe("buildGraph: @id reference resolution", () => {
  it("reports a broken reference when the target @id is not defined", () => {
    const graph = buildGraph([{ url: PAGE, data: page }]);

    expect(graph.brokenReferences).toEqual([
      { from: PAGE, property: "publisher", target: ORG },
    ]);
    expect(graph.edges).toEqual([]);
  });

  it("resolves the reference once the target is defined", () => {
    const graph = buildGraph([
      { url: PAGE, data: page },
      { url: "https://clinic.example/", data: org },
    ]);

    expect(graph.brokenReferences).toEqual([]);
    expect(graph.edges).toEqual([
      { from: PAGE, property: "publisher", to: ORG, state: "resolved" },
    ]);
  });

  it("lists each entity once by @id with its source url", () => {
    const graph = buildGraph([
      { url: PAGE, data: page },
      { url: "https://clinic.example/", data: org },
    ]);

    expect(graph.nodes.map((n) => n.id).sort()).toEqual([ORG, PAGE].sort());
    expect(graph.nodes.find((n) => n.id === ORG)?.source).toBe(
      "https://clinic.example/",
    );
  });
});
