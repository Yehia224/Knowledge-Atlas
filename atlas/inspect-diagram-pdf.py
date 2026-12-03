"""Check objects, not just rendered pixels, in the two controlled Atlas exports."""
from pathlib import Path
import json
import sys
import fitz

root = Path(sys.argv[1])
labels = ["Controller", "Driver", "Winding"]
caption = "Arrows show the order of the three stages, not physical wiring."
report = {}
with fitz.open() as combined:
    for name in ("vector", "raster"):
        with fitz.open(root / (name + ".pdf")) as doc:
            assert len(doc) == 1
            page = doc[0]
            text = page.get_text()
            assert caption in text
            row = {
                "paths": len(page.get_drawings()),
                "images": len(page.get_image_info()),
                "labels_in_text": [label for label in labels if label in text],
                "caption_in_text": True,
            }
            if name == "vector":
                assert row["labels_in_text"] == labels and row["paths"] > 0 and row["images"] == 0, row
            else:
                assert row["labels_in_text"] == [] and row["images"] == 1 and row["paths"] == 0, row
            report[name] = row
            combined.insert_pdf(doc)
    combined.set_metadata({"title": "How One Diagram Survives PDF Export", "author": "Knowledge Atlas"})
    combined.save(root / "Atlas_Diagram_PDF_Comparison.pdf")
(root / "diagram-pdf-results.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, ensure_ascii=False))
