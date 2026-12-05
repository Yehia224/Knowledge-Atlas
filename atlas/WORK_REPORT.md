# Shared Atlas working build

## Run
From the repository root, run `python3 -m http.server 8000` and open `/atlas/`.
Run `node atlas/test.mjs` for ID preservation, relationship integrity, search and scope checks. With Playwright and Chromium installed, run `node atlas/browser.test.cjs` against that server. Set `ATLAS_TEST_URL` to the base URL or `ATLAS_CHROMIUM_PATH` for a specific browser executable.

## What is unified
- Search, Canvas and topics read one versioned knowledge store. A URL's `id` selects the same record in every view.
- The homepage sends new exploration and search to the shared interface. Historical routes, source pages, experiments and approved artefacts were left in place.
- The historical graph keeps every old ID, relationship and approval status. An explicit Canvas link to an exactly matching historic record reuses its ID; otherwise the source-specific Canvas record keeps its own ID. The model does not merge records merely because their names resemble each other.
- One project register links World of Work, Energy, Research, Unified Atlas, Forest/MEP, Design Workflow, the HVAC Lab and MD Protocol Collection. Local indexed records and historical references are different: a source link is not a claim that a whole upstream repository was imported.

## Navigation rules
- A **Garden** is an entry perspective. A record may be discoverable from several Gardens; Garden membership does not assert a taxonomy.
- A **Tree** follows existing explicit browse links. A **Branch** is a node with browse children; search can be scoped under it one level at a time while still showing typed links to other areas.
- A **Leaf** has no recorded browse child in that view. It can still have semantic relationships, sources and gaps and can expand in the Canvas. “No children recorded” does not mean “research complete.”
- Recorded, browse, contextual and review relationships are kept distinct. Canvas uses solid lines for typed links and dashed lines for browse, context and review links; the record and relation list show the direction and label.

## Continuity and open evidence
- HVAC working-record gaps and their evidence remain visible. See [original HVAC evidence register](../topics/hvac.html) and [historical recovery notes](../recovery.html).
- The `W:hvac_design_engineer` Role and `E:n_work_roles_01` Occupation have a reversible possible-overlap link, not a synonym or a canonical merge. Their original classifications, IDs and owner-approval status are untouched.
- AutoCAD retains one focus ID when changing between Article, Consultant and Automation contexts. Those context examples remain provisional.
- The missing original 441-node HVAC corpus identified in the recovery record was not retroactively reconstructed. Coverage by record count is neither completeness nor user approval.
- Superseded for the active Atlas: the store migration below replaces the original live adapters. Legacy pages remain historical.

## Product unification pilot
- [One-product model and acceptance gates](PROJECT_MODEL.md): one question, one complete supported answer; collections remain provenance, not required stops.
- Replaced the split HVAC cards with a continuous answer linking heat inputs, load calculation, system selection and the role and deliverable at each point. Sources and related records are optional and the answer says where the examples are incomplete.
- The answer does not make AutoCAD a mandatory design step, does not conflate design drawings with shop drawings, and does not modify or approve original records or G03/G04/G08.
- Tests check the answer stands on its own before opening any source, then verify supporting links and historical record integrity.

## Structural consolidation
- The active Atlas reads the normalized public records and relations in `atlas/knowledge/`; runtime no longer depends on seven historical files or pages. The initializer refuses to overwrite an existing store. The original material and its status are unchanged.
- The products previously labelled as projects act as historical references. Current work shares [one backlog](BACKLOG.md) and one dataset; private originals are not migrated.

## Cross-domain connections
- Added three traversable paths covering Heat to Design, Temperature Measurement, and Diagram to CAD, with trace data in the existing knowledge store. Nine scoped links reuse existing IDs; historic links and approval unchanged.
- The same Temperature record connects measurement to thermal design. Diagram representation and CAD objects remain distinct. Unresolved situations are stated, not filled with generic links or made into mandatory stages.
- Tests cover direction, sources, continuity, mobile navigation, and movement between domains through a shared record.

## Diagram: topic-first and role-first applied
- Topic-first identifies the relationship encoded by the arrow, not just the drawn path. The teaching specimen explicitly says sequence, not physical wiring.
- Role-first adds checked handoffs: communicate the intended meaning in a Caption, associate it with the figure, and inspect the delivered export. These are tasks; job titles are examples, not exclusive assignments.
- Reproduce the A4 proof with a static site running: `ATLAS_TEST_URL=http://localhost:8000 node atlas/diagram-pdf-proof.cjs /tmp/atlas-diagram-proof` with Playwright/Chromium and Python PyMuPDF installed. Both figures come from the same SVG; the alternate PDF uses the lesson's 720×200 PNG. The script asserts native paths and all three labels in the Vector PDF, one image and no native labels in the Raster PDF, and an extractable separate Caption in both. OCR was not run, no original private report was used, and nothing here claims all PDF exporters preserve the same objects.

## HVAC role entry: same answer from Search
- Mobile baseline: the exact query `HVAC Engineer` returned eight records but no unified answer, including two Design Engineer records with distinct identities. The role query now opens the existing answer above optional results. Both the topic and search use the same explanation and sources. Specific Controls searches and unrelated topics still return ordinary search results.
- Connected the existing shop drawing work record to its document output with one scoped, non-canonical handoff. The answer explains the handoff from consultant design to contractor detailing and field use. There is no historic record merge, authority change or added capacity estimate.
