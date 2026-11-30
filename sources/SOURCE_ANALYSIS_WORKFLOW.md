# Source intake and analysis — chat-operated workflow

Date: 2026-11-30 · Version 1.0 · Working procedure, not a new project.

## Purpose and boundary
Continue the previous source collection and AI-analysis workflow without requiring its former automated AI-analysis component. The owner supplies a prepared ZIP in ChatGPT; the assistant handles intake, storage, analysis, traceability, and Atlas integration within the current available tools. Knowledge Atlas remains the destination for reviewed knowledge, not a duplicate raw-source store. No requirement to rebuild the earlier software.

## Storage decision
| Material | Intended home | Reason |
|---|---|---|
| Original ZIP, metadata, catalog, transcripts and original analyses as received | Existing worldofwork-atlas-sources source store; preserve original paths and bytes | Reproducibility, provenance, no silent loss |
| New analysis and extracted knowledge | Existing worldofwork-atlas-analysis analysis store, using its actual conventions after inspection | Separate original evidence from interpretation; reuse prior work |
| Reviewed article material, concept mappings, gaps, public source locators | Knowledge-Atlas | Single point of use; keep historical IDs |
| This procedure | Knowledge-Atlas/sources/SOURCE_ANALYSIS_WORKFLOW.md | Discoverable by subsequent assistants |

Actual access check on 2026-11-30: both named legacy repositories returned GitHub API 404; neither appeared in the accessible repository list. This does not establish deletion. Knowledge-Atlas main is accessible and writable and public. The private md-protocol-collection is accessible but is not a source archive. Do not use it as a substitute. Do not publish private source archives, third-party full transcripts without appropriate rights, or sensitive data to the public Atlas. If the intended stores are inaccessible, disclose the blocker and deliver verified local outputs; retain intended destinations in the batch report. Do not claim GitHub persistence until it is confirmed. Do not create a replacement repository or invent paths solely to bypass this issue.

## Procedure (in order)
| Step | Action | Basis / why |
|---|---|---|
| 1. Receive | Identify exact uploaded archive(s), calculate SHA-256, inspect archive directory, sizes, file types and safe paths before extraction. Reject unsafe paths or excessive extraction sizes. | Exact source identity; safe and repeatable intake |
| 2. Inventory | Read the archive's actual catalog, manifests, metadata, IDs, transcript timestamps and previous analysis schema; record missing/corrupt items and duplicates by stable IDs/hashes, not filenames alone. | Use the existing format, avoid duplicate analysis or invented metadata |
| 3. Locate and preserve | Inspect destination repository tree, rules and matching records before writing. Preserve incoming files verbatim where permitted, verify stored hashes/paths; distinguish changed source revisions. If exact bytes cannot be uploaded, state it. | An analysis must remain reproducible; no silent overwrites |
| 4. Reuse | Inspect previous analysis and original supporting passages. Separate usable, unverified, stale and missing analysis; preserve prior versions. | Avoid repeating work; old model labels do not prove correctness |
| 5. Choose analysis method | Choose method based on actual content and quality: transcript/lecture extraction for concepts and claims; procedural extraction for demonstrations; visual review if visuals are essential and available; catalog-only if source content is missing. Record method, alternatives and rationale per source or homogeneous group. | One prompt cannot reliably cover every source type |
| 6. Analyze | Extract meaningful units with original terminology, definitions, explanations, examples, methods, tools, roles, prerequisites, constraints, mistakes, equations and relationships only where supported. Read in context; group coherent passages. Preserve numbers and units. Do not force a fixed number of units/categories. | Knowledge for future articles and practical use, not a count target |
| 7. Evidence | For each unit retain source ID, revision, exact locator (e.g. timestamp range or page), concise evidence/paraphrase, unit type and evidence status. Mark inference separately; distinguish instructor statements from independently verified engineering claims. Flag ASR errors, conflicting claims, missing diagrams and scope limits. | Traceability and error prevention |
| 8. Map and discover | Match against existing Atlas names, aliases, definitions, types and semantic relationships. Mark existing/enrichment/new candidate/conflict/uncertain; never merge by name alone. Record gaps, sources to resolve them, and candidate relationships. Keep navigation separate from semantic relationships. | One coherent Atlas, without arbitrary duplicates or classifications |
| 9. Persist | Save analysis with the established legacy naming/schema (including analysis.md and knowledge.json where applicable); retain exact source revision links and batch report. Update reviewed Atlas content/locators only where warranted. Record destination path, commit and read-back results. | Outputs must be findable, reusable, and verifiable |
| 10. Verify and report | Check source locator validity, schema/required fields, unsupported claims, duplicates, contradictory mappings, count reconciliation and stored files. Report actual coverage, exceptions, unresolved issues and next remaining items. | A commit or a generated file does not prove complete analysis |

## Evidence statuses
Use existing schema values when available; record a mapping rather than replacing them. Distinguish directly source-supported (not independent validation), inference, unclear/unsupported, independently cross-checked, and conflicting. External research must have its own source and must not be passed off as content from the uploaded source. A transcript alone may not establish visual steps. Do not assign a confidence score without explaining its basis.

## Mandatory per-batch work record
Save a separate Markdown file alongside every batch of analysis, with an unambiguous batch ID; prefer the existing naming conventions after inspection. Until a verified destination exists, provide the report locally. Suggested name only: <batch-id>/WORK_REPORT.md.

