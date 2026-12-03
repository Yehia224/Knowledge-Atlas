# Knowledge-Atlas
A living, interconnected knowledge atlas for exploring science, engineering, computing, design, technology, and the world of work through hierarchical knowledge maps, guided learning paths, and evidence-based research.

## Explore the shared Atlas

The [shared explorer](atlas/) uses the same record IDs across search, Canvas, topic views, and project navigation. The earlier interfaces and source evidence are retained as historical views. See the [working build notes](atlas/WORK_REPORT.md) for the data model, navigation rules, validation and open gaps.

## Active Atlas development

[Knowledge Atlas](atlas/index.html) uses one [versioned knowledge store](atlas/knowledge/manifest.json) and a [single backlog](atlas/BACKLOG.md). The previous project datasets and pages are preserved as historical evidence; the active Atlas no longer loads them. Edit the shared records and relations, not another copy in a historical dataset. Run `node atlas/test.mjs`.
