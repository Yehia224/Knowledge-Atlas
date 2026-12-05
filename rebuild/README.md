# Knowledge Atlas — Ground-up build

Open [index.html](index.html) in a browser, including from disk. No account, server, external assets, or previous Atlas app are required. On this branch the previous site and repositories are untouched. There is no deployment.

## Product contract

A reader should be able to search a supported question and get one coherent answer before opening any sources. The learning answer brings the relevant field, roles, mechanisms, methods, tools and outputs together only when they answer that question. Every reusable record has a stable ID, a kind, a considered claim, and source references. A topic composes existing IDs in a useful order; it does not duplicate the record. Views and search aliases do not assert taxonomy or identity. For ambiguous job labels, use responsibilities and handoffs, not an automatic role/occupation merge.

- **Knowledge:** `knowledge.json` holds source references, reusable typed records and two learning topics.
- **Reading:** `shell.html` renders the same answer whether reached by search, permanent link, or another topic. No generated answer covers topics that have not been rebuilt. `index.html` is the self-contained output.
- **Maintenance:** change the source data once, then run `node build.mjs` and `node test.mjs`. Run `node browser.test.cjs` with Playwright installed; set `CHROMIUM_PATH` when using an externally installed browser. New content requires an answer readable on its own, traceable claims, documented limits, an exact-query test, and a cross-topic test when a record is reused.
- **Authority:** initial working content, not canonical taxonomy approval. Existing evidence, provisional records and previous review decisions remain at their source. Only references to the prior public Atlas commit are included. A provenance link does not mean that a whole source project was migrated.

## First working release

| Answer | Integrated material | Covered | Open |
|---|---|---|---|
| HVAC Engineer | MEP article, World of Work roles, Energy trace, HVAC gap audit | Seven roles through one system; workplace, responsibilities, knowledge/tools, outputs and handoffs | Not a role census; role vs occupation overlap, exact software stacks and numeric design case remain open |
| Diagram | Diagram record, Design and Computing lessons, controlled PDF proof | Element vs meaning vs production vs format; review roles; file recovery; measured example | Taxonomy and all exporters not asserted; OCR not tested |

The two answers reuse `drawing` and `tool-work`. These are deliberate connections, not separate projects. Historical work is evidence; it is not an alternate reader path required to complete an answer.

## Single recovery queue

Use this queue to track remaining outcomes. Original source projects do not get parallel copies of the same work.

1. **HVAC:** locate traceable room inputs, calculation and issued output for one worked design case; leave capacity unclaimed without them.
2. **Diagram:** add an explicitly sourced discussion of sequence versus physical flow and verify a grayscale export. Keep private originals private.
3. **Temperature / Measurement:** recover the shared concept and measurement evidence; attach the same record to Heat Transfer and sensor interpretation.
4. **Wider source coverage:** process the unported Work, Energy, Forest/MEP, Research and Design/Computing/MD material against a specific answer or required evidence. Keep unresolved identity and classification questions open. Do not bulk-copy duplicates or claim complete migration.
