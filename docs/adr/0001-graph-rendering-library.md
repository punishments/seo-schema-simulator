# ADR 0001: Graph rendering library

Status: Accepted (owner approved 2026-12-07)

## Context
The knowledge graph is rendered in Constellation mode. Rendering is presentation only; graph data comes from `packages/graph`.

## Decision
Use **Cytoscape.js** for rendering. Keep the graph model in `packages/graph` as pure functions, so the renderer can be replaced without changing data logic.

## Consequences
- Layout is seeded so it is stable between sessions.
- Keyboard focus and a text list equivalent must be built in the app layer (Cytoscape does not provide full screen reader support on its own).
