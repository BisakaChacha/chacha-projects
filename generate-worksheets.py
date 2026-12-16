import json
import re
import subprocess
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "dist" if (ROOT / "dist").is_dir() else ROOT
PUBLIC_SITE = "https://chacha-project-december-5-v2-review.magneticjasmine128.chatgpt.site/"
WIDTH, HEIGHT = A4
LEFT = 46
CONTENT = WIDTH - 2 * LEFT
INK = colors.HexColor("#29291f")
OLIVE = colors.HexColor("#354322")
EARTH = colors.HexColor("#74472c")
MUTED = colors.HexColor("#5f6051")
LINE = colors.HexColor("#c9c4b4")
SOFT = colors.HexColor("#f3efe4")

STYLES = {
    "brand": ParagraphStyle("brand", fontName="Times-Bold", fontSize=16, leading=19, textColor=OLIVE),
    "label": ParagraphStyle("label", fontName="Helvetica-Bold", fontSize=9.5, leading=12, textColor=EARTH),
    "title": ParagraphStyle("title", fontName="Times-Roman", fontSize=29, leading=31, textColor=INK),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=10.5, leading=15, textColor=INK),
    "prompt": ParagraphStyle("prompt", fontName="Helvetica-Bold", fontSize=10.5, leading=14, textColor=INK),
    "quote": ParagraphStyle("quote", fontName="Times-Italic", fontSize=13, leading=16, textColor=INK),
    "source": ParagraphStyle("source", fontName="Helvetica", fontSize=9, leading=12, textColor=OLIVE),
    "fine": ParagraphStyle("fine", fontName="Helvetica", fontSize=8.5, leading=11, textColor=MUTED),
}

EXTRACT = r"""
const fs = require('node:fs');
const vm = require('node:vm');
const scripts = ['editorial-data', 'audience-data', 'podcast-data', 'worksheet-data'];
const renderer = fs.readFileSync('editorial.js', 'utf8');
const catalog = renderer.slice(renderer.indexOf('const episodes ='), renderer.indexOf('const allWorlds ='));
const data = scripts.map(name => fs.readFileSync(name + '.js', 'utf8')).join('\n') + '\n' + catalog;
const context = vm.createContext({});
vm.runInContext(data, context);
const result = vm.runInContext('({worlds: [...editorialWorlds, ...audienceWorlds], worksheetPlans, podcastTopics, podcastMoments, episodes, sources})', context);
console.log(JSON.stringify(result));
"""


def safe(text):
    return escape(text.replace("–", "-").replace("—", "-").replace("‑", "-"))


def draw(canvas, text, style, top, x=LEFT, width=CONTENT):
    paragraph = Paragraph(text, STYLES[style])
    _, height = paragraph.wrap(width, HEIGHT)
    paragraph.drawOn(canvas, x, top - height)
    return top - height


def linked(url, text):
    return f'<link href={quoteattr(url)} color="#354322"><u>{safe(text)}</u></link>'


def timecode(seconds):
    minutes, remainder = divmod(seconds, 60)
    return f"{minutes}:{remainder:02d}"


def create_pdf(path, world, plan, details, catalog):
    pdf = Canvas(str(path), pagesize=A4, pageCompression=1, invariant=1)
    pdf.setTitle(plan["title"])
    pdf.setAuthor("The Chacha Project")
    pdf.setSubject("A printable worksheet from The Chacha Project and Family Therapy Podcast")
    pdf.setFillColor(SOFT)
    pdf.rect(0, HEIGHT - 84, WIDTH, 84, stroke=0, fill=1)
    draw(pdf, "The Chacha Project", "brand", HEIGHT - 29)
    draw(pdf, "FAMILY THERAPY PODCAST WORKSHEETS", "label", HEIGHT - 54)
    top = HEIGHT - 107
    top = draw(pdf, safe(world["theme"].upper()), "label", top) - 4
    top = draw(pdf, safe(plan["title"]), "title", top) - 12
    top = draw(pdf, safe(plan["intro"]), "body", top) - 22

    top = draw(pdf, "WORK THROUGH THIS", "label", top) - 8
    for number, prompt in enumerate(plan["prompts"], 1):
        top = draw(pdf, f"{number}. {safe(prompt)}", "prompt", top) - 5
        pdf.setStrokeColor(LINE)
        pdf.setLineWidth(0.5)
        for _ in range(3):
            top -= 18
            pdf.line(LEFT, top, WIDTH - LEFT, top)
        top -= 15

    top = draw(pdf, "WORDS YOU COULD TRY", "label", top) - 5
    top = draw(pdf, "“" + safe(plan["line"]) + "”", "quote", top) - 18

    top = draw(pdf, "WATCH THE CONVERSATION", "label", top) - 4
    for key in details["podcastTopics"][world["id"]][1][:2]:
        episode_id, seconds, label, _ = details["podcastMoments"][key]
        episode = catalog[episode_id]
        url = f"https://www.youtube.com/watch?v={episode['videoId']}&t={seconds}s"
        top = draw(pdf, linked(url, f"{timecode(seconds)}  {label}") + "  (" + safe(episode["title"]) + ")", "source", top) - 3

    top = draw(pdf, "FURTHER READING" if "reading" in plan else "RESEARCH FOR CONTEXT", "label", top - 7) - 4
    research_title, research_url = plan.get("reading") or details["sources"][plan["research"]]
    top = draw(pdf, linked(research_url, research_title), "source", top) - 4
    top = draw(pdf, "This worksheet is an editorial exercise adapted from the podcast.", "fine", top)
    if top < 62:
        raise ValueError(f"Content exceeds the print area for {world['id']}")

    pdf.setStrokeColor(LINE)
    pdf.line(LEFT, 56, WIDTH - LEFT, 56)
    draw(pdf, linked(PUBLIC_SITE + "#topic/" + world["id"], "Read the topic on The Chacha Project"), "source", 43)
    pdf.showPage()
    pdf.save()

    reader = PdfReader(path)
    if len(reader.pages) != 1:
        raise ValueError(f"Expected one page for {path.name}")
    page = reader.pages[0]
    if plan["title"] not in " ".join(page.extract_text().split()):
        raise ValueError(f"Missing title in {path.name}")
    links = [annotation.get_object()["/A"]["/URI"] for annotation in page["/Annots"]]
    if research_url not in links or not any("youtube.com/watch?" in url for url in links):
        raise ValueError(f"Missing source links in {path.name}")


def main():
    data = json.loads(subprocess.check_output(["node", "-e", EXTRACT], cwd=ASSETS, encoding="utf-8"))
    output = ASSETS / "worksheets"
    output.mkdir(exist_ok=True)
    if set(data["worksheetPlans"]) != {world["id"] for world in data["worlds"]}:
        raise ValueError("Every topic needs exactly one worksheet")
    catalog = {episode["id"]: episode for episode in data["episodes"]}
    for world in data["worlds"]:
        slug = world["id"]
        if not re.fullmatch(r"[a-z]+(?:-[a-z]+)*", slug):
            raise ValueError(f"Invalid topic ID: {slug}")
        create_pdf(output / f"{slug}.pdf", world, data["worksheetPlans"][slug], data, catalog)
    print(f"Generated and verified {len(data['worlds'])} one-page worksheets.")


if __name__ == "__main__":
    main()
