#!/usr/bin/env python3
"""Build dist/index.html: the whole site in one self-contained HTML file.

It inlines the CSS, the KaTeX library and fonts, every data and page script,
all eight lab applications, the portrait, the favicon and the public CV PDF.
Links to full-screen app pages and source files point to the deployed site.
Web fonts (Inter, Source Serif 4) still load from Google Fonts when online
and fall back to system fonts offline.

Usage (from the academic-website folder):  python3 tools/build_single.py [portrait.jpg]
"""
import base64, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://niyi4clarkson.github.io/"
APPS = ["mittag-leffler", "reaction-diffusion", "optimization", "fractional-models",
        "image-restoration", "epidemiology", "machine-learning", "rational-approximation"]


def rd(p, mode="r"):
    with open(os.path.join(ROOT, p), mode) as f:
        return f.read()


def b64(p, mime):
    return f"data:{mime};base64," + base64.b64encode(rd(p, "rb")).decode()


def js(s):
    return s.replace("</script", "<\\/script").replace("<!--", "<\\!--")


def main():
    html = rd("index.html")
    portrait = sys.argv[1] if len(sys.argv) > 1 else None
    photo_uri = ("data:image/jpeg;base64," + base64.b64encode(open(portrait, "rb").read()).decode()) if portrait \
        else b64("assets/images/olaniyi-iyiola.jpg", "image/jpeg")
    cv_uri = b64("assets/documents/public-cv.pdf", "application/pdf")

    # KaTeX CSS with embedded woff2 fonts (drop woff/ttf fallbacks)
    kcss = rd("assets/vendor/katex/katex.min.css")
    def font(m):
        name = m.group(1)
        return "url(" + b64("assets/vendor/katex/fonts/" + name + ".woff2", "font/woff2") + ') format("woff2")'
    kcss = re.sub(r'url\(fonts/([A-Za-z0-9_-]+)\.woff2\) format\("woff2"\)(?:,url\(fonts/[^)]+\) format\("[a-z]+"\))*', font, kcss)

    css = "\n".join([kcss, rd("css/styles.css"), rd("apps/shared/lab.css")])
    html = re.sub(r'<link rel="stylesheet" href="assets/vendor/katex/katex.min.css">\n?', "", html)
    html = html.replace('<link rel="stylesheet" href="css/styles.css">', "<style>\n" + css + "\n</style>")
    html = re.sub(r'<link rel="stylesheet" href="apps/shared/lab.css">\n?', "", html)
    html = html.replace('<script defer src="assets/vendor/katex/katex.min.js"></script>',
                        "<script>" + js(rd("assets/vendor/katex/katex.min.js")) + "</script>")
    html = html.replace('<script defer src="assets/vendor/katex/contrib/auto-render.min.js"></script>',
                        "<script>" + js(rd("assets/vendor/katex/contrib/auto-render.min.js")) + "</script>")
    html = html.replace('href="assets/images/favicon.svg"', 'href="' + b64("assets/images/favicon.svg", "image/svg+xml") + '"')

    # scripts at the end of body
    order = ["js/profile.js", "js/publications.js", "js/students.js", "js/research.js", "js/news.js", "js/conferences.js",
             "js/applications.js", "apps/shared/lab-core.js"] + [f"apps/{a}/app.js" for a in APPS] + ["js/main.js", "js/pages.js"]
    blob = []
    IMGS = {}  # each embedded image is stored once and referenced as __IMG["path"]
    for p in order:
        s = rd(p)
        if p == "js/profile.js":
            s = s.replace('"assets/images/olaniyi-iyiola.jpg"', '"' + photo_uri + '"')
        if p in ("js/students.js", "js/news.js", "js/research.js"):
            # embed student photos; full-size gallery images use their small versions to keep the file light
            def emb(m):
                path = m.group(1)
                small = re.sub(r"(?<!-sm)\.jpg$", "-sm.jpg", path) if ("/gallery/" in path or "/research/papers/" in path) else path
                if not os.path.exists(os.path.join(ROOT, small)):
                    small = path
                if not os.path.exists(os.path.join(ROOT, small)):
                    return m.group(0)
                if small not in IMGS:
                    IMGS[small] = b64(small, "image/png" if small.endswith(".png") else "image/jpeg")
                return '__IMG[' + json.dumps(small) + ']'
            s = re.sub(r'"(assets/images/(?:students|news)/[^"]+\.jpg|assets/images/research/[^"]+\.(?:jpg|png))"', emb, s)
        if p in ("js/main.js", "js/pages.js"):
            s = s.replace('href="assets/documents/public-cv.pdf"', 'href="' + cv_uri + '"')
            # full-screen app pages and source files live on the deployed site
            s = s.replace('href="apps/${a.id}/', 'href="' + SITE + 'apps/${a.id}/')
        if p == "js/publications.js":
            # open-access PDFs are served from the deployed site, not embedded
            s = s.replace('"pdf": "assets/documents/papers/', '"pdf": "' + SITE + 'assets/documents/papers/')
        if p == "apps/shared/lab-core.js":
            s = s.replace("(options.base || \"\") + \"apps/", "\"" + SITE + "apps/")
        blob.append(f"<script>/* {p} */\n" + js(s) + "\n</script>")
    SRC = {a: rd(f"apps/{a}/app.js") for a in APPS}; SRC["lab-core"] = rd("apps/shared/lab-core.js")
    blob.insert(0, "<script>/* app source code, for the Source buttons */\nvar __SRC = " + js(json.dumps(SRC)) + ";\n</script>")
    blob.insert(0, "<script>/* embedded images */\nvar __IMG = " + js(json.dumps(IMGS)) + ";\n/* reverse lookup: embedded image -> original path (used to group photos by file name) */\nvar __IMGPATH = {}; for (var k in __IMG) __IMGPATH[__IMG[k]] = k;\n</script>")
    html = re.sub(r'<script src="(js|apps)/[^"]+"></script>\n?', "", html)
    html = html.replace("</body>", "\n".join(blob) + "\n</body>")
    leftover = re.findall(r'<script src="[^"]+"', html)
    if leftover:
        raise SystemExit("Unreplaced scripts: " + ", ".join(leftover))
    html = html.replace("<head>", "<head>\n<!-- Single-file build of " + SITE + " generated by tools/build_single.py -->", 1)
    os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
    out = os.path.join(ROOT, "dist", "index.html")
    with open(out, "w") as f:
        f.write(html)
    print(out, round(len(html) / 1024), "KB")


if __name__ == "__main__":
    main()
