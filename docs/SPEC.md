# Schema Ops: Product Requirements and Technical Specification

Status: Approved (owner, 2026-12-07). Phase 3 in progress on branch claude/phase3-slice.
Target repository: punishments/seo-schema-simulator (attach pending)

---

## 1. Product summary

Schema Ops is an immersive, calm, game-like training environment for Schema.org, JSON-LD, knowledge graphs, technical SEO, and how structured data relates to search, retrieval (RAG), and LLM systems.

The learner works as an SEO and structured-data specialist at a fictional agency. Each simulated day, fictional client websites change. Some changes are correct, some are broken, and some are ambiguous. The learner diagnoses, decides, fixes, verifies, and explains. The world persists: unresolved problems stay in it, and corrections change later events.

### 1.1 Product principles

1. **Practice over passive reading.** Every lesson ends in a diagnosis, a fix, a decision, or an explanation.
2. **Data-true visuals.** Every graph node, edge, warning, and animation is derived from the actual data model. Nothing decorative is wired to fake state.
3. **Honest labeling.** Each result is tagged as Deterministic (computed by real parsing, validation, or retrieval), Rule-based simulation (fictional, scripted behavior), or Unknown/Implementation-dependent (outside what any tool can establish).
4. **No promises.** The app never implies that schema produces rankings, rich results, AI citations, or automatic LLM consumption. Where Google feature eligibility is taught, it is framed as "eligibility requirements, subject to change, verify against current documentation."
5. **Nonpunitive.** Mistakes are reviewed, not penalized. Retries are unlimited. Missed days create no backlog.
6. **Learner-set difficulty.** The learner chooses their starting knowledge level and can change it at any time. Adaptive adjustments are suggested, never forced.

### 1.2 Out of scope for the vertical slice

