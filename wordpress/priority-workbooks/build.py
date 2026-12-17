"""Rebuild the A4 priority PDFs with the Phase Two print styles."""
from pathlib import Path
import runpy
import sys

booklets = Path(__file__).resolve().parent
phase_two = Path(sys.argv[1]).resolve()
build = runpy.run_path(str(phase_two / "generate-workbooks.py"))["build"]

for directory in (booklets, booklets.parent / "audience-worksheets"):
    for source in sorted(directory.glob("*.md")):
        build(source)
