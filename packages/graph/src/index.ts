/**
 * Deterministic @id reference resolution for a set of JSON-LD documents.
 * Pure: no DOM, network, or storage. Input is already-parsed JSON objects.
 * Expansion with a full JSON-LD processor is a later layer; this module only
 * resolves explicit { "@id": ... } references against defined @id values.
 */

export interface SourceDocument {
  url: string;
  data: Record<string, unknown>;
}

export interface GraphNode {
  id: string;
  type: string | undefined;
  source: string;
}

export interface GraphEdge {
  from: string;
  property: string;
  to: string;
  state: "resolved";
}

export interface BrokenReference {
  from: string;
  property: string;
  target: string;
}

export interface SchemaGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  brokenReferences: BrokenReference[];
}

function isIdReference(value: unknown): value is { "@id": string } {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    typeof (value as { "@id"?: unknown })["@id"] === "string" &&
    Object.keys(value).length === 1
  );
}

export function buildGraph(documents: SourceDocument[]): SchemaGraph {
  const nodes = new Map<string, GraphNode>();
  const pending: { from: string; property: string; target: string }[] = [];

  for (const doc of documents) {
    const id = typeof doc.data["@id"] === "string" ? doc.data["@id"] : doc.url;
    const type = typeof doc.data["@type"] === "string" ? doc.data["@type"] : undefined;
    if (!nodes.has(id)) {
      nodes.set(id, { id, type, source: doc.url });
    }

    for (const [property, value] of Object.entries(doc.data)) {
      if (property.startsWith("@")) continue;
      if (isIdReference(value)) {
        pending.push({ from: id, property, target: value["@id"] });
      }
    }
  }

  const edges: GraphEdge[] = [];
  const brokenReferences: BrokenReference[] = [];
  for (const ref of pending) {
    if (nodes.has(ref.target)) {
      edges.push({ from: ref.from, property: ref.property, to: ref.target, state: "resolved" });
    } else {
      brokenReferences.push(ref);
    }
  }

  return { nodes: [...nodes.values()], edges, brokenReferences };
}
