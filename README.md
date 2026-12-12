# Olaniyi Samuel Iyiola, Ph.D. — Academic Website

Personal academic website for **Professor Olaniyi Samuel Iyiola**, Department of Mathematics, Morgan State University.
It includes the **Iyiola Research Group** and the **Iyiola Computational Mathematics and Scientific AI Lab**.

- Live address (after deployment): **https://niyi4clarkson.github.io**
- Technology: plain HTML, CSS and JavaScript. There is no backend, no database, no build step and no tracking.
- Every page has a stable, shareable address. Examples:
  - `#/students/amara-eze/publications`
  - `#/projects/yale-sumry-2027/background`
  - `#/lab/mittag-leffler`

---

## 1. Folder structure

```
academic-website/
├── index.html                 Main page (loads everything below)
├── 404.html  robots.txt  sitemap.xml  .nojekyll
├── README.md                  This file
├── MISSING-MATERIALS.md       What to supply before public launch
├── css/styles.css             Design system: colours, fonts, layout, light/dark mode
├── js/
│   ├── profile.js             Name, contact, links, metrics, biography, career timeline, education,
│   │                          editorial, service, teaching, awards, grants, travel grants
│   ├── publications.js        Publications, submitted papers, work in preparation, books
│   ├── students.js            Student profiles, committees, student awards
│   ├── research.js            Research vision, 3 directions, 2027–2032 agenda, project pages
│   ├── news.js                Talks and news (upcoming/past is automatic)
│   ├── applications.js        Computational Lab application list
│   ├── main.js                Core: navigation, router, search, Home/About/Research/Projects pages
│   └── pages.js               Publications, Students, Teaching, Lab, Grants, Awards, News,
│                              Opportunities, CV and Contact pages; BibTeX export
├── apps/
│   ├── shared/lab-core.js     Shared numerics (special functions, FFT, plotting, exports)
│   ├── shared/lab.css         Lab styles
│   └── <app-name>/            app.js (the application) + index.html (full-screen version)
│       mittag-leffler, reaction-diffusion, optimization, fractional-models,
│       image-restoration, epidemiology, machine-learning, rational-approximation
├── assets/
│   ├── images/                Portrait, social-media preview image, favicon
│   │   └── students/          Student photos (only with written permission)
│   ├── posters/               Posters (PDF/PNG)
│   ├── documents/public-cv.pdf
│   └── vendor/katex/          Math typesetting library (bundled, MIT licence)
└── tools/
    ├── dump_site.js           Exports all site data as JSON
    ├── make_public_cv.py      Optional: builds a short CV from the site data (not used)
    └── build_single.py        Builds the single-file version (dist/index.html)
```

**Rule of thumb:** to change content, edit only the files in `js/` whose names are data
(`profile`, `publications`, `students`, `research`, `news`, `applications`).
You do not need to touch `main.js`, `pages.js` or the CSS.

The data files are JavaScript lists. Each entry is wrapped in `{ ... }` and entries are separated by commas.
After editing, open the site and press **F12 → Console**. A red error usually means a missing comma or quote.

---

## 2. Previewing locally

Double-clicking `index.html` works for most pages. The lab applications load more reliably from a small local server:

```bash
cd academic-website
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## 3. Deploying to GitHub Pages (step by step)

Your GitHub username is **niyi4clarkson**. A repository named `niyi4clarkson.github.io` becomes your personal site at
`https://niyi4clarkson.github.io`.

1. Sign in at https://github.com as **niyi4clarkson**.
2. Click **+** (top right) → **New repository**.
3. Set **Repository name** to exactly `niyi4clarkson.github.io`. Choose **Public**. Leave “Add a README” unticked. Click **Create repository**.
4. On the new repository page, click **uploading an existing file**.
5. Open the `academic-website` folder on your computer and select **everything inside it**, not the folder itself.
   Drag it all into the browser window. This includes `index.html`, `css`, `js`, `apps`, `assets`, `tools`, `.nojekyll` and the other files.
   - Hidden files: on a Mac press **Cmd+Shift+.** in Finder to show `.nojekyll`. On Windows turn on **View → Hidden items**.
