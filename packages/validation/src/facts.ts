/**
 * Layer 5: factual comparison of data against fictional reference records.
 * Deterministic. Entities without a reference record are not judged.
 * Reference records are fictional fixtures, not live or real-world data.
 */

export interface ReferenceRecord {
  /** The @id this record describes. */
  id: string;
  /** Only "verified" records are used to judge data. */
  status: "verified" | "superseded";
  /** Human-readable source for display, e.g. "fictional reference dataset, rev 1". */
  source: string;
  /** Field values to check, keyed by property name. */
  fields: Record<string, string>;
}

export type FactFinding =
  | {
      kind: "mismatch";
      id: string;
      field: string;
      dataValue: string;
      referenceValue: string;
      source: string;
    }
  | { kind: "unverified-reference"; id: string; source: string };

/** Collapse whitespace and case so formatting differences are not reported as facts. */
export function normalize(value: string): string {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

export function compareToReference(
  entities: Record<string, unknown>[],
  references: ReferenceRecord[],
): FactFinding[] {
  const findings: FactFinding[] = [];

  for (const entity of entities) {
    const id = entity["@id"];
    if (typeof id !== "string") continue;
    const record = references.find((r) => r.id === id);
    if (!record) continue;

    if (record.status !== "verified") {
      findings.push({ kind: "unverified-reference", id, source: record.source });
      continue;
    }

    for (const [field, referenceValue] of Object.entries(record.fields)) {
      const dataValue = entity[field];
      if (typeof dataValue !== "string") continue;
      if (normalize(dataValue) !== normalize(referenceValue)) {
        findings.push({
          kind: "mismatch",
          id,
          field,
          dataValue,
          referenceValue,
          source: record.source,
        });
      }
    }
  }

  return findings;
}
