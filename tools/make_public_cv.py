#!/usr/bin/env python3
"""Generate assets/documents/public-cv.pdf from the website data files.

The public CV is built from the same data as the website (js/*.js), so the
two always agree. It contains professional information only: no home
address, personal phone or email, grades, references, or pending/unfunded
proposals.

Usage (from the academic-website folder):
    node tools/dump_site.js > /tmp/site.json
    python3 tools/make_public_cv.py /tmp/site.json assets/documents/public-cv.pdf
Requires: pip install reportlab
"""
import json, sys, re, html, datetime
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer,
                                Table, TableStyle, KeepTogether)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

FONT_DIR = "/usr/share/fonts/truetype/liberation/"
for name, f in [("Serif", "LiberationSerif-Regular"), ("Serif-B", "LiberationSerif-Bold"),
                ("Serif-I", "LiberationSerif-Italic"), ("Serif-BI", "LiberationSerif-BoldItalic")]:
    try:
        pdfmetrics.registerFont(TTFont(name, FONT_DIR + f + ".ttf"))
    except Exception:
        pass
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily("Serif", normal="Serif", bold="Serif-B", italic="Serif-I", boldItalic="Serif-BI")

NAVY = colors.HexColor("#13294b"); ORANGE = colors.HexColor("#c4661a"); GREY = colors.HexColor("#555555")
st = {
    "name": ParagraphStyle("name", fontName="Serif-B", fontSize=20, leading=24, textColor=NAVY),
    "sub": ParagraphStyle("sub", fontName="Serif", fontSize=11, leading=14, textColor=GREY),
    "h": ParagraphStyle("h", fontName="Serif-B", fontSize=12.5, leading=16, textColor=NAVY, spaceBefore=12, spaceAfter=4),
    "h2": ParagraphStyle("h2", fontName="Serif-B", fontSize=10.5, leading=13, textColor=ORANGE, spaceBefore=6, spaceAfter=2),
    "p": ParagraphStyle("p", fontName="Serif", fontSize=10, leading=13),
    "small": ParagraphStyle("small", fontName="Serif-I", fontSize=8.5, leading=11, textColor=GREY),
    "li": ParagraphStyle("li", fontName="Serif", fontSize=10, leading=13, leftIndent=14, firstLineIndent=-14, spaceAfter=2.5),
}
e = lambda s: html.escape(str(s if s is not None else ""), quote=False)


def rule():
    t = Table([[""]], colWidths=[7 * inch], rowHeights=[2])
    t.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), 0.8, ORANGE)]))
    return t


def section(title):
    return [Paragraph(e(title), st["h"]), rule(), Spacer(1, 4)]


def two_col(rows, widths=(1.35 * inch, 5.65 * inch)):
    data = [[Paragraph(a, st["p"]), Paragraph(b, st["p"])] for a, b in rows]
    t = Table(data, colWidths=widths)
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 3), ("TOPPADDING", (0, 0), (-1, -1), 1)]))
    return t