The report must include:
- Input identity: archive names, hashes, versions, catalog/manifest sources; counts of received, unique, previously analyzed, analyzed now, skipped, failed and remaining, with denominators.
- Actual actions log: action, exact input/source locator, chosen method, why it was chosen over alternatives, result, verification and any limitations. Group repeated actions only when their basis is identical. No fabricated actions or invisible reasoning transcript.
- Storage manifest: original path, destination, repository/branch/commit and byte/hash check or explicit blocker; no claim of storage if not verified.
- Analysis decisions: reuse/reanalysis, chunk boundaries, extraction categories, quality rules, evidence locator method, any external sources and reasons.
- Atlas mapping: source unit IDs, target IDs, relation/type, evidence, new candidate/enrichment/conflict/gap, decision rationale, approval state; include rejected candidates and why.
- Output inventory: analysis files, knowledge data, mappings, gap register, report; exact paths and checks.
- Limitations and remaining work: failures, missing visual/audio evidence, uncertainty, pending checks, unsaved outputs. Distinguish completed actions from plans.

## Acceptance
A batch is received only after intake checks; stored only after destination confirmation; analyzed only for actually read content; mapped only for checked units; independently verified only with applicable external evidence; and approved only by the owner. Partial completion is acceptable when honestly recorded. Keep article writing grounded in these records, not in invented source content.

## First known inputs
A.Shuhayb.zip and HVAC Notebook- كشكول التكييف.zip were supplied in the preceding chat. Previous reports describe a local evidence index and an initial Atlas mapping, but this procedure creation has not reopened or uploaded those archives, and does not certify their earlier counts or analysis. Treat them as the first migration candidates; check actual archive content and prior output before doing duplicate work.

## Method-selection correction — 2026-11-30 (working, not approved)
The original Step 5 mixed extraction targets with analysis methods and did not establish a research-based selection. Do not treat it as a validated method. Before choosing a method, inspect existing domain research as a potential analytical framework, not only as a destination for extracted knowledge.

For HVAC, the consolidated topic contains the Energy Atlas field/system/knowledge relations, World of Work professional roles and 18-stage lifecycle, Forest prerequisites, and HVAC Lab profile links. Their coverage and correctness remain provisional. Research Atlas methods should also be inspected before declaring a new method necessary. The historical recovery files were not available at their default-branch paths in this check; the complete original HVAC dossier has not been recovered or reviewed in this pass.

Candidate methods from external literature:
- Hsieh & Shannon (2005), Three Approaches to Qualitative Content Analysis, https://pubmed.ncbi.nlm.nih.gov/16204405/ — directed approach starts with theory or prior research to guide initial coding; conventional approach develops categories from the material.
- Gale et al. (2013), Using the Framework Method for the Analysis of Qualitative Data in Multi-disciplinary Health Research, https://pmc.ncbi.nlm.nih.gov/articles/PMC3848812/ — permits deductive, inductive or combined analysis.
These are qualitative-research methods, not validated engineering knowledge-extraction pipelines. A combined approach is a candidate, not an adopted or tested protocol. Pilot on the same source passage using an existing-domain framework, open discovery, and a combined pass; compare supported knowledge coverage, missed concepts, unsupported additions, duplicate/incorrect mappings, provenance and effort. Do not equate more extracted units with better analysis. Allow evidence that contradicts the framework. Keep engineering verification separate. Record the domain research version, category definitions, test sample, evaluation and rationale in WORK_REPORT.md. No pilot or full comparative study was conducted for this amendment.

## Claim-level verification — 2026-11-30 (working procedure)
Verify claims individually, not channels wholesale. Distinguish source fidelity (original audio/visual/transcript, locator and ASR quality), interpretation fidelity (context and conditions), technical correctness, and applicability (jurisdiction, edition, equipment model, software version, operating conditions). A speaker's credentials or repeated claims in derivative sources do not establish correctness. Select evidence by claim type: physical laws (textbooks/research/derivation), design methods (engineering handbooks and applicable standards), legal requirements (adopted code and authority), product constraints (model-specific manufacturer documentation), software behavior (version-specific official documentation and reproducible test), measurements (method/calibration/uncertainty), professional experience (contextual case evidence), opinions (attributed). Do not treat recommendations as mandatory; see ASHRAE Technical FAQs https://ashrae.org/technical-resources/technical-faqs and NIST Policy on Metrological Traceability https://www.nist.gov/calibrations/traceability. No fixed number of sources guarantees verification; seek independent applicable evidence, contrary evidence, and explain conflicts rather than voting by source count.

For each claim keep source ID and revision, timestamp/page, original meaning, claim type, stated/implicit conditions (distinguished), exact external reference and edition/section, comparison result, test or calculation where applicable, applicability limits, and decision rationale. Record separate statuses for source fidelity, technical verification, applicability and owner approval. If only transcript available, do not claim audio/visual confirmation. If authoritative text is unavailable, mark unverified; do not infer it from a title. Keep rejected or conflicting claims as provenance, not accepted facts. Prioritize safety, mandatory requirements and design values before routine explanatory claims.

### Demonstrated external check (not full source re-analysis)
Previously recorded claim from HVAC Notebook Reports Generation https://www.youtube.com/watch?v=q16ZaYkTHJE&t=229s (03:49–05:00): individual zone peaks may occur at different times from the coincident aggregate peak. This turn used the previously recorded claim; the original video/audio and archive transcript were not reopened. Independent engineering evidence: 2025 ASHRAE Handbook Fundamentals, SI Ch. 18, section 9.3, https://handbook.ashrae.org/Handbooks/F25/SI/F25_Ch18/F25_Ch18_si.aspx supports the load diversity principle. Illustrative arithmetic only: zone A hourly kW [8,10,6,3,2], zone B [2,3,6,10,8]; sum of individual maxima 20 kW, maximum simultaneous sum 13 kW. This verifies the mathematical distinction, not actual HAP v4.9 report fields or equipment capacity; account for additional system loads and design conditions. Technical principle corroborated; source fidelity not independently rechecked this turn; software-specific behavior and project applicability pending. No canonical records changed or batch-wide verification completed.