- Live LLM calls. Conversational and retrieval-answer behavior is scripted or rule-based for the MVP. LLM-backed behavior is a planned post-MVP layer (see 3.6 and section 13, Phase 5+). Deterministic validation and retrieval are unaffected and stay deterministic.
- Embeddings and hybrid retrieval.
- Quilt mode.
- Multi-client, multi-day incident chains.
- Real Google validator output (the app never claims to be, or to reproduce, Google's validator).
- Team, classroom, or multi-user features.
- Native mobile apps (the web app must be responsive, but native is not planned).

---

## 2. Learning architecture (Lane A: Structured Learning)

### 2.1 Curriculum structure

The curriculum is organized as **Tracks → Modules → Lessons → Challenges**. Each lesson is tagged with competencies. Content is authored as data (Markdown plus JSON for challenge definitions), not hard-coded in components.

Initial track outline (not generated in full yet; only the slice lesson is authored in Phase 3):

| Track | Focus |
|---|---|
| 1. Foundations | JSON syntax vs. JSON-LD meaning; `@context`, `@type`, `@id`; source vs. rendered markup |
| 2. Modeling | Types, properties, expected types, nesting vs. references, `@id` and entity identity |
| 3. Relationships | `publisher`, `author`, `about`, `mainEntity`, `sameAs`, cross-page references |
| 4. Implementation | WordPress, Yoast, WPCode, template-wide markup, plugin conflicts |
| 5. Verification | Validation layers, Google eligibility requirements, factual verification against reference data |
| 6. Retrieval & AI | Indexing, retrieval, evidence sufficiency, what schema can and cannot do |
| 7. Practice & Communication | Prioritization, developer tickets, remediation testing, client briefings, healthcare claims accuracy |

### 2.2 Competencies (assessed separately from lesson completion)

Each competency has its own mastery estimate (0.0 to 1.0) computed from performance evidence.

| Competency | Example evidence |
|---|---|
| C1 Syntax diagnosis | Locates a JSON or JSON-LD syntax error and identifies its cause |
| C2 Modeling | Chooses correct types and properties; identifies a missing or wrong reference |
| C3 Implementation | Produces a correct fix in the Technical view; a remediation test passes |
| C4 Factual verification | Identifies a conflict against reference data (address, hours, service area, license) |
| C5 Graph reasoning | Predicts which entities and edges change after a correction |
| C6 Retrieval analysis | Explains why a query did or did not retrieve the evidence |
| C7 Prioritization | Ranks incidents by impact and evidence; correctly leaves "no action needed" items alone |
| C8 Client communication | Produces an accurate, nontechnical explanation that meets a rubric |

### 2.3 Pedagogical mechanics

- **Retrieval practice:** Each session opens with 1–3 recall items from previously learned material, chosen by a spacing schedule (see 2.4).
- **Interleaving:** Practice sets mix competencies and tracks once the learner passes the first tier.
- **Adaptive scaffolding:** Three scaffold levels per challenge: hint (conceptual), guided step (points to the location), worked example (shows a correct pattern on a different object). Using a higher scaffold level lowers the XP reward but never blocks progress.
- **Actionable feedback:** Feedback names the specific rule or reference that fired, the location of the problem, and one next step. It never says only "wrong."
- **Spacing:** A simple, auditable scheduler (SM-2-style intervals per competency item) decides review timing. Intervals are stored on the server, so they survive across devices.

### 2.4 Difficulty and the learner-set level

- On first launch, the learner chooses a starting level: **Beginner**, **Practitioner**, or **Specialist**. This sets initial scaffolding, incident complexity, and explanation depth.
- The level can be changed at any time from the profile screen.
- The system **suggests** a level change after sustained evidence (for example, three consecutive challenge passes at a level with no scaffolding). The learner accepts or declines. The suggestion never changes the level automatically.
- Demonstrated mastery controls incident complexity and review frequency within the learner's chosen band. The learner-set level is a ceiling and a starting point, not a fixed cap.

### 2.5 Explanation depth (progressive disclosure)

Every concept and result offers three depths:

- **Simple:** One or two sentences, no jargon.
- **Practical:** What to do and why it matters for a real site.
- **Deep Dive:** The specification language, the mechanism, and the relationship to search, knowledge graphs, RAG, and LLM systems.

Each depth tags its content as **Established**, **Implementation-dependent**, **Simulated**, or **Unknown**. Standards and platform documentation are linked at the bottom of each tooltip.

---

## 3. Lane B: Living World

### 3.1 Simulated day and pacing

- A **day** advances only when the player chooses to advance it, or when they complete the day's review queue. No real-time clock drives the world.
- Each day generates **20–50 new or modified structured-data objects** across the fictional client sites.
- Approximately **10–20% of objects require no action.** The learner must be able to recognize and leave these alone without penalty.
- The learner is shown a **manageable subset** of incidents (target: 3–6 per day at the Beginner level). The full set is visible in a world log, but the learner is not required to review all of it.
- Missed days are preserved as-is. Returning after a gap shows a summary of what changed, not a list of overdue tasks.

### 3.2 Incident types

| Type | Example | Deterministic check? |
|---|---|---|
| Syntax failure | Missing comma, unescaped quote in a `description` | Yes (JSON parser error location) |
| Incorrect property | `telephone` used where the expected type rule says otherwise | Yes against bundled schema snapshot |
| Conflicting facts | Two pages give different opening hours | Yes (cross-object comparison) |
| Broken identifier | `publisher` points to an `@id` that does not exist | Yes (graph resolution) |
| Plugin conflict | Two generators emit different `Organization` nodes for the same `@id` | Yes (graph diff) |
| Outdated information | An address matches a reference record marked superseded | Yes against reference data (fictional) |
| New location or service | A new clinic is added; the learner must register it | Partly (schema is valid; registration is a judgment) |
| Cross-page dependency | A template change breaks every article's `author` reference | Yes (template-wide graph analysis) |
| Optional enhancement | Adding `sameAs` links for a profile | Judgment: optional, not required |
| No change needed | A valid object that looks unusual | Yes (valid, no rule fires) |

### 3.3 Incident lifecycle and persistence

Each incident has a state machine:

`Open` → `Surfaced` → `Investigating` → `Proposed fix` → `Fix applied` → `Verified` → `Closed`

Also: `Deferred` (learner chose to postpone), `Ignored` (learner judged no action; recorded as a decision), `Unresolved-persisting` (not surfaced, still in the world).

Rules:

- Objects and incidents are not one-and-done. A closed incident can **resurface**: it reopens when its cause recurs (for example, a template is reverted by a plugin update), when upstream reference data changes (a superseded address), or when a dependent object is later changed. Resurfacing is logged as a new event that references the original incident.
- Objects the learner built earlier can come back for review as the world advances, so schema is maintained, not just created.
- Unresolved issues remain in the world and may compound. Example: a broken `@id` on a template causes a second incident on each page that uses it on the following day.
- Corrections alter subsequent events. A fixed `@id` stops generating downstream incidents and changes retrieval results on the next crawl.
- Surfacing is based on player capability and the learner's chosen level, not on the total count of problems.

### 3.4 Client conversations

- Triggered after or during an investigation (a client email or a call script).
- **MVP implementation:** Scripted with branching. A **conversation interface** is defined from the start so an LLM-backed implementation can be added later without changing the assessment rubric. Each conversation has a fixed set of client questions and a set of acceptable explanation elements. The learner picks from or writes a short response.
- Evaluation is by **rubric**: required elements (what was wrong, what changes, what was not verified, what the client needs to do), prohibited claims (promises about rankings, rich results, or AI citations; overclaiming what schema does), and clarity checks (no unexplained jargon at the Beginner level).
- The rubric is deterministic in the MVP. Free-text and LLM-based conversation and evaluation are planned post-MVP. They will be labeled as LLM-generated, run behind a server-side proxy, and scored against the same rubric so results stay comparable.

### 3.4a Iterative building and optional enhancements

Schema is built up over time, not written once. The learner starts with a minimal valid object and adds detail in deliberate passes, checking the result after each pass.

**Build passes (per object or per site):**

1. **Valid:** The JSON parses (Layer 1), the JSON-LD processes (Layer 2), and the required properties for the type are present (Layer 3).
2. **Identified:** Stable `@id` values exist, and every reference resolves in the graph.
3. **Connected:** Relationships to the entities around it are present (`publisher`, `author`, `isPartOf`, `about`, `mainEntity`, `areaServed`, and others).
4. **Enriched:** Optional properties that add disambiguation or context (for example, `sameAs` links to official profiles, `identifier`, `address` detail, `knowsAbout`, `dateModified`).

Each pass has its own check, so a learner sees what each addition changed in the data and in the graph.

**Enhancement tiers.** Every property the app can suggest is classified as one of:

| Tier | Meaning | Example | Scoring |
|---|---|---|---|
| Required | Schema.org or processing requires it for the type | `@type`, `name` on an `Organization` (where the rule set marks it so) | Missing = validation error |
| Eligibility-relevant | A documented requirement for a specific Google feature, where the feature applies | Required fields for a specific Google result type | Missing = "not eligible for that feature"; verified source and date shown |
| Helpful | Adds clarity or disambiguation with a stated mechanism; no guaranteed outcome | `sameAs` to an official profile, `identifier` for a registered license | Scored as a justified decision; never required |
| Noise | Valid but adds nothing the page or entity needs, or duplicates a source of truth | Repeating the page title as `description` on every node; contradictory `sameAs` | Flagged in review as unnecessary, not as an error |

**Rules for enhancements:**

- A valid object with no enhancements is a correct outcome. The learner is never penalized for omitting an optional property.
- An enhancement must state its mechanism in the app (what it helps a system disambiguate, and what it cannot guarantee).
- Helpful properties must be backed by fictional reference data or a documented purpose. An enhancement that contradicts reference data is a factual-accuracy incident, not an enhancement.
- The learner can choose to add an enhancement or leave it. Both choices are assessed under C7 (prioritization) and C2 (modeling).
- Enhancements are introduced progressively. Beginner scaffolding shows the Required and Eligibility-relevant tiers only; Practitioner and Specialist levels add Helpful suggestions and judgment prompts.

**Revisiting and enhancing earns progress.** Going back to an existing object to add a valid, justified enhancement, or to improve one, earns XP and competency evidence (C2, C7). Safeguards: XP applies only when the change passes all validation layers and states its mechanism; repeated additions to the same object earn diminishing returns; Noise-tier additions earn nothing; and no XP is awarded for changes that only add properties without a stated purpose.

**Iteration in gameplay.** A site can be revisited across days. Later incidents can offer an enhancement pass on an object that was previously only valid, and the learner can see the graph gain edges as they build. Corrections and enhancements both write to the world event log.

### 3.5 Randomization and reproducibility

- Each world has a **seed** chosen at creation. All generation uses a seeded PRNG (no `Math.random`).
- Given the same seed, starting level, and sequence of player decisions, the world reproduces exactly. This is required for tests and for debugging a learner's reported state.
- World generation is pure: `(seed, day, prior world state, player actions) → (new objects, new incidents, new events)`.

---

### 3.6 LLM integration roadmap

- **MVP:** No live LLM calls. Client conversations, retrieval answers, and explanations are scripted or rule-based, and labeled as such in the interface.
- **Post-MVP (priority):** LLM-backed client conversations and LLM-generated answers over the same retrieved evidence. These are the intended direction. The design goal is that an LLM replaces scripted text, not the checks.
- **Always deterministic, regardless of LLM use:** JSON and JSON-LD validation, Schema.org snapshot checks, Google rule checks, graph resolution, BM25 and graph retrieval, and the support check. An LLM may explain a result, but it never decides whether a result is valid.
- **Architecture seam (built in the MVP):** A `ConversationProvider` and an `AnswerProvider` interface, each with a scripted implementation now. Swapping in an LLM later means adding a provider, not changing the assessment or retrieval code.
- **Requirements for the post-MVP LLM layer:** Server-side only (no keys in the browser); prompts and outputs logged for review; output labeled as LLM-generated; scored by the same rubric; a fixed set of evaluation cases to detect regressions when the model changes.

## 4. Knowledge graph

### 4.1 Model

The graph is built from the actual structured data in the world, not from a separate representation.

- **Nodes:** Entities identified by `@id` (Organization, LocalBusiness, WebSite, WebPage, Person, Service, Place, and others as the curriculum grows).
- **Edges:** Property relationships (`publisher`, `author`, `about`, `mainEntity`, `sameAs`, `isPartOf`, `provider`, `areaServed`, and others).
- **Node states:** Valid; referenced but undefined (broken reference); conflicting (two definitions for one `@id`); and factually inconsistent with reference data.
- **Edge states:** Valid; broken (target missing); ambiguous (target type does not match the expected type).

### 4.2 Visual feedback rules

- A new entity appears only when a valid definition is ingested into the source the learner is viewing.
- A valid relationship connects two nodes only when both `@id` targets resolve.
- A broken reference renders as a visible dangling edge, not hidden.
- A correction updates the graph by re-deriving it from data. It never animates a change that did not happen in the data.
- Factual inconsistencies are highlighted by comparison against the reference record, with the source of the reference shown.

### 4.3 Rendering

- **Constellation mode:** Nodes are stars, edges are lines, clusters are grouped by `isPartOf` or site. Layout is force-directed with a fixed random seed so the layout is stable between sessions.
- **Technical mode:** The actual JSON-LD, the `@id` index, the property table, and validation output side by side. This is the source of truth; the other modes are views onto it.
- **Quilt mode:** Deferred. The data model is designed so it can be added without changing the graph model.

Visualization library: a canvas or SVG renderer with a force layout (for example, Cytoscape.js or a custom d3-force layer). Final choice is an implementation decision recorded in an ADR.

---

## 5. Validation and accuracy model

Validation is split into **five distinct layers**. The UI reports each separately so learners do not conflate them.

| Layer | Question answered | Method | Authority |
|---|---|---|---|
| 1. JSON validity | Does it parse? | Standard JSON parser with error location | RFC 8259 |
| 2. JSON-LD processing | Does it expand to valid RDF with no processing errors? | JSON-LD 1.1 processor | W3C JSON-LD 1.1 Recommendation |
| 3. Schema.org modeling | Are types and properties correct, with expected value types and valid nesting? | Validation against a **pinned, bundled Schema.org release snapshot** | Schema.org (version shown in app) |
| 4. Google feature eligibility | Does this meet a specific Google feature's documented requirements? | Rule set with a source URL and a "last verified" date per rule | Google Search Central documentation |
| 5. Factual accuracy | Do the values match verified reference data? | Comparison against fictional reference records (not live data) | Fictional reference dataset |

Additional rules:

- **Retrieval behavior and actual search outcomes are a separate category** and are never computed by Layers 1–5. The app says so explicitly.
- **Currency:** Schema.org snapshot version and Google rule verification dates are displayed in the app. Before Phase 3 build, the Schema.org release and the Google rules used are re-checked against their current sources, and the checked dates are recorded in the repository. Rules whose source cannot be confirmed are marked "unverified" and excluded from scoring.
- **No real validator output:** The app never displays output styled as Google's Rich Results Test or Schema Markup Validator. Its messages are labeled as Schema Ops rule results.

---

## 6. Retrieval and LLM simulation

### 6.1 Pipeline stages

Source → Parsing → Knowledge Representation → Indexing → Retrieval → LLM Context → Generated Answer

Each stage is inspectable and tagged:

| Stage | What the learner can inspect | Tag |
|---|---|---|
| Source | The raw HTML page with source JSON-LD and rendered text | Deterministic |
| Parsing | Extracted JSON-LD blocks, parse errors, expanded terms | Deterministic |
| Knowledge representation | Entities and edges derived from the graph | Deterministic |
| Indexing | Which fields were indexed, and when (per simulated crawl) | Crawl timing is Rule-based simulation; index contents are Deterministic |
| Retrieval | Ranked results for a query under each mode | Deterministic (computed scores) |
| LLM context | The text chunks that would be passed to a model | Deterministic (selection); the model is not run |
| Generated answer | MVP: a rule-based summary of the evidence. Post-MVP: an LLM answer over the same evidence, labeled as such | Rule-based simulation (MVP); LLM output (post-MVP, labeled) |
| Support check | Whether each claim in the answer maps to retrieved evidence | Deterministic |

### 6.2 Retrieval modes (controlled comparison)

Both modes run over **identical source facts**, so differences come from the retrieval method and not the data.

- **Text retrieval:** BM25 over the page text and the flattened JSON-LD string values. Real algorithm, implemented in the app, with parameters shown.
- **Graph-aware retrieval:** Entity lookup by name or alias, then traversal along the graph edges (1–2 hops) to collect related facts. Deterministic.
- **Hybrid retrieval:** Deferred. It will be a documented combination of the two, after the slice.

### 6.3 Progressive discovery

Simulated retrieval agents do not know a page's content until it is **ingested by the simulated crawler**. A change made in the Technical view becomes visible to retrieval only after the next simulated crawl step. The learner sees the lag and why it exists. This is a simulation of crawl timing, not a claim about any real engine's crawl schedule.

### 6.4 Inspection and failure analysis

Learners can inspect:

- Which entities and documents exist.
- Which information was indexed.
- What was retrieved for a query, and the score for each result.
- What evidence reached the model context.
- Whether the generated answer is supported.
- Why retrieval or interpretation failed (for example: the `@id` target was missing so the entity could not be traversed; the fact was in a plugin-generated block that the source did not include).
- How a correction changed subsequent retrieval results.

### 6.5 Boundary statements (shown in the UI)

- "This is a teaching model of a retrieval pipeline. It does not reproduce any search engine's or LLM provider's internal systems."
- "Schema markup can make facts machine-readable. It does not guarantee that any system retrieves, trusts, or cites them."

---

## 7. Gamification

- **XP:** Earned for diagnoses, justified decisions, successful corrections, retrieval analysis, client communication, and correctly leaving no-change items alone. Also earned for revisiting an existing object to add or improve a justified enhancement (section 3.4a), with the same safeguards. XP unlocks environments, clients, tools, and capabilities.
- **Levels:** Derived from total XP. Levels unlock new tools and client types, not harder penalties.
- **Competency mastery:** Separate from XP. Controls complexity and review frequency.
- **Achievements:** Defined as data with explicit criteria. Examples: "Found the broken reference without a hint"; "Correctly left three valid objects alone in one day." Achievements never expire.
- **Investigations:** Unlockable multi-step scenarios, introduced in later phases.
- **Retries:** Unlimited. No streak resets. Missed days create no backlog.

---

## 8. Practical technical SEO workflows (scope by phase)

Slice scope: one WordPress-style template-level scenario with a source-vs-rendered comparison and a single developer ticket.

Later phases: Yoast and WPCode implementation, plugin conflicts, template-wide maintenance, healthcare content and claims accuracy (fictional, with an explicit claims-review rubric), developer tickets with remediation tests, client briefings, and AI-search hypotheses with stated evidence limitations.

Healthcare content: fictional clinics only. The app teaches claims accuracy (for example, not marking up unsupported treatment claims) and never gives medical content as fact.

---

## 9. Architecture

### 9.1 Module boundaries

```
packages/
  curriculum/      Authored lesson and challenge content (data + schema). No UI.
  world/           Seeded world simulation: objects, incidents, day advance. Pure functions.
  graph/           Builds the knowledge graph from world data. Pure functions.
  jsonld/          Parsing, JSON-LD processing, Schema.org snapshot validation, reference-data comparison. Pure functions.
  retrieval/       BM25, graph-aware retrieval, crawl simulation, pipeline stages. Pure functions.
  assessment/      Competency model, scoring, rubrics, spacing scheduler. Pure functions.
  progression/     XP, levels, achievements, difficulty suggestions. Pure functions.
  schema-data/     Pinned Schema.org snapshot and Google rule set, with source and verification metadata.
apps/
  web/             React UI: presentation only. Consumes the packages above.
  api/             Server: auth, persistence, sync, export/import.
```

Rule: `packages/*` (except `api`) have no DOM, network, or storage dependencies. This makes them unit-testable and reproducible. The presentation layer never computes validation or retrieval results itself; it displays results from these packages.

### 9.2 Data flow

1. The world module produces a day's objects and incidents from `(seed, day, state, actions)`.
2. The jsonld module validates each object across all five layers.
3. The graph module derives nodes and edges from valid and invalid data alike.
4. The retrieval module indexes what the crawl simulation has ingested and answers queries.
5. The assessment module records each learner action as evidence against competencies.
6. The progression module updates XP, achievements, and suggested difficulty.
7. The API persists the state transition and the evidence event.

### 9.3 Persistence model (PostgreSQL)

Core tables, drafted for review:

- `players` (id, email, created_at, chosen_level, current_level)
- `sessions_auth` (magic-link tokens, hashed; expiry)
- `worlds` (id, player_id, seed, current_day, created_at)
- `world_objects` (id, world_id, day_created, source_site, payload JSONB, status)
- `incidents` (id, world_id, type, state, object_refs, day_opened, day_closed, payload JSONB)
- `world_events` (append-only log: id, world_id, day, kind, payload JSONB, created_at). This is the reproducibility and history record.
- `learner_actions` (append-only evidence: id, player_id, world_id, competency, item_ref, outcome, scaffold_level, created_at)
- `competency_state` (player_id, competency, mastery, review_due, interval, ease)
- `achievements` (player_id, achievement_id, awarded_at)
- `curriculum_progress` (player_id, lesson_id, completed_at). Kept separate from competency mastery by design.

Design notes:

- Lesson completion and competency mastery are separate tables, so completion can never silently count as competence.
- The append-only `world_events` and `learner_actions` tables support review of past mistakes and reproducible debugging.
- Schema versions are stored with the content they were generated under, so later content changes do not rewrite history.

### 9.4 Export and import

- Player-triggered JSON export of the full player state (player profile, worlds, events, competency state, achievements, curriculum progress).
- Import validates the export's schema version and merges into an empty account only, to avoid silent overwrites. Merge-into-existing is deferred.

---

## 10. Recommended technology stack

| Concern | Choice | Notes |
|---|---|---|
| Language | TypeScript (strict) throughout | Shared types across packages |
| Monorepo | pnpm workspaces | Packages above |
| Frontend | React + Vite | Presentation only |
| Styling | CSS Modules or Tailwind with design tokens | Calm palette; reduced-motion aware |
| Graph rendering | Cytoscape.js or d3-force on SVG/canvas | ADR to confirm |
| Backend | Node.js + Fastify (or Hono) | Small, typed API |
| Database | PostgreSQL (Neon or Supabase for hosting; Docker locally) | Migrations via Drizzle or Prisma (ADR) |
| Auth | Email magic-link sign-in; hashed single-use tokens | Session cookies, HttpOnly, SameSite |
| Email delivery | Transactional email provider (for example, Postmark or Resend) | Needed for magic links |
| JSON-LD | jsonld.js (JSON-LD 1.1 processing) | Layer 2 validation |
| Schema.org | Pinned snapshot from schema.org release files, bundled | Version displayed |
| Retrieval | BM25 implemented in-package; no external search service | Deterministic and inspectable |
| Testing | Vitest (unit, property-based for world determinism); Playwright (end-to-end, accessibility) | axe-core for automated a11y checks |
| Hosting | Frontend on Vercel or Cloudflare Pages; API on Fly.io or Render | Decide at Phase 3 |
| CI | GitHub Actions: typecheck, unit tests, e2e, a11y, schema snapshot check | Blocks merge on failure |

Decisions requiring an ADR before build: graph library, ORM choice, email provider, hosting split.

---

## 11. Accessibility

Target: **WCAG 2.2 AA**.

- Full keyboard operation for every interaction, including graph navigation (focusable nodes, arrow-key traversal, and a text list equivalent of the graph).
- The graph is never the only representation of information: Technical mode and a textual summary carry the same data.
- Color is never the only signal (icons and labels accompany status colors). Contrast meets AA in both themes.
- `prefers-reduced-motion` disables non-essential animation; all state changes remain visible.
- Screen reader support: landmarks, labeled controls, live regions for feedback, and accessible names for graph nodes.
- Text scaling to 200% without loss of content.
- Automated checks (axe-core) in CI; manual screen reader testing before the Phase 4 validation.

---

## 12. Testing and validation approach

- **Educational correctness:** Each lesson's claims are reviewed against the cited standard or documentation, with the review date recorded.
- **Technical accuracy:** Snapshot tests for the Schema.org and Google rule sets. The CI check fails if the pinned snapshot is changed without a version and verification date update.
- **Determinism:** Property-based tests that the same seed and actions yield identical worlds, incidents, and graph outputs.
- **Persistence:** Tests that a session can be ended and resumed on a new device with identical state; export → import round trip.
- **Functionality:** End-to-end tests for the slice flow.
- **Accessibility:** axe-core in CI; keyboard-only and screen reader walkthroughs in Phase 4.
- **UX:** Playtest with at least three learners at different starting levels before expanding content.

---

## 13. Phased implementation plan

### Phase 3 — Vertical slice (the only build target until approved)

Delivers one complete experience connecting:

1. **A lesson:** "Organization and WebPage `@id` relationships." The learner reads a short, practical explanation (Simple → Practical → Deep Dive). The lesson also walks through the build passes in section 3.4a: start with a valid minimal object, add identity and connection, then consider one optional enhancement and see what it changes in the graph.
2. **Practical remediation:** On a fictional clinic site, the `publisher` on the WebPage references an `@id` that does not exist. The learner fixes it in Technical mode, and the JSON syntax, JSON-LD processing, and graph checks re-run. A remediation test confirms the fix.
3. **Live knowledge graph:** Constellation mode shows the broken edge before the fix and the resolved edge after.
4. **A simulated retrieval outcome:** A query for the clinic's organization name runs through text retrieval and graph-aware retrieval over the same facts. Before the fix, the graph-aware path cannot traverse to the publisher. After the fix and the next simulated crawl, both paths return the evidence. The learner sees each pipeline stage and its tags.
5. **A contextual client interaction:** A scripted client email asks why the search tool shows the wrong publisher. The learner writes or selects a response, which is scored against the rubric.
6. **Progress:** Persisted to the server. Competency C2, C3, C5, and C6 receive evidence. Lesson completion is recorded separately.
7. **Contextual education:** Tooltips for each stage with the four required elements (visual, technical, relationship to search/graph/RAG/LLM, and status tag), plus linked sources.

Slice exit criteria:

- Works end-to-end on a fresh account and across a session restart.
- Keyboard-only completion with no axe-core violations on the slice screens.
- Every visual state is derived from data (verified by a test that compares rendered graph to the graph module's output).
- Every explanation tag is present and correct.
- No text on any screen implies rankings, rich results, or AI behavior.

### Phase 4 — Validation

Educational, technical, persistence, functionality, accessibility, and UX validation as described in section 12. Output: a report with findings and a go/no-go recommendation for broader development.

### Phase 5+ — Expansion (after validation only)

Order to be decided after Phase 4. Candidates: remaining Track 1–3 lessons; Track 4 implementation scenarios; Quilt mode; multi-day incident chains; investigations; LLM-backed client conversations and answer generation (behind a server proxy, labeled, scored against the same rubric; first post-MVP priority); hybrid retrieval.

---

## 14. Open risks and decisions

| # | Item | Impact | Proposed handling |
|---|---|---|---|
| R1 | Google eligibility rules change frequently | Accuracy | Per-rule source URL and verification date; unverified rules excluded from scoring |
| R2 | Schema.org snapshot drifts from current release | Accuracy | Pinned snapshot with version shown; re-check before Phase 3 build |
| R3 | Learners may read the simulation as real search behavior | Trust | Boundary statements and status tags on every retrieval result |
| R4 | Scope creep from the full vision | Delivery | Vertical slice is the only build target until Phase 4 review |
| R5 | Email deliverability for magic links | Onboarding | Provider with good deliverability; dev-only log transport for testing |
| R6 | Fictional healthcare content read as medical advice | Safety | Clear fictional labeling; claims-accuracy lessons only |
| D1 | Graph library choice | Architecture | ADR before Phase 3 |
| D2 | ORM choice (Drizzle vs. Prisma) | Architecture | ADR before Phase 3 |
| D3 | Email provider | Architecture | ADR before Phase 3 |
| D4 | Hosting split | Ops | Decide at Phase 3 start |
| D5 | Repository attachment | Process | Attach `punishments/seo-schema-simulator` with push access; retry needed |

---

## 15. Approval requested

Please confirm, or redirect, these before Phase 3 begins:

1. The specification above, including the five-layer validation split and the Phase 3 slice definition.
2. The stack in section 10 (TypeScript, React, Vite, Fastify, PostgreSQL, magic-link auth).
3. That Phase 3 starts once the repository is attached and the four ADRs (D1–D4) are recorded.


---

## 16. Decisions recorded at approval

- Specification approved, with the revisions in commits 06aeda7, b270933, and d447345.
- ADRs 0001-0004 accepted.
- Helpful enhancements award XP only. They do not count toward competency mastery (C2, C7) until playtesting supports it.
