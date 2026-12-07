import { describe, it, expect } from "vitest";
import { compareToReference, type ReferenceRecord } from "../src/facts.js";

const ORG = "https://clinic.example/#org";

const reference: ReferenceRecord[] = [
  {
    id: ORG,
    status: "verified",
    source: "fictional reference dataset, rev 1",
    fields: { name: "Riverside Family Clinic", telephone: "+1-555-0124" },
  },
];

describe("Layer 5: factual comparison against reference data", () => {
  it("reports a field whose value differs from a verified reference", () => {
    const findings = compareToReference(
      [{ "@id": ORG, "@type": "Organization", name: "Riverside Family Clinic", telephone: "+1-555-0142" }],
      reference,
    );
    expect(findings).toEqual([
      {
        kind: "mismatch",
        id: ORG,
        field: "telephone",
        dataValue: "+1-555-0142",
        referenceValue: "+1-555-0124",
        source: "fictional reference dataset, rev 1",
      },
    ]);
  });

  it("reports nothing when values match after whitespace and case normalization", () => {
    const findings = compareToReference(
      [{ "@id": ORG, name: "  riverside   FAMILY clinic ", telephone: "+1-555-0124" }],
      reference,
    );
    expect(findings).toEqual([]);
  });

  it("does not judge entities that have no reference record", () => {
    const findings = compareToReference(
      [{ "@id": "https://clinic.example/#other", name: "Unknown" }],
      reference,
    );
    expect(findings).toEqual([]);
  });

  it("does not report mismatches against a superseded reference, but flags it", () => {
    const superseded: ReferenceRecord[] = [
      { ...reference[0]!, status: "superseded" },
    ];
    const findings = compareToReference(
      [{ "@id": ORG, telephone: "+1-555-0142" }],
      superseded,
    );
    expect(findings).toEqual([
      { kind: "unverified-reference", id: ORG, source: "fictional reference dataset, rev 1" },
    ]);
  });
});
