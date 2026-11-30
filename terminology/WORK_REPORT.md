# Terminology reference — WORK_REPORT
2026-11-30 · v0.1 · pending review

## Basis and method
Read current explore.html blob 385800b54c77dda6b455d778b6ec22d891c6e941, 913 records. Counted exact type strings without normalization: 174 distinct labels. Preserved casing, compound labels, group counts, and up to three actual examples per label. This is a usage inventory, not a taxonomy. Initial 14 working definitions selected from current article/classification questions. Cambridge supplies ordinary-language senses; UNESCO education-specific terminology, ILO ISCO occupations/jobs, ESCO skills/competence, SEBoK system/model. Definitions are paraphrases and explanatory examples are synthesis; not universal authoritative definitions. W3C SKOS Primer https://www.w3.org/TR/skos-primer/ informs the distinction between labels, definitions and scope notes; no adoption of RDF or formal ontology asserted. IDs TERM-* are reference entries, not canonical Atlas IDs. Related links are comparison links only.

## Findings
- TERM-01: Field and Discipline overlap in UNESCO education usage; no universal ordering established. Preserve both and record context.
- TERM-02: ROLE vs occupation; W:hvac_design_engineer and E:n_work_roles_01 need contextual identity resolution; no merge.
- TERM-03: Skill category is present (R:R03-E086); individual skill, task, competence and software need separation; no inference of job requirements.
- TERM-04: Compound labels (DISCIPLINE / PROCESS, COMPANY / STAKEHOLDER, DEPARTMENT / FUNCTION) mix perspectives or concepts; retain exact strings pending review.
- TERM-05: DISCIPLINE vs Discipline case variants are inventoried separately; not assumed distinct concepts or synonyms.
- TERM-06: 174 labels inventoried, 14 initial defined reference entries; do not equate these counts. Unlinked labels remain open for definition/review when useful. Exact usage links are provisional comparison aids, not automatic classifications.

## Output and verification
Terminology page, JSON record, work report, homepage and article reference links, AGENTS rule. Script syntax checked, existing node example IDs taken directly from dataset. One commit. No original data changed. Live rendering/deployment not verified. No full lexicographic research or canonical integration completed.


## Navigation redesign — v0.2
30 November 2026. Inspected previous page and current 32-entry JSON at commit db624c6e17c059f45e9c2cee59ca00a318e610e0. Previous interface rendered every full definition and the 174-row legacy inventory together; searching entire serialized records could bring in irrelevant metadata matches. Changed presentation only: searchable term index, single definition reading pane, A–Z/topic browse, two-term comparison, separate searchable original-label inventory, stable fragment links, mobile navigation, source/status disclosure. Topic groups are interface navigation aids and do not assert canonical classification. Original term records, raw labels, related links and source URLs preserved exactly; no changes to definitions or approval status. Scope distinctions remain visible in the main reading pane. Comparison shows original records side by side rather than invented distinctions. User did not specify a visual reference; selected a restrained reference-library layout to improve scanning. Script syntax, group coverage, embedded data identity and repository readback checked. Live rendering and user usability not yet verified.