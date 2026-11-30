# Article 001 — MEP: An Overview — WORK_REPORT
2026-11-30 · v0.1 · pending owner review

## Inputs and method
- Read AGENTS.md (article-led rules), current explore.html embedded dataset and workspaces.html Forest G0 records, and reopened original Forest handoff at commit c4414da317700d1a37f83a76b669861bfce7136b, handoffs/FOREST_MEP_GATE_TREE_CURRENT.md, blob 1ae129446ec1ae0bef63ca56c20c6cf1c685f573, sections G0.1–G0.5 and G3/G4. Used purpose, scope, context and interaction boundaries. Original private handoff not reproduced.
- Reused W:energy, W:mep_ecosystem, W:mep_functions, W:hvac_lifecycle, W:cooling_loads, company/role records and E:t_engineering_building plus its four field nodes. Original role descriptions are shallow; the article's example outputs synthesize those descriptions with the lifecycle. They are illustrative, not verified hiring requirements.
- Checked public web search results for CIBSE What is Building Services and CIBSE Guides, Autodesk MEP/Revit, WBDG Commissioning and Project Performance Requirements, Carrier HAP and sample reports. Article links exact public pages. Not full standards review or job-market survey. Sources confirm scope, tools and lifecycle concepts, not an exhaustive classification. No new source-archive analysis performed.
- Chose building/use → service/scope → interaction → work → companies/roles/tools → context because it connects existing nodes to a familiar practical purpose instead of leading with a taxonomy. Used schematic vector drawings rather than fabricate actual building documentation. English headings/terms, Egyptian Arabic explanations with bidi isolation for key inline terms.
- Article is a working overview, not final engineering instructions; no numeric engineering design assumptions. Existing node links retained. No canonical IDs created or changed.

## Findings and follow-up
| ID | Observation / affected record | Evidence | Decision / status |
|---|---|---|---|
| MEP-01 | E:t_engineering_building combines Building Services Engineering / MEP in one navigation label; W:energy combines Energy / MEP / HVAC. | Forest G0.3–G0.4 explicitly distinguishes scopes; CIBSE wider coverage; Autodesk MEP acronym. | Preserve navigation IDs; distinguish in article. Investigate independent MEP and Building Services Engineering concept identities before canonical edits. Open classification/identity issue. |
| MEP-02 | Fire Protection Engineering E:n_engineering_building_03 vs W:fire_protection_mep function. | Original records and Forest G0 critical boundaries. | Distinguish discipline from organizational function; investigate scope across actual projects, jurisdictions and organizations. No demonstrated contradiction between external sources. Open. |
| MEP-03 | Engineering Field, Occupation, Work Activity, Software and Skill used as classification/relationship concepts; their independent records/identity have not been established in current exact-label search. | Prior explore.html check; type attributes exist. | Do not create duplicates or change type scheme without semantic inventory. Article distinguishes them; open discovery/identity gap. |
| MEP-04 | HAP and Revit do not appear as exact-label records in current dataset; software–task–role relations not yet grounded at required detail. | Full current exact-label scan; official Carrier and Autodesk pages cited. | Link official references; candidates for nodes/relations subject to synonym search and mapping. HAP source archive provides potential evidence; not reanalyzed. Open. |
| MEP-05 | W:hvac_design_engineer and E:n_work_roles_01 same label but role vs occupation; generic workflow. | Original records; W:hvac_lifecycle. | Preserve both; article uses W role for contextual example. Link HVAC topic existing G08, no duplicate resolution. Open. |
| MEP-06 | Lifecycle sequence can imply commissioning happens only at the end. | W:energy stage list; WBDG Building Commissioning: The Process. | Article explicitly distinguishes commissioning throughout lifecycle; do not silently alter original stage sequence. Related correction candidate open. |
| MEP-07 | Role/company/skill requirements vary, no actual company-specific evidence gathered this pass. | Original role records and Forest context; no job posting comparison. | Treat role table as typical illustrative examples, not mandatory qualifications. Future research may use actual company job descriptions and project case studies. Open. |
| MEP-08 | Full prior 441-node HVAC corpus remains unavailable in recovered package. | recovery.html. | Absence claims limited to current dataset; preserve existing HVAC G09. Open. |

No confirmed external source conflict discovered in this limited review. Potential classification differences recorded without inventing disagreement. Issues MEP-01, 02, 03, 04 and 07 are non-blocking for an overview framed as examples; MEP-06 wording corrected in article. Reuse findings in later articles/analysis. No separate research project or duplicate source inventory.

## Outputs and checks
- articles/mep.html: article, original schematic visuals, source links, existing node links, practical examples.
- articles/mep/WORK_REPORT.md: this record.
- Homepage learning section links to articles/mep.html. All 19 distinct linked Atlas node IDs matched the current dataset; corrected coordination activity link and clarified power-supply arrow. Repository files read back. Live browser rendering and deployment not established by file checks; owner review pending.
