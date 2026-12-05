# Knowledge Atlas: one backlog

Track an outcome once, under a shared node ID (or under an Atlas-wide capability), with the contributing material as evidence. Do not create separate backlogs for Energy, Work, Design, Computing and Research for the same outcome.

| Work | Shared scope | Next verifiable result |
|---|---|---|
| HVAC learning example | `E:n_engineering_building_01`, `W:cooling_loads` | The answer is reachable from searched role names. Recover one traceable worked case, or record exactly which project artifact is missing. Do not guess input values. |
| HVAC identity and relations | G03, G04 and G08 in [HVAC evidence](../topics/hvac.html) | G03: show the process-to-document handoff in the pilot; keep both IDs and review status. G04 and G08 remain open. |
| Visual explanation | Design/Diagrams/Computing | Diagram record connects purpose, roles, formats, and a worked PDF comparison. Next compare a Flowchart or Schematic to this sequence without forcing a fixed taxonomy. |
| Measurement | `C:temperature`, `X:forest:G6.1` | First cross-domain path implemented; add a traceable sensor example with a reference reading and its context. |
| Computing entry: how files are made | [First lesson](../lessons/computing-files.html) | Compare one editable source and its exported output; then expand separately into image production, sentence/logical structure, and data-file formats. Keep the examples connected rather than starting new projects. |
| Atlas provenance | [Active store](knowledge/manifest.json) | Add reviewed records or relationships to the shared data only; keep historical originals intact and identify any older page that still appears to be an active authority. |

## How to ship an addition

1. Search the active store for the concept, role, tool or deliverable. Reuse a stable ID when appropriate; do not copy the record under another project.
2. Edit the corresponding record or relation under `knowledge/`. Keep source attribution, version, review status and any unresolved issue. Add a new ID only for a distinct concept/entity. Never import private material into this repo.
3. Update the relevant learning answer or topic only if the new knowledge changes it. Run `node atlas/test.mjs` and check the affected page. The old project folders are for recovery, not the place to make the same edit a second time.
