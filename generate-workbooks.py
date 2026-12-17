import re
import runpy
from pathlib import Path

from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent
layout = runpy.run_path(str(ROOT / "generate-worksheets.py"))
for symbol in ("WIDTH", "HEIGHT", "LEFT", "CONTENT", "SOFT", "LINE", "Canvas", "draw", "safe", "linked"):
    globals()[symbol] = layout[symbol]


def build(source):
    lines = source.read_text(encoding="utf-8").splitlines()
    title = lines.pop(0).removeprefix("# ")
    pages = []
    for line in filter(None, lines):
        if line.startswith("## "):
            pages.append([line.removeprefix("## "), []])
        else:
            pages[-1][1].append(line)

    target = source.with_suffix(".pdf")
    pdf = Canvas(str(target), pagesize=(WIDTH, HEIGHT), pageCompression=1, invariant=1)
    pdf.setAuthor("The Chacha Project")
    pdf.setTitle(title)
    expected_links = []
    for number, (heading, blocks) in enumerate(pages, 1):
        pdf.setFillColor(SOFT)
        pdf.rect(0, HEIGHT - 82, WIDTH, 82, stroke=0, fill=1)
        draw(pdf, "The Chacha Project", "brand", HEIGHT - 26)
        draw(pdf, safe(title), "body", HEIGHT - 51)
        top = draw(pdf, safe(heading), "title", HEIGHT - 108) - 17
        for block in blocks:
            if block.startswith("### "):
                top = draw(pdf, safe(block[4:]), "label", top) - 5
            elif block.startswith("? "):
                top = draw(pdf, safe(block[2:]), "prompt", top) - 3
                pdf.setStrokeColor(LINE)
                for _ in range(4):
                    top -= 18
                    pdf.line(LEFT, top, LEFT + CONTENT, top)
                top -= 17
            elif match := re.fullmatch(r"\[([^\]]+)\]\((https://[^)]+)\)", block):
                label, url = match.groups()
                expected_links.append(url)
                top = draw(pdf, linked(url, label), "source", top) - 5
            else:
                top = draw(pdf, safe(block), "body", top) - 10
        if top < 57:
            raise ValueError(f"Page {number} of {source.name} exceeds the print area")
        pdf.setStrokeColor(LINE)
        pdf.line(LEFT, 52, LEFT + CONTENT, 52)
        draw(pdf, f"Private reflection workbook · {number} of {len(pages)}", "fine", 40)
        pdf.showPage()
    pdf.save()
    reader = PdfReader(target)
    assert len(reader.pages) == len(pages), source
    for page, (heading, _) in zip(reader.pages, pages, strict=True):
        assert safe(heading) in " ".join(page.extract_text().split()), heading
    found = {annotation.get_object()["/A"]["/URI"] for page in reader.pages for annotation in page.get("/Annots", [])}
    assert found == set(expected_links), source
    print(f"{target.name}: {len(reader.pages)} pages, {len(found)} verified source links")


if __name__ == "__main__":
    for source in sorted((ROOT / "workbooks").glob("*.md")):
        build(source)