6. Type a message such as “Initial website” and click **Commit changes**.
7. Go to **Settings → Pages**. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)**, then click **Save**.
8. Wait 1–3 minutes, then open **https://niyi4clarkson.github.io**. The **Actions** tab shows the deployment progress.
9. **Updates later:** open the file on GitHub, click the pencil icon, edit and **Commit**. Or use **Add file → Upload files** to replace a file.
   The site refreshes within a few minutes; press **Ctrl+F5** (or **Cmd+Shift+R**) to bypass the browser cache.

**Optional, GitHub Desktop:** install https://desktop.github.com, clone the repository, copy the website files into the cloned folder, then **Commit** and **Push**.

**Optional, custom domain:** add the domain under **Settings → Pages → Custom domain**, follow GitHub's DNS instructions,
then update `siteUrl` in `js/profile.js` and the addresses in `index.html` (`canonical`, `og:url`, `og:image`), `robots.txt` and `sitemap.xml`.

**Before the public launch:** work through `MISSING-MATERIALS.md`.

---

## 4. Maintenance how-tos

### Update the biography
Edit `SITE.biography` in `js/profile.js`. Each paragraph is a quoted string in the list.
The intro on the home page is `intro` near the top of `SITE.profile`.

### Change the portrait or add photographs
- **Portrait:** replace `assets/images/olaniyi-iyiola.jpg`. Use a JPG about 640×800 px (4:5) and under 200 KB, keeping the same file name.
- **Student photos:** save as `assets/images/students/<student-id>.jpg`, about 400×400 px (square), for example `amara-eze.jpg`.
  In `js/students.js` set `photo: "assets/images/students/amara-eze.jpg"` for that student. Initials are shown when `photo` is empty.
  Setting `photoConsent: false` hides a photo without deleting it.