def main(src, out):
    S = json.load(open(src))
    P = S["profile"]
    today = datetime.date.today().strftime("%B %Y")
    story = []
    story += [Paragraph(e(P["nameWithDegree"]), st["name"]),
              Paragraph(f'{e(P["title"])}, {e(P["department"])}, {e(P["university"])}, {e(P["location"])}', st["sub"]),
              Spacer(1, 3),
              Paragraph(f'Office: {e(P["contact"]["office"])} &nbsp;·&nbsp; Email: {e(P["contact"]["email"])} &nbsp;·&nbsp; '
                        f'Office phone: {e(P["contact"]["phone"])}', st["p"]),
              Paragraph(f'Website: {e(P["siteUrl"])} &nbsp;·&nbsp; ORCID: {e(P["links"]["orcid"].split("/")[-1])} &nbsp;·&nbsp; Google Scholar profile linked on website', st["p"]),
              Spacer(1, 4), rule()]

    story += section("Research Profile")
    story.append(Paragraph(f'<b>{e(P["identity"])}.</b> ' + e(S["vision"]), st["p"]))
    m = P["metrics"]
    story.append(Spacer(1, 3))
    story.append(Paragraph("Citation snapshot (" + e(m["asOf"]) + ", Google Scholar): " +
                           "; ".join(f'{e(i["label"])}: {e(i["value"])}' for i in m["items"]) + ".", st["small"]))

    story += section("Academic Appointments")
    story.append(two_col([(e(t["years"]), f'<b>{e(t["role"])}</b>, {e(t["org"])}, {e(t["place"])}') for t in S["timeline"]]))

    story += section("Education")
    story.append(two_col([(str(x["year"]), f'<b>{e(x["degree"])}</b>, {e(x["school"])}. {e(x["note"])}') for x in S["education"]]))

    story += section("Awards and Honors")
    story.append(two_col([(e(a["date"]), f'<b>{e(a["title"])}</b>, {e(a["org"])}.' + (f' {e(a["note"])}' if a.get("note") else ""))
                          for a in S["awards"]]))

    story += section("Grants, Fellowships and Funded Programs (awarded)")
    labels = {"pi": "Principal Investigator", "copi": "Co-Principal Investigator", "fellowship": "Individual fellowship",
              "mentorship": "Faculty mentorship program funding", "institutional": "Institutional/collaborative funding",
              "program": "Program funding"}
    story.append(Paragraph("Amounts are shown by funding type. Program, institutional and collaborative amounts are totals to the "
                           "program or team, not personal awards; no total is computed. Pending proposals are not listed.", st["small"]))
    story.append(Spacer(1, 3))
    story.append(two_col([(e(g["years"]), f'<b>{e(g["title"])}</b>. {e(g["sponsor"])}. Role: {e(g["role"])}. ' +
                           (f'{e(g["amount"])} ({e(labels.get(g.get("fundingType"), ""))}).' if g.get("amount") else f'({e(labels.get(g.get("fundingType"), ""))}).')) for g in S["grants"]]))
    story.append(Paragraph("Conference and travel grants", st["h2"]))
    story.append(two_col([(e(t[0]), f'{e(t[2])}. {e(t[1])}' + (f'. {e(t[3])}' if len(t) > 3 else "") + ".") for t in S["travelGrants"]]))

    story += section("Publications")
    story.append(Paragraph(e(S["publicationsNote"]), st["small"]))
    story.append(Paragraph("Books", st["h2"]))
    for b in S["books"]:
        story.append(Paragraph(f'<i>{e(b["title"])}</i>. {e(b["publisher"])}, {b["year"]}.' + (f' ISBN {e(b["isbn"])}.' if b.get("isbn") else '') + '', st["li"]))
    story.append(Paragraph("Refereed journal articles and reports", st["h2"]))
    pubs = sorted(S["publications"], key=lambda p: p["cvNo"])
    for i, p in enumerate(pubs, 1):
        au = ", ".join(("<b>" + e(a) + ("†" if p.get("markedAuthor") else "") + "</b>") if ("Iyiola" in a and not a.startswith("B.")) else e(a) for a in p["authors"])
        det = (", " + e(p["details"])) if p.get("details") else ""
        doi = f' doi:{e(p["doi"])}' if p.get("doi") else ""
        typ = f' [{e(p["type"])}]' if p.get("type") != "Journal article" else ""
        story.append(Paragraph(f'{i}. {au} ({p["year"]}). {e(p["title"])}. <i>{e(p["journal"])}</i>{det}.{doi}{typ}', st["li"]))
    story.append(Paragraph("Submitted manuscripts", st["h2"]))
    for p in S["submitted"]:
        story.append(Paragraph(f'• {e(", ".join(p["authors"]))}. {e(p["title"])}. {e(p["venue"])}.', st["li"]))

    story += section("Research Supervision")
    groups = S["studentGroups"]
    for g, label in groups.items():
        L = [s for s in S["students"] if s["group"] == g and s.get("public", True)]
        if not L:
            continue
        story.append(Paragraph(e(label), st["h2"]))
        for s in L:
            ms = "; ".join(f'{e(x["level"])}, {e(x["period"])}, {e(x["institution"])}' + (f' (co-supervised with {e(x["with"])})' if x.get("with") else "") for x in s["mentorship"])
            story.append(Paragraph(f'• <b>{e(s["name"])}</b>: {e(s["topic"])}. <font color="#555555">{ms}</font>', st["li"]))
    story.append(Paragraph("Doctoral advisory committees", st["h2"]))
    for c in S["committees"]:
        story.append(Paragraph(f'• {e(c["name"])}, {e(c["where"])} ({e(c["when"])}): {e(c["topic"])}. Advisor: {e(c["advisor"])}.', st["li"]))
    story.append(Paragraph("Student awards", st["h2"]))
    names = {s["id"]: s["name"] for s in S["students"]}
    for a in S["studentAwards"]:
        story.append(Paragraph(f'• {e(names.get(a["student"], ""))}: {e(a["title"])}, {e(a["event"])} ({e(a["date"])}).', st["li"]))

    story += section("Teaching")
    T = S["teaching"]
    story.append(Paragraph(f'<b>Teaching evaluations ({e(T["evaluations"]["period"])}):</b> ' +
                           "; ".join(f'{e(i["label"])}: {e(i["value"])}' for i in T["evaluations"]["items"]) + ".", st["p"]))
    for x in T["effectiveness"]:
        story.append(Paragraph("• " + e(x), st["li"]))
    story.append(Paragraph("Courses taught", st["h2"]))
    for c in T["courses"]:
        story.append(Paragraph(f'• <b>{e(c["area"])}</b> ({"graduate" if c["level"] == "grad" else "undergraduate"}): ' + "; ".join(e(i) for i in c["items"]), st["li"]))

    story += section("Invited Talks and Conference Presentations (selected)")
    talks = [n for n in S["news"] if n["type"] in ("invited", "talk")]
    for n in talks:
        story.append(Paragraph(f'• {e(n["date"])}: <b>{e(n["title"])}</b>. {e(n["text"])}', st["li"]))

    story += section("Editorial Appointments")
    for x in S["editorial"]:
        story.append(Paragraph(f'• {e(x["role"])}, {e(x["venue"])} ({e(x["years"])})', st["li"]))
    story += section("Academic Leadership")
    for x in S["leadership"]:
        story.append(Paragraph(f'• {e(x["role"])}, {e(x["what"])} ({e(x["years"])})', st["li"]))
    story += section("Service")
    for x in S["service"]:
        story.append(Paragraph("• " + e(x), st["li"]))
    story += section("Professional Memberships")
    for x in S["memberships"]:
        story.append(Paragraph("• " + e(x), st["li"]))

    def on_page(c, d):
        c.saveState(); c.setFont("Serif", 8); c.setFillColor(GREY)
        c.drawString(0.75 * inch, 0.5 * inch, f'{P["nameWithDegree"]} · Public curriculum vitae · {today}')
        c.drawRightString(7.75 * inch, 0.5 * inch, f"Page {d.page}")
        c.restoreState()

    doc = BaseDocTemplate(out, pagesize=letter, leftMargin=0.75 * inch, rightMargin=0.75 * inch, topMargin=0.7 * inch,
                          bottomMargin=0.75 * inch, title=f'{P["nameWithDegree"]}: Curriculum Vitae', author=P["name"],
                          subject="Public curriculum vitae")
    frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id="f")
    doc.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=on_page)])
    doc.build(story)


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "/tmp/site.json",
         sys.argv[2] if len(sys.argv) > 2 else "assets/documents/public-cv.pdf")
