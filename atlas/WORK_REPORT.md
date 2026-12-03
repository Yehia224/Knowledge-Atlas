# Shared Atlas working build

## Run
From the repository root, run `python3 -m http.server 8000` and open `/atlas/`.
Run `node atlas/test.mjs` for ID preservation, relationship integrity, search and scope checks. With Playwright and Chromium installed, run `node atlas/browser.test.cjs` against that server. Set `ATLAS_TEST_URL` to the base URL or `ATLAS_CHROMIUM_PATH` for a specific browser executable.

## What is unified
- Search, Canvas, topics, project browsing and record detail use the same in-memory index. A URL's `id` selects the same record in every view. Data adapters read already-published snapshots, not raw private archives.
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
- Next data-maintenance milestone: move public datasets to versioned JSON exports under an explicit migration, with legacy pages consuming those exports, once byte/semantic compatibility is verified. This build performs unification at the read layer without destructively migrating the historical pages.

## Product unification pilot
- [One-product model and acceptance gates](PROJECT_MODEL.md): separates source collections, learning paths, contextual lenses and product delivery.
- HVAC has a four-step guided path that links six existing IDs across scientific, engineering, professional and computing contexts. No new entities or graph relationships are asserted by this editorial sequence.
- Existing register issues G03, G04 and G08 are acknowledged in the relevant steps. They remain open in the register; this is a practical mitigation, not approval to rewrite any source record.
- Journey validation rejects missing IDs and incorrect context membership. The browser test follows the HVAC calculation and crosses into the Consultant view of the shared AutoCAD record at mobile width.