- **Student photo gallery:** put resized images (about 1400 px, plus a ~560 px `-sm` version) in `assets/images/students/gallery/` and add them to the student's `gallery` list:
  `{ src: "assets/images/students/gallery/x.jpg", thumb: "assets/images/students/gallery/x-sm.jpg", caption: "...", alt: "...", highlight: true }`.
  - A **Photo Gallery** tab appears on the profile, with an enlargeable viewer.
  - Photos marked `highlight: true` also appear in “Research group in action” on the Students page.
  - Re-saving photos (for example through any image editor's “Export”) removes phone location data. Please do that before uploading.
- **Conference and award pictures:** save in `assets/images/news/` and add `image: "assets/images/news/<file>.jpg", imageAlt: "Short description"` to the matching item.
  - Talks & News: the item in `js/news.js`.
  - Success Wall: the item in `SITE.studentAwards` in `js/students.js`.

### Add a student
Copy an existing entry in `SITE.students` (`js/students.js`) and change the fields:

```js
{ id: "first-last", name: "First Last", group: "phd-current", public: true, photo: "", photoConsent: false,
  level: "Ph.D. student", university: "Morgan State University", status: "Current doctoral student",
  mentorship: [{ level: "Ph.D.", type: "direct", period: "2027 – present", institution: "Morgan State University" }],
  topic: "Dissertation title", interests: ["Interest 1", "Interest 2"], direction: "numerical",
  projects: [], apps: [] },
```

- `group` is one of `phd-current`, `phd-alumni`, `masters` or `undergrad`. Undergraduates also take `cohort: "Summer 2027"` and `year: 2027`.
- `direction` is one of `numerical`, `optimization` or `sciml`.
- For co-supervision use `type: "co-supervised", with: "Prof. Name"`.
- `public: false` hides a student everywhere on the site.
- Optional `gallery: [...]` adds a Photo Gallery tab (see **Change the portrait or add photographs**).
- Optional fields:
  - `methods`
  - `mastersTopic`
  - `roles: [...]`
  - `reports: [{ title, file: "assets/documents/x.pdf", date }]`
  - `presentations: [{ date, title, event, slides, poster }]`
- **Privacy:** never add student email, phone, grades, application materials or recommendation letters.

### Add a student award (Success Wall)
Add `{ student: "<student-id>", title: "...", event: "...", date: "Month YYYY", year: YYYY }` to `SITE.studentAwards`.
It appears on the Success Wall, the student's profile and the home page.

### Add a publication
Add an entry to `SITE.publications` in `js/publications.js`. Give it a new `id` and the next `cvNo`.

```js
{"id": "p102", "cvNo": 102, "title": "...", "authors": ["A. Author", "O.S. Iyiola"], "journal": "...",
 "details": "12(3), 45–67", "year": 2027, "areas": ["optimization"], "students": ["amara-eze"],
 "gradStudentCoauthor": true, "markedAuthor": true, "type": "Journal article", "doi": "10.xxxx/xxxxx",
 "verified": "Publisher metadata checked"}
```

- `areas` takes any of `numerical`, `optimization`, `sciml` or `biology`.
- Add `doi` only after checking it on the publisher's page or https://search.crossref.org. Never guess a DOI.
- Optional fields:
  - `abstract: "..."` shows under **Read Abstract**.
  - `pdf: "assets/documents/papers/x.pdf"` adds **Download PDF**. Do this only when the publisher allows sharing, such as open access or an accepted manuscript.
  - `apps: ["optimization"]` and `projects: ["ceamls-2025"]` link related pages.
- **`details` format** gives cleaner BibTeX. Use one of:
  - `"volume, pages"`
  - `"volume(issue), pages"`
  - `"volume, Article N"`
- BibTeX for each paper and **Download All Publications as BibTeX** are generated automatically.

### Change a paper's research topic
Every paper is assigned to at least one topic in `SITE.pubTopics` at the end of `js/publications.js`, for example `p005: ["split","fp","incl","img"]`. The topic names are in `SITE.topicLabels`. To move a paper, edit its list. A paper can belong to several topics. The "Papers by topic" page and the library's Topic filter update automatically.

### Add research papers, posters or reports
Put files in `assets/documents/` (papers, reports) or `assets/posters/`, then link them:
- **Student report:** add it to that student's `reports`.
- **Poster:** add it as `poster` in that student's `presentations`, or as `slides` on a news item.
- **Paper:** set `pdf` on the publication, but only if sharing is permitted.

### Add a student computational application
1. If it is a lab app, follow **Add a lab application** below.
2. In the student's entry, add one of these to `apps`:

```js
apps: [{ title: "Stroke Risk Classifier", status: "available", appId: "machine-learning",
         summary: "...", source: "https://github.com/...", report: "assets/documents/x.pdf", docs: "https://..." }]
```

- The student's profile shows **Launch / Source / Report / Docs** buttons.
- To link an app hosted elsewhere, use `demo: "https://..."` instead of `appId`.
- `status: "coming-soon"` shows a **Coming Soon** label.

### Add a lab application
1. Copy `apps/optimization/` to `apps/<new-id>/`.
2. In `app.js`, change `OSILab.register("<new-id>", { ... })`, the `build()` function and the `docs` text.
3. In `index.html`, change `"<new-id>"` in the `OSILab.mount` call.
4. Add an entry to `SITE.applications` in `js/applications.js`.
5. Add the new app to the Special Functions laboratory, if it is a function or approximant. The comment at the top of `apps/rational-approximation/app.js` explains how.

### Update citation metrics
Edit `metrics` in `js/profile.js`. Change the numbers **and** `asOf` together; the site labels them as a dated snapshot.

### Add news, talks or events
Add `{ date: "2027-03-15", type: "invited", title: "...", text: "..." }` to `SITE.news` in `js/news.js`.
- Future dates show as **Upcoming** and move to **Past** automatically.
- `type` values are listed in `SITE.newsTypes`.
- Optional fields: `link`, `students: [...]`, `image`, `slides`, `featured: true` (shown on the home page).

### Update grants, awards and teaching
- **Grants:** `SITE.grants` in `js/profile.js`.
  - Every grant needs `fundingType` (`pi`, `copi`, `fellowship`, `mentorship`, `institutional` or `program`) and a `fundingNote`.
  - List only awarded, public funding. The site never adds amounts together.
- **Awards:** `SITE.awards`.
- **Teaching:** `SITE.teaching`.
  - Evaluations live in `evaluations`; keep the period label.
  - Add syllabi with `syllabus: "assets/documents/x.pdf"` on a course.

### Update the Yale SUMRY project
Edit the `yale-sumry-2027` entry in `SITE.projects` (`js/research.js`). Update `applicationNote` after checking the official Yale page.
All application links point to Yale's official site.

### Update the CV
The site serves your own CV, `assets/documents/public-cv.pdf` (from CV_IYI_Niyi.pdf). The home address, personal phone, personal email and the pending and unfunded proposals are blacked out, and that text is removed from the file, not just hidden. To update it, replace that file with your new PDF, keeping the file name. Remove those private lines first. Any PDF editor's "Redact" tool does this.

### Change the top menu and sub-pages
The top menu is the `NAV` list near the top of the navigation code in `js/main.js`. Each entry with `items` becomes a dropdown: each item is `["Label", "#/route"]`, and `null` draws a divider. Dropdowns open on hover or click on desktop, work with the keyboard (Tab, arrow keys, Esc) and fold into the ☰ menu below 1200px wide. Long sections are split into short sub-pages, which are shown as a row of links under the page title. They are built with `App.subnav(base, items, active)`. For example, Students has Overview, Current doctoral, Doctoral alumni, Master's, Undergraduate, Photo gallery, Committee service, Success Wall and Summer programs. To add a sub-page, add it to that page's `subs` list and to the matching `NAV` dropdown.

### Change colours and fonts
Edit the variables at the top of `css/styles.css`:
- `:root` holds the light theme: `--navy`, `--orange`, `--gold`, `--ivory` and the others.
- `[data-theme="dark"]` holds the dark theme.
- Fonts are `--serif` (headings) and `--sans` (body). They load from Google Fonts in `index.html`, with system fallbacks.

### Rebuild the single-file version
`python3 tools/build_single.py` writes `dist/index.html`. That file holds all CSS, JavaScript, apps and the portrait in one file.
It is handy for emailing a preview. GitHub Pages should use the normal multi-file version.

---

## 5. Privacy and accuracy rules built into the site
- Contact is **mailto only**: there is no form and nothing is stored.
- No home address, personal phone, personal email, grades or confidential proposals are published.
- Student photos are shown when a `photo` path is set. `photoConsent: false` hides one.
- `SITE.studentsReviewNotice = true` shows a review notice on student pages. It is currently off.
- Grant amounts are labelled by funding type and never summed.
- The epidemiology and machine-learning apps are labelled educational, use synthetic data and are not clinical tools.
- The 2027–2032 agenda and proposed courses are marked **Proposed**.
- Metrics are a dated snapshot with a link to Google Scholar.

## 6. Credits
- KaTeX (MIT licence), bundled in `assets/vendor/katex`.
- Fonts: Inter and Source Serif 4 (SIL Open Font License), via Google Fonts.
- All numerical code was written for this site; see `apps/shared/lab-core.js`.

## Conferences tab

The top-menu **Conferences** item opens `#/conferences`: one card per conference, newest first, plus year pages (`#/conferences/2026`), a page per conference (`#/conferences/caarms-2026`) and `#/conferences/talks` (all talks from the CV).

Conferences are listed in `js/conferences.js`. Most of each page is filled in automatically from `js/students.js`:

- **Presentations**: any student presentation whose `event` matches `match.pres` (posters listed by two students are merged; "co-author" entries are shown as co-authors).
- **Photos**: gallery photos whose file name matches `match.photo` (for example `-caarms26-`), optionally filtered by `match.caption`.
- **Students who attended**: presenters, students with photos from that event, award winners and anyone added to `students: [...]`.
- **Awards**: entries in `SITE.studentAwards` matching `match.award`.
- **Topics**: tagged from the presentation titles with `SITE.confTopicRules`; chips link to the publication library filtered by topic.

To add a conference, copy an entry, give it a new `id`, set `date` (YYYY-MM-DD, used for ordering) and name new photo files with a shared token such as `-siam27-`. Prof. Iyiola's own talks go in `talks: [{ who: ["iyiola"], title, detail, topics }]`.

## Research figures

Each research direction has a **Figures** tab, and the Research overview shows all figures under "Research in pictures". Figures are listed in `figures: [...]` in `js/research.js` with `source: "computed"` (computed for this website with the method of the cited paper) or `source: "reported"` (a chart of numbers reported in the paper). The label under every figure is generated from these fields, so keep them accurate.

`tools/make_research_figures.py` regenerates the figures (needs numpy, scipy, matplotlib, mpmath). To add a figure from a published paper, save it in `assets/images/research/` with a `-sm.jpg` thumbnail and add an entry with `source: "reported"` and the paper id; check the publisher's figure-reuse policy first.

## Awards

The top-menu **Awards** item opens `#/awards`: highlights, a filterable timeline, and sub-pages for fellowships (`#/awards/fellowships`, from grants with `category: "fellowship"`) and student awards (`#/awards/students`, from `SITE.studentAwards`). Awards are in `SITE.awards` in `js/profile.js`; `featured: true` puts an award in Highlights.

**Add an award photo:** save it as `assets/images/news/award-<name>.jpg` (about 1400 px wide) and add `image: "assets/images/news/award-<name>.jpg", imageAlt: "..."` to the award. The photo appears beside the award in the timeline and is embedded in the single-file build automatically.

## Open-access PDFs and published figures

Open-access papers (CC BY / CC BY-NC) are served from `assets/documents/papers/<id>.pdf`; set `pdf` and `license` on the paper in `js/publications.js`. Do not add PDFs of publisher-copyrighted papers; link the DOI instead.

Published figures live in `assets/images/research/papers/` and are listed in `figures` in `js/research.js` with `source: "published"`, `paper`, `fig` and `license`.

## Student CV details, project photos and photo sets

- Student profiles accept these optional fields in `js/students.js`: `education` [{degree, school, years, note}], `appointments`, `teaching`, `service`, `referee`, `memberships` (arrays of strings), `honors` [{title, event, date}], `travelAwards` [[date, sponsor, event]] and `otherPubs` (strings). They appear on the profile's Overview, Awards and Publications tabs.
- Projects in `js/research.js` accept `gallery` (same format as a student gallery), plus `officialLabel` and `applyUrl` for the official-site and application buttons.
- `SITE.photoSets.thrive` in `js/news.js` holds the Thrive Scholars photos shown on Teaching → Teaching practices. Award photos are attached at the end of `js/news.js`. Put new photos in `assets/images/news/gallery/` with a `-sm.jpg` copy so the single-file build embeds the small version.

## Header and banner

- The header has two rows: name, search, theme and Contact on top, then a tab row (Home, About, Research, Publications, Students, Teaching, Computational Lab, Conferences, Awards). Each tab except Home opens a dropdown on hover or click. The tab row stays visible down to 721px wide and collapses into the ☰ menu only on phones (`App.NAV_BP = 720` in `js/main.js`). Tabs are defined in the `NAV` list in `js/main.js`.
- The home-page banner shows four published figures side by side: `SITE.bannerTiles` in `js/research.js` (images in `assets/images/research/banner/`, cropped from the figures in `assets/images/research/papers/`). Each tile carries its journal, figure number and copyright or licence credit and links to that research direction's Figures tab. To swap a figure, replace the image and edit its `label`, `alt`, `paper`, `fig` and `license`; remove `SITE.bannerTiles` to hide the banner.
