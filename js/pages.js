/* =====================================================================
   pages.js: Publications, Students, Teaching, Computational Lab,
   Grants, Awards, News, Opportunities, CV and Contact pages.
   Requires js/main.js (window.OSIApp) and the data files.
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SITE, App = window.OSIApp, P = S.profile;
  const { esc, $, $$, byId, ext, ICON } = App;
  const qs = () => { const h = location.hash, i = h.indexOf("?"); return new URLSearchParams(i < 0 ? "" : h.slice(i + 1)); };
  const visibleStudents = () => S.students.filter(s => s.public !== false);
  const dirLabel = { numerical: "Numerical analysis", optimization: "Optimization", sciml: "Scientific ML" };
  const dirRoute = { numerical: "numerical-analysis", optimization: "optimization", sciml: "sciml" };
  const mailto = (subject) => `mailto:${P.contact.email}?subject=${encodeURIComponent(subject)}`;

  /* ============================ BIBTEX ============================== */
  const TEXMAP = { "&": "\\&", "%": "\\%", "$": "\\$", "#": "\\#", "_": "\\_" };
  const tex = s => String(s).replace(/[&%$#_]/g, c => TEXMAP[c]).replace(/–/g, "--").replace(/—/g, "---");
  function bibAuthor(a) {
    const t = a.trim().split(/\s+/); if (t.length === 1) return t[0];
    const last = t.pop(); return last + ", " + t.join(" ");
  }
  function parseDetails(d) {
    const out = {}; if (!d) return out;
    const m = String(d).match(/^\s*(\d+[A-Z]?)\s*(?:\(([^)]+)\))?\s*,\s*(.+)$/);
    if (!m) { out.note = d; return out; }
    out.volume = m[1]; if (m[2]) out.number = m[2];
    const rest = m[3].trim(), art = rest.match(/^Article\s+(\S+)/i);
    if (art) out.eid = art[1]; else if (/^[\d]+\s*[–-]\s*[\d]+$/.test(rest) || /^\d+$/.test(rest)) out.pages = rest.replace(/\s*[–-]\s*/, "--"); else out.note = rest;
    return out;
  }
  const keyUsed = {};
  function bibKey(p) {
    if (p._key) return p._key;
    const sur = p.authors[0].trim().split(/\s+/).pop().normalize("NFD").replace(/[^A-Za-z]/g, "");
    const w = (p.title.match(/[A-Za-z]{4,}/g) || ["paper"]).find(x => !/^(with|from|that|this|some|their|using|based|via)$/i.test(x)) || "paper";
    let k = (sur + p.year + w).toLowerCase(), base = k, n = 1;
    while (keyUsed[k] && keyUsed[k] !== p.id) k = base + String.fromCharCode(96 + (++n));
    keyUsed[k] = p.id; return (p._key = k);
  }
  App.bibtex = function (p) {
    const isReport = p.type && /report/i.test(p.type);
    const f = [["author", p.authors.map(bibAuthor).join(" and ")], ["title", "{" + tex(p.title) + "}"]];
    if (isReport) f.push(["institution", tex(p.journal)]); else f.push(["journal", tex(p.journal)]);
    const d = parseDetails(p.details);
    f.push(["year", String(p.year)]);
    ["volume", "number", "pages", "eid"].forEach(k => d[k] && f.push([k, d[k]]));
    if (p.doi) { f.push(["doi", p.doi]); f.push(["url", "https://doi.org/" + p.doi]); }
    const note = [d.note, p.verified ? null : "Metadata from author CV; verify against publisher record"].filter(Boolean).join(". ");
    if (note) f.push(["note", tex(note)]);
    return `@${isReport ? "techreport" : "article"}{${bibKey(p)},\n` + f.map(([k, v]) => `  ${k.padEnd(11)}= {${v}}`).join(",\n") + "\n}";
  };
  App.bibtexAll = list => `% Publications of Olaniyi Samuel Iyiola (${list.length} entries)\n% Exported from ${P.siteUrl} on ${new Date().toISOString().slice(0, 10)}\n% Entries without a DOI were transcribed from the author's CV; please verify against the publisher.\n\n` + list.map(App.bibtex).join("\n\n") + "\n";

  /* ========================== PUBLICATIONS ========================== */
  App.route("publications", (rest) => {
    const pubs = S.publications.slice();
    const years = [...new Set(pubs.map(p => p.year))].sort((a, b) => b - a);
    const jcount = {}; pubs.forEach(p => jcount[p.journal] = (jcount[p.journal] || 0) + 1);
    const journals = Object.keys(jcount).sort((a, b) => jcount[b] - jcount[a] || a.localeCompare(b));
    const types = [...new Set(pubs.map(p => p.type))];
    const featuredGroups = {};
    pubs.forEach(p => { if (p.featured) (featuredGroups[p.featured] = featuredGroups[p.featured] || []).push(p); });
    const studs = visibleStudents().filter(s => pubs.some(p => (p.students || []).includes(s.id)));
    const q = qs();
    const psubs = [["", "Journal articles"], ["themes", `Papers by topic (${Object.keys(S.topicLabels).length})`], ["forthcoming", `Preprints, submitted &amp; in preparation (${(S.preprints || []).length + S.submitted.length + S.inPreparation.length})`], ["books", `Books (${S.books.length})`]];
    const psub = App.pick(psubs, rest[0] || "");
    if (psub) {
      const body = {
        themes: `<p class="small muted">All ${pubs.length} publications, grouped by research topic. A paper can appear under more than one topic. Open a topic to see its papers, or filter the library by topic.</p>
          <div class="topic-grid">${Object.keys(S.topicLabels).map(k => { const L = pubs.filter(p => p.topics.includes(k)).sort((a, b) => b.year - a.year || a.cvNo - b.cvNo); return `<details class="card topic-card"><summary><span class="topic-n">${L.length}</span><span>${esc(S.topicLabels[k])}</span></summary><ol class="clean small">${L.map(p => `<li><a href="#/publications?id=${p.id}">${esc(p.title)}</a> <span class="muted">${esc(p.journal)}, ${p.year}</span></li>`).join("")}</ol><a class="btn ghost sm" href="#/publications?topic=${k}">Open in library ${ICON.arrow}</a></details>`; }).join("")}</div>`,
        forthcoming: `<div data-tabs>${App.tabsHTML("pf", [["pre", `Preprints (${(S.preprints || []).length})`], ["sub", `Submitted (${S.submitted.length})`], ["prep", `In preparation (${S.inPreparation.length})`]], "pre")}
          ${App.panel("pf", "pre", "pre", `<p class="small muted">Publicly posted preprints (arXiv, SSRN), as listed on Google Scholar. Not yet peer-reviewed publications.</p><ul class="pub-list">${(S.preprints || []).map(p => `<li class="pub"><div class="yr">${p.year}</div><div><div class="t">${esc(p.title)}</div><div class="a">${esc(p.authors.join(", "))}</div><div class="j">${esc(p.venue)}</div>${(p.students || []).length ? `<div class="chips">${p.students.map(App.studentChip).join("")}</div>` : ""}<div class="acts">${ext(p.url, ICON.ext + " View preprint", "btn ghost sm")}</div></div></li>`).join("")}</ul>`)}
          ${App.panel("pf", "sub", "pre", `<p class="small muted">Under review; not yet accepted. Titles as listed in the CV.</p><ul class="pub-list">${S.submitted.map(p => `<li class="pub"><div class="yr">Sub.</div><div><div class="t">${esc(p.title)}</div><div class="a">${esc(p.authors.join(", "))}</div><div class="j">${esc(p.venue)}</div>${(p.students || []).length ? `<div class="chips">${p.students.map(App.studentChip).join("")}</div>` : ""}${p.url ? `<div class="acts">${ext(p.url, ICON.ext + " View preprint", "btn ghost sm")}</div>` : ""}</div></li>`).join("")}</ul>`)}
          ${App.panel("pf", "prep", "pre", `<p class="small muted">Ongoing projects. Results are not yet published.</p><ul class="ticks">${S.inPreparation.map(p => `<li>${esc(p.title)} <span class="muted">(with ${esc(p.with)})</span></li>`).join("")}</ul>`)}</div>`,
        books: `<ul class="ticks">${S.books.map(b => `<li><em>${esc(b.title)}</em>. ${esc(b.publisher)}, ${b.year}.${b.isbn ? " ISBN " + esc(b.isbn) + "." : ""}</li>`).join("")}</ul>`
      }[psub];
      const label = psubs.find(x => x[0] === psub)[1].replace(/ \(\d+\)$/, "");
      return { title: label.replace("&amp;", "&") + " · Publications", html: App.pageHead("Publications", "", [["Publications", "#/publications"], [label.replace("&amp;", "&")]], "Publication library") + App.subnav("publications", psubs, psub, "Publication pages") + `<section class="section tight"><div class="container">${body}</div></section>`,
        after: root => { const box = $("[data-tabs]", root); if (box) App.tabs(box); } };
    }
    const html = App.pageHead("Publications", `${pubs.length} entries from the CV and Google Scholar, including ${pubs.filter(p => p.type === "Journal article").length} journal articles. Citation counts from Google Scholar (${esc((S.scholarSync || {}).date || "")}). Search, filter and export citations in BibTeX.`, [["Publications"]], "Publication library") + App.subnav("publications", psubs, "", "Publication pages") + `
    <section class="section tight"><div class="container">
      <details class="note-box more"><summary><strong>About this list</strong></summary> ${esc(S.publicationsNote)} Bibliographic details come from the CV. Entries with a DOI link to the publisher; entries marked “publisher-verified” have been confirmed against the publisher record. Full texts are linked only where they may legally be shared.</details>
      <form class="filters" id="pub-filters" role="search" aria-label="Filter publications" onsubmit="return false">
        <div class="wide"><label for="f-q">Search title, author or journal</label><input type="search" id="f-q" placeholder="e.g. Mittag-Leffler, variational inequality, Shehu" value="${esc(q.get("q") || "")}"></div>
        <div><label for="f-year">Year</label><select id="f-year"><option value="">All years</option>${years.map(y => `<option>${y}</option>`).join("")}</select></div>
        <div><label for="f-area">Research area</label><select id="f-area"><option value="">All areas</option>${Object.keys(S.areaLabels).map(k => `<option value="${k}"${q.get("area") === k ? " selected" : ""}>${esc(S.areaLabels[k])}</option>`).join("")}</select></div>
        <div><label for="f-topic">Topic</label><select id="f-topic"><option value="">All topics</option>${Object.keys(S.topicLabels).map(k => `<option value="${k}"${q.get("topic") === k ? " selected" : ""}>${esc(S.topicLabels[k])} (${pubs.filter(p => p.topics.includes(k)).length})</option>`).join("")}</select></div>
        <div><label for="f-journal">Journal</label><select id="f-journal"><option value="">All journals</option>${journals.map(j => `<option value="${esc(j)}">${esc(j)} (${jcount[j]})</option>`).join("")}</select></div>
        <div><label for="f-student">Student coauthor</label><select id="f-student"><option value="">Any</option><option value="__any">Any research-group student</option>${studs.map(s => `<option value="${s.id}"${q.get("student") === s.id ? " selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div>
        <div><label for="f-type">Type</label><select id="f-type"><option value="">All types</option>${types.map(t => `<option>${esc(t)}</option>`).join("")}</select></div>
        <div><label for="f-sort">Sort by</label><select id="f-sort"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="title">Title (A–Z)</option><option value="journal">Journal (A–Z)</option><option value="cites">Most cited (Google Scholar)</option></select></div>
        <div class="wide checks"><label class="small" style="text-transform:none;letter-spacing:0;margin:0"><input type="checkbox" id="f-marked"> Corresponding / first / last author (†)</label><label class="small" style="text-transform:none;letter-spacing:0;margin:0"><input type="checkbox" id="f-grad"> Graduate-student coauthor (*)</label><label class="small" style="text-transform:none;letter-spacing:0;margin:0"><input type="checkbox" id="f-doi"> Has DOI</label><button type="button" class="btn ghost sm" id="f-reset">Reset filters</button></div>
      </form>
      <div class="result-bar"><span id="pub-count" aria-live="polite"></span><span class="btn-row" style="margin:0"><button type="button" class="btn sm" id="bib-filtered">${ICON.download} BibTeX for these results</button><button type="button" class="btn ghost sm" id="bib-all">${ICON.download} Download All Publications as BibTeX</button></span></div>
      <ol class="pub-list" id="pub-list"></ol>
      <div class="btn-row" id="pub-more-row" style="justify-content:center"><button type="button" class="btn ghost" id="pub-more">Show more</button></div>
    </div></section>`;

    function filtered() {
      const g = id => $("#" + id).value;
      const terms = g("f-q").trim().toLowerCase().split(/\s+/).filter(Boolean);
      const tp = g("f-topic"), y = g("f-year"), area = g("f-area"), j = g("f-journal"), st = g("f-student"), ty = g("f-type"), sort = g("f-sort");
      const marked = $("#f-marked").checked, grad = $("#f-grad").checked, hasDoi = $("#f-doi").checked;
      let list = pubs.filter(p => {
        if (terms.length) { const hay = (p.title + " " + p.authors.join(" ") + " " + p.journal + " " + p.year + " " + (p.doi || "")).toLowerCase(); if (!terms.every(t => hay.includes(t))) return false; }
        if (y && String(p.year) !== y) return false;
        if (area && !p.areas.includes(area)) return false;
        if (tp && !p.topics.includes(tp)) return false;
        if (j && p.journal !== j) return false;
        if (ty && p.type !== ty) return false;
        if (st === "__any" && !(p.students || []).length) return false;
        if (st && st !== "__any" && !(p.students || []).includes(st)) return false;
        if (marked && !p.markedAuthor) return false;
        if (grad && !p.gradStudentCoauthor) return false;
        if (hasDoi && !p.doi) return false;
        return true;
      });
      const cmp = { new: (a, b) => b.year - a.year || a.cvNo - b.cvNo, old: (a, b) => a.year - b.year || b.cvNo - a.cvNo, title: (a, b) => a.title.localeCompare(b.title), cites: (a, b) => (b.scholarCites || 0) - (a.scholarCites || 0) || b.year - a.year, journal: (a, b) => a.journal.localeCompare(b.journal) || b.year - a.year };
      return list.sort(cmp[sort]);
    }
    function item(p) {
      const rel = [].concat((p.projects || []).map(App.projectChip), (p.students || []).map(App.studentChip), (p.apps || []).map(App.appChip)).filter(Boolean);
      const view = p.url || (p.doi ? "https://doi.org/" + p.doi : null);
      return `<li class="pub" id="${p.id}"><div class="yr">${p.year}</div><div>
        <div class="t">${esc(p.title)}</div><div class="a">${App.authorsHTML(p)}</div>
        <div class="j">${esc(p.journal)}${p.details ? ", " + esc(p.details) : ""}${p.type !== "Journal article" ? ` <span class="chip gray">${esc(p.type)}</span>` : ""}${p.verified ? ` <span class="chip navy" title="${esc(p.verified)}">Publisher-verified</span>` : ""}${p.source === "scholar" ? ` <span class="chip gray" title="Listed on the Google Scholar profile; not in the CV publication list">From Google Scholar</span>` : ""}${p.scholarCites ? ` <span class="chip" title="Google Scholar citation count, ${esc((S.scholarSync || {}).date || "")}">Cited by ${p.scholarCites}</span>` : ""}</div>
        <div class="chips" style="margin-top:.4rem">${p.topics.map(t => `<a class="chip gray" href="#/publications?topic=${t}">${esc(S.topicLabels[t])}</a>`).join("")}</div>
        <div class="acts">
          ${view ? ext(view, ICON.ext + " View Publication", "btn ghost sm") : ""}
          ${p.doi ? ext("https://doi.org/" + p.doi, "DOI", "btn ghost sm") : ext("https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + p.title + '"'), ICON.ext + " Find on Google Scholar", "btn ghost sm")}
          ${p.abstract ? `<button type="button" class="btn ghost sm" data-act="abs" data-id="${p.id}" aria-expanded="false">Read Abstract</button>` : ""}
          <button type="button" class="btn ghost sm" data-act="cite" data-id="${p.id}">${ICON.copy} Copy Citation</button>
          <button type="button" class="btn ghost sm" data-act="bib" data-id="${p.id}" aria-expanded="false">BibTeX</button>
          <button type="button" class="btn ghost sm" data-act="bibdl" data-id="${p.id}">${ICON.download} Download BibTeX</button>
          ${p.pdf ? `<a class="btn sm" href="${esc(p.pdf)}" download title="Open-access article, ${esc(p.license || "")}">${ICON.download} Download PDF (open access${p.license ? ", " + esc(p.license) : ""})</a>` : p.openAccess && p.doi ? ext("https://doi.org/" + p.doi, ICON.ext + " Free full text (open access)", "btn sm") : ""}
          ${(S.students || []).flatMap(st => (st.apps || []).filter(a => a.paper === p.id && a.demo).map(a => ext(a.demo, ICON.play + " Interactive explorer (" + esc(st.name) + ")", "btn ghost sm"))).join("")}
          ${(d => d ? `<a class="btn ghost sm" href="#/research/${d.id}/figures">Figures from this paper</a>` : "")(S.directions.find(d => (d.figures || []).some(f => f.paper === p.id && f.source === "published")))}
        </div>
        ${rel.length ? `<div class="chips" style="margin-top:.5rem"><span class="small muted" style="align-self:center">Related:</span>${rel.join("")}</div>` : ""}
        <div class="pub-extra" data-for="${p.id}"></div>
      </div></li>`;
    }
    const PAGE = 15; let shown = PAGE;
    function draw(root, keep) {
      const list = filtered();
      if (!keep) shown = PAGE;
      const vis = list.slice(0, shown);
      $("#pub-count", root).textContent = list.length > vis.length ? (list.length === pubs.length ? `Showing ${vis.length} of ${pubs.length} publications` : `Showing ${vis.length} of ${list.length} matching publications (${pubs.length} in total)`) : `Showing ${list.length} of ${pubs.length} publications`;
      const more = $("#pub-more", root); $("#pub-more-row", root).hidden = list.length <= shown; more.textContent = `Show ${Math.min(PAGE, list.length - shown)} more`;
      $("#pub-list", root).innerHTML = list.length ? vis.map(item).join("") : `<li class="status-box">No publications match these filters. <button type="button" class="btn ghost sm" onclick="document.getElementById('f-reset').click()">Reset filters</button></li>`;
      return list;
    }
    return { title: "Publications", html, description: "Searchable publication library of Olaniyi S. Iyiola with BibTeX export: numerical analysis, fractional calculus, optimization and scientific machine learning.",
      after: root => {
        let current = draw(root);
        const upd = () => { current = draw(root); const v = $("#f-q").value.trim(), tpv = $("#f-topic").value, sp = new URLSearchParams(); if (v) sp.set("q", v); if (tpv) sp.set("topic", tpv); const h = "#/publications" + (sp.toString() ? "?" + sp : ""); if (location.hash !== h) history.replaceState(null, "", h); };
        let t; $("#f-q", root).addEventListener("input", () => { clearTimeout(t); t = setTimeout(upd, 150); });
        $$("#pub-filters select, #pub-filters input[type=checkbox]", root).forEach(el => el.addEventListener("change", upd));
        $("#f-reset", root).addEventListener("click", () => { $("#pub-filters", root).reset(); $$("#pub-filters select", root).forEach(s => s.selectedIndex = 0); $("#f-q", root).value = ""; upd(); });
        $("#bib-all", root).addEventListener("click", () => { App.download("iyiola-publications.bib", App.bibtexAll(S.publications.slice().sort((a, b) => b.year - a.year || a.cvNo - b.cvNo)), "application/x-bibtex;charset=utf-8"); App.toast(`Downloaded ${S.publications.length} BibTeX entries`); });
        $("#bib-filtered", root).addEventListener("click", () => { if (!current.length) return App.toast("No results to export"); App.download("iyiola-publications-selection.bib", App.bibtexAll(current), "application/x-bibtex;charset=utf-8"); App.toast(`Downloaded ${current.length} BibTeX entries`); });
        $("#pub-more", root).addEventListener("click", () => { shown += PAGE; current = draw(root, true); const items = $$("#pub-list > li", root); const f = items[shown - PAGE]; if (f) { f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); } });
        $("#pub-list", root).addEventListener("click", e => {
          const b = e.target.closest("button[data-act]"); if (!b) return;
          const p = byId(S.publications, b.dataset.id), box = $(`.pub-extra[data-for="${p.id}"]`, root);
          if (b.dataset.act === "cite") App.copy(App.pubCitation(p), "Citation copied");
          else if (b.dataset.act === "bibdl") App.download(bibKey(p) + ".bib", App.bibtex(p) + "\n", "application/x-bibtex;charset=utf-8");
          else if (b.dataset.act === "bib" || b.dataset.act === "abs") {
            const open = b.getAttribute("aria-expanded") === "true";
            $$(`button[data-id="${p.id}"][aria-expanded]`, root).forEach(x => x.setAttribute("aria-expanded", "false"));
            if (open) { box.innerHTML = ""; return; }
            b.setAttribute("aria-expanded", "true");
            if (b.dataset.act === "bib") { box.innerHTML = `<pre tabindex="0" aria-label="BibTeX entry">${esc(App.bibtex(p))}</pre><button type="button" class="btn ghost sm" style="margin-top:.4rem" data-act="bibcopy" data-id="${p.id}">${ICON.copy} Copy BibTeX</button>`; }
            else box.innerHTML = p.abstract ? `<div class="note-box"><strong>Abstract.</strong> ${esc(p.abstract)}</div>` : `<div class="note-box">The abstract has not yet been added to this site.${p.doi ? ` It is available from the publisher via ${ext("https://doi.org/" + p.doi, "the DOI link")}.` : " It is available from the journal."}</div>`;
          } else if (b.dataset.act === "bibcopy") App.copy(App.bibtex(p), "BibTeX copied");
        });
        const target = qs().get("id"); if (target) { if (!$("#" + target, root)) { shown = 999; current = draw(root, true); } const el = $("#" + target, root); if (el) el.scrollIntoView(); }
      } };
  });

  /* ============================ GALLERY ============================= */
  App.galleryHTML = function (items, group) {
    return `<div class="gallery" data-gallery="${esc(group)}">` + items.map((g, i) => `<figure><button type="button" class="gal-btn" data-i="${i}" aria-label="Enlarge photo: ${esc(g.caption)}"><img src="${esc(g.thumb || g.src)}" alt="${esc(g.alt || g.caption)}" loading="lazy"></button><figcaption>${esc(g.caption)}</figcaption></figure>`).join("") + `</div>`;
  };
  let LB = null;
  function lightbox(items, start) {
    if (!LB) {
      LB = document.createElement("div"); LB.className = "lightbox"; LB.hidden = true;
      LB.setAttribute("role", "dialog"); LB.setAttribute("aria-modal", "true"); LB.setAttribute("aria-label", "Photo viewer");
      LB.innerHTML = `<button type="button" class="lb-close" aria-label="Close photo viewer">✕</button><button type="button" class="lb-prev" aria-label="Previous photo">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-next" aria-label="Next photo">›</button>`;
      document.body.appendChild(LB);
    }
    let i = start; const last = document.activeElement;
    const show = () => { const g = items[i]; const img = $("img", LB); img.src = g.src; img.alt = g.alt || g.caption; $("figcaption", LB).textContent = g.caption + (items.length > 1 ? `  (${i + 1} of ${items.length})` : ""); };
    const step = d => { i = (i + d + items.length) % items.length; show(); };
    const close = () => { LB.hidden = true; document.removeEventListener("keydown", key); document.body.style.overflow = ""; if (last) last.focus(); };
    const key = e => {
      if (e.key === "Escape") close(); else if (e.key === "ArrowRight") step(1); else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") { e.preventDefault(); const f = $$("button", LB).filter(b => !b.hidden); const k = f.indexOf(document.activeElement); f[(k + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
    };
    $(".lb-close", LB).onclick = close; $(".lb-next", LB).onclick = () => step(1); $(".lb-prev", LB).onclick = () => step(-1);
    LB.onclick = e => { if (e.target === LB) close(); };
    $(".lb-prev", LB).hidden = $(".lb-next", LB).hidden = items.length < 2;
    document.addEventListener("keydown", key); document.body.style.overflow = "hidden";
    LB.hidden = false; show(); $(".lb-close", LB).focus();
  }
  App.galleries = {};
  document.addEventListener("click", e => { const b = e.target.closest(".gal-btn"); if (!b) return; const g = b.closest("[data-gallery]"); const items = App.galleries[g.dataset.gallery]; if (items) lightbox(items, +b.dataset.i); });

  /* ============================ STUDENTS ============================ */
  App.studentCard = function (s) {
    const m = s.mentorship || [];
    const co = m.some(x => x.type === "co-supervised"), inf = m.some(x => x.type === "informal");
    return `<article class="card link-card student-card reveal">${App.avatar(s)}<div style="min-width:0">
      <h3><a class="stretch" href="#/students/${s.id}">${esc(s.name)}</a></h3>
      <p class="meta" style="margin:0">${esc(s.level)}${s.cohort ? " · " + esc(s.cohort) : ""}</p>
      <p class="small muted" style="margin:.1rem 0 0">${esc(s.university)}</p>
      <p class="topic">${esc(s.topic)}</p>
      <div class="chips"><span class="chip gray">${esc(dirLabel[s.direction] || "")}</span>${co ? `<span class="chip">Co-supervised</span>` : ""}${inf ? `<span class="chip">Advised informally</span>` : ""}${s.alsoNote ? `<span class="chip">${esc(s.alsoNote)}</span>` : ""}${(s.apps || []).some(a => a.status === "available") ? `<span class="chip navy">Application</span>` : ""}</div>
    </div></article>`;
  };
  const reviewNotice = () => S.studentsReviewNotice ? `<div class="note-box"><strong>Draft for review.</strong> Student profiles are prepared from the CV and appear publicly only after each student has reviewed them and given permission. Photographs are shown only with consent; initials are used otherwise.</div>` : "";

  const groupRoute = { current: "phd-current", alumni: "phd-alumni", masters: "masters", undergraduate: "undergrad", mentees: "mentees" };
  App.studentSubs = () => [["", "Overview"], ["current", "Current doctoral"], ["alumni", "Doctoral alumni"], ["masters", "Master's"], ["undergraduate", "Undergraduate"], ["mentees", "Informal mentees"], ["moments", "Photo gallery"], ["committees", "Committee service"], ["success", "Success Wall"], ["programs", "Summer programs"]];
  const stuNav = k => App.subnav("students", App.studentSubs(), k, "Research group pages");
  function groupCards(L, gr) {
    if (gr === "undergrad") { const cohorts = [...new Set(L.map(s => s.cohort))]; return cohorts.map(c => `<h2 style="font-size:1.2rem;margin:1.4rem 0 .7rem">${esc(c)}</h2><div class="grid c3">${L.filter(s => s.cohort === c).map(App.studentCard).join("")}</div>`).join(""); }
    return `<div class="grid c3">${L.map(App.studentCard).join("")}</div>`;
  }
  function momentsList(all) {
    return all.flatMap(s => (s.gallery || []).filter((g, i, arr) => g.highlight || (!arr.some(x => x.highlight) && i < 4)).map(g => Object.assign({}, g, { caption: s.name + ": " + g.caption })));
  }

  App.route("students", (rest) => {
    const sub = rest[0];
    if (sub === "success") return successWall();
    if (sub === "programs") return programsPage();
    const all = visibleStudents();
    const counts = g => all.filter(s => s.group === g).length;
    const head = (label, lead) => App.pageHead(label === "Overview" ? "Research Group &amp; Students" : esc(label), lead, label === "Overview" ? [["Students"]] : [["Students", "#/students"], [label]], P.groupName);
    if (sub && groupRoute[sub]) {
      const gr = groupRoute[sub], G = all.filter(s => s.group === gr).concat(all.filter(s => s.group !== gr && (s.alsoGroups || []).includes(gr)).map(s => Object.assign({}, s, s.alsoAs && s.alsoAs[gr] || {})));
      const html = head(S.studentGroups[gr], gr === "mentees" ? "Doctoral researchers at the University of Louisiana at Lafayette, officially supervised by Prof. Bruce Wade, whom Prof. Iyiola advised informally from a distance. They are not his own doctoral students." : `${G.length} ${G.length === 1 ? "student" : "students"} mentored in the ${esc(P.groupName)}.`) + stuNav(sub) + `
      <section class="section tight"><div class="container">
        <form class="filters" id="stu-filters" onsubmit="return false" aria-label="Filter students">
          <div class="wide"><label for="s-q">Search name, topic or interest</label><input type="search" id="s-q" placeholder="e.g. exponential integrators, image recovery"></div>
          <div><label for="s-dir">Research direction</label><select id="s-dir"><option value="">All directions</option>${Object.keys(dirLabel).map(k => `<option value="${k}">${esc(dirLabel[k])}</option>`).join("")}</select></div>
          <div><label for="s-type">Supervision</label><select id="s-type"><option value="">All</option><option value="direct">Primary supervision</option><option value="co-supervised">Co-supervision</option><option value="informal">Informal advising</option></select></div>
        </form>
        <p class="result-bar" id="stu-count" aria-live="polite"></p>
        <div id="stu-groups"></div>
      </div></section>`;
      return { title: S.studentGroups[gr], html, description: S.studentGroups[gr] + " of the Iyiola Research Group.",
        after: root => {
          const draw = () => {
            const q = $("#s-q").value.trim().toLowerCase(), d = $("#s-dir").value, t = $("#s-type").value;
            const L = G.filter(s => (!q || (s.name + " " + s.topic + " " + (s.mastersTopic || "") + " " + (s.interests || []).join(" ") + " " + s.university).toLowerCase().includes(q)) && (!d || s.direction === d) && (!t || s.mentorship.some(m => m.type === t)));
            $("#stu-count").textContent = `Showing ${L.length} of ${G.length}`;
            $("#stu-groups").innerHTML = L.length ? groupCards(L, gr) : `<p class="status-box">No students match these filters.</p>`;
            $$("#stu-groups .reveal").forEach(el => el.classList.add("in"));
          };
          $("#s-q", root).addEventListener("input", draw); $$("#stu-filters select", root).forEach(el => el.addEventListener("change", draw)); draw();
        } };
    }
    if (sub === "moments") {
      const moments = momentsList(all); App.galleries.moments = moments;
      return { title: "Photo gallery · Students", html: head("Photo gallery", "The research group at conferences, talks and award ceremonies. Select a photo to enlarge it; use the arrow keys to browse.") + stuNav("moments") + `<section class="section tight"><div class="container">${App.galleryHTML(moments, "moments")}<p class="small muted" style="margin-top:1rem">Each student's full set of photos is on the Photo Gallery tab of their profile.</p></div></section>` };
    }
    if (sub === "committees") {
      return { title: "Committee service · Students", html: head("Doctoral committee service", "Committee membership for students supervised by colleagues (not direct supervision).") + stuNav("committees") + `<section class="section tight"><div class="container">
        <div class="table-wrap"><table><thead><tr><th scope="col">Student</th><th scope="col">Dissertation topic</th><th scope="col">Advisor</th><th scope="col">Institution</th><th scope="col">When</th></tr></thead><tbody>${S.committees.map(c => `<tr><td>${esc(c.name)}</td><td>${esc(c.topic)}</td><td>${esc(c.advisor)}</td><td>${esc(c.where)}</td><td>${esc(c.when)}</td></tr>`).join("")}</tbody></table></div></div></section>` };
    }
    if (sub) { const s = byId(S.students, sub); if (!s || s.public === false) return App.routes.notfound(); return studentProfile(s, rest[1] || "overview"); }
    const moments = momentsList(all); App.galleries.moments = moments.slice(0, 8);
    const gl = { "phd-current": "current", "phd-alumni": "alumni", masters: "masters", undergrad: "undergraduate", mentees: "mentees" };
    const html = head("Overview", `Doctoral, master's and undergraduate researchers mentored in the ${esc(P.groupName)}, working across numerical analysis, optimization and scientific machine learning.`) + stuNav("") + `
    <section class="section tight"><div class="container">
      ${reviewNotice()}
      <div class="grid c4 explore">${Object.keys(S.studentGroups).map(g => `<article class="card link-card group-tile"><div class="v">${counts(g)}</div><h2 style="font-size:1.05rem;margin:.2rem 0 .3rem"><a class="stretch" href="#/students/${gl[g]}">${esc(S.studentGroups[g])}</a></h2><div class="tile-faces">${all.filter(s => s.group === g).slice(0, 6).map(s => App.avatar(s)).join("")}</div></article>`).join("")}</div>
      <form class="filters" id="stu-filters" onsubmit="return false" aria-label="Search students" style="margin-top:1.5rem;grid-template-columns:1fr">
        <div><label for="s-q">Find a student by name, topic or interest</label><input type="search" id="s-q" placeholder="e.g. Amara, exponential integrators, image recovery"></div>
      </form>
      <p class="result-bar" id="stu-count" aria-live="polite"></p>
      <div id="stu-groups"></div>
      <div class="btn-row"><a class="btn ghost sm" href="#/students/success">Student Success Wall: ${S.studentAwards.length} awards ${ICON.arrow}</a><a class="btn ghost sm" href="#/opportunities">Join the research group ${ICON.arrow}</a></div>
    </div></section>
    ${moments.length ? `<section class="section alt" aria-labelledby="mom-h"><div class="container"><div class="section-head"><div><p class="eyebrow">Research group in action</p><h2 id="mom-h">Conferences, talks and awards</h2></div><a class="btn ghost sm" href="#/students/moments">All ${moments.length} photos ${ICON.arrow}</a></div>${App.galleryHTML(moments.slice(0, 8), "moments")}</div></section>` : ""}`;
    return { title: "Students", html, description: "Doctoral, master's and undergraduate students of the Iyiola Research Group at Morgan State University.",
      after: root => {
        const draw = () => {
          const q = $("#s-q").value.trim().toLowerCase();
          if (q.length < 2) { $("#stu-count").textContent = ""; $("#stu-groups").innerHTML = ""; return; }
          const L = all.filter(s => (s.name + " " + s.topic + " " + (s.mastersTopic || "") + " " + (s.interests || []).join(" ") + " " + s.university).toLowerCase().includes(q));
          $("#stu-count").textContent = `${L.length} ${L.length === 1 ? "student matches" : "students match"} “${$("#s-q").value.trim()}”`;
          $("#stu-groups").innerHTML = L.length ? `<div class="grid c3">${L.map(App.studentCard).join("")}</div>` : `<p class="status-box">No students match this search.</p>`;
          $$("#stu-groups .reveal").forEach(el => el.classList.add("in"));
        };
        $("#s-q", root).addEventListener("input", draw);
      } };
  });

  function studentApps(s) {
    const apps = s.apps || [];
    if (!apps.length) return `<div class="status-box"><strong>Coming Soon.</strong> Interactive applications developed by ${esc(s.name.split(" ")[0])} will appear here with Launch, Source, Report and Documentation links once they are completed and reviewed.</div>`;
    return `<div class="grid c2">${apps.map(a => {
      if (a.status !== "available") return `<article class="card"><h3>${esc(a.title)}</h3><span class="chip gray">Coming Soon</span>${a.summary ? `<p class="small">${esc(a.summary)}</p>` : ""}</article>`;
      const demo = a.appId ? "#/lab/" + a.appId : a.demo;
      return `<article class="card"><h3>${esc(a.title)}</h3>${a.summary ? `<p class="small">${esc(a.summary)}</p>` : ""}${a.note ? `<p class="small muted">${esc(a.note)}</p>` : ""}<div class="btn-row">${demo ? (/^https?:/.test(demo) ? ext(demo, ICON.play + " Launch", "btn sm") : `<a class="btn sm" href="${esc(demo)}">${ICON.play} Launch</a>`) : ""}${a.source ? ext(a.source, ICON.code + " Source", "btn ghost sm") : ""}${a.report ? `<a class="btn ghost sm" href="${esc(a.report)}">${ICON.doc} Report</a>` : ""}${a.docs ? `<a class="btn ghost sm" href="${esc(a.docs)}">Docs</a>` : ""}</div></article>`;
    }).join("")}</div>`;
  }
  function studentPresentations(s) {
    const fromAwards = S.studentAwards.filter(a => a.student === s.id && /presentation|poster|3MT|thesis/i.test(a.title)).map(a => ({ date: a.date, title: a.title, event: a.event }));
    const fromNews = S.news.filter(n => (n.students || []).includes(s.id) && /conference|talk|workshop/.test(n.type)).map(n => ({ date: App.fmtDate(n.date), title: n.title, event: n.text }));
    const list = fromAwards.concat(fromNews.filter(n => !fromAwards.some(a => a.event && n.event && n.event.includes(a.event.split(",")[0])))) ;
    const extra = (s.presentations || []).map(p => ({ date: p.date, title: p.title, event: p.event, slides: p.slides, poster: p.poster, image: p.image, abstract: p.abstract }));
    const sig = x => { const t = (x.title + " " + x.event + " " + x.date).toLowerCase(); const k = (t.match(/caarms|mathfest|siam|nsea|icm|three minute|3mt|spring into research/) || [""])[0]; const y = (t.match(/20\d\d/) || [""])[0]; return k && y ? k + y : null; };
    const seenSig = new Set(extra.map(sig).filter(Boolean));
    const all = extra.concat(list.filter(l => { const k = sig(l); if (k && seenSig.has(k)) return false; if (k) seenSig.add(k); return true; }));
    const dv = d => { const t = Date.parse(String(d).replace(/–.*/, "")); return isNaN(t) ? 0 : t; };
    all.sort((x, y) => dv(y.date) - dv(x.date));
    if (!all.length) return `<div class="status-box">Conference presentations and posters will be listed here after review.</div>`;
    return `<ul class="clean">${all.map(p => `<li class="news-item"><div class="d">${esc(p.date)}</div><div><h3>${esc(p.title)}</h3><p class="small muted" style="margin:0">${esc(p.event)}</p>${p.abstract ? `<details class="small" style="margin-top:.4rem"><summary>Abstract</summary><p style="margin:.4rem 0 0">${esc(p.abstract)}</p></details>` : ""}${p.image ? `<img class="news-img" src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : ""}${p.slides || p.poster ? `<div class="btn-row">${p.slides ? `<a class="btn ghost sm" href="${esc(p.slides)}">Slides</a>` : ""}${p.poster ? `<a class="btn ghost sm" href="${esc(p.poster)}">Poster</a>` : ""}</div>` : ""}</div></li>`).join("")}</ul>`;
  }

  /* extra profile sections taken from a student's CV (public information only) */
  function stuExtraAwards(s) {
    const H = s.honors || [], T = s.travelAwards || [];
    return (H.length ? `<h3 style="margin-top:1.5rem">Honors and scholarships</h3><ul class="clean award-list">${H.map(a => `<li><span class="trophy" aria-hidden="true">★</span><div><h3>${esc(a.title)}</h3><p class="small muted" style="margin:0">${esc(a.event || "")}${a.date ? " · " + esc(a.date) : ""}</p></div></li>`).join("")}</ul>` : "") +
      (T.length ? `<h3 style="margin-top:1.5rem">Travel awards (${T.length})</h3><div class="table-wrap"><table><thead><tr><th scope="col">Date</th><th scope="col">Sponsor</th><th scope="col">Event</th></tr></thead><tbody>${T.map(t => `<tr><td style="white-space:nowrap">${esc(t[0])}</td><td>${esc(t[1])}</td><td>${esc(t[2])}</td></tr>`).join("")}</tbody></table></div>` : "");
  }
  function stuCvDetails(s) {
    const sec = (t, L, f) => (L || []).length ? `<div class="card"><h3>${t}</h3><ul class="ticks small">${L.map(f || (x => `<li>${esc(x)}</li>`)).join("")}</ul></div>` : "";
    const html = sec("Education", s.education, e => `<li><strong>${esc(e.degree)}</strong>, ${esc(e.school)} <span class="muted">(${esc(e.years)})</span>${e.note ? `<br><span class="muted">${esc(e.note)}</span>` : ""}</li>`) +
      sec("Academic appointments", s.appointments) + sec("Teaching", s.teaching) + sec("Service and leadership", s.service) + sec("Peer review", s.referee) + sec("Professional memberships", s.memberships);
    return html ? `<div class="grid c2 stu-cv" style="margin-top:1.5rem">${html}</div>` : "";
  }
  function studentProfile(s, tab) {
    const presHTML = studentPresentations(s);
    if ((s.gallery || []).length) App.galleries["stu-" + s.id] = s.gallery;
    const pubs = S.publications.filter(p => (p.students || []).includes(s.id)).sort((a, b) => b.year - a.year);
    const subm = S.submitted.filter(p => (p.students || []).includes(s.id));
    const prep = S.inPreparation.filter(p => (p.students || []).includes(s.id));
    const projects = (s.projects || []).map(id => byId(S.projects, id)).filter(Boolean).concat(S.projects.filter(p => (p.contributions || []).some(c => c[0] === s.id) && !(s.projects || []).includes(p.id)));
    const awards = S.studentAwards.filter(a => a.student === s.id);
    const contrib = S.projects.map(p => (p.contributions || []).find(c => c[0] === s.id)).filter(Boolean);
    const id = "stu";
    const has = { projects: projects.length || prep.length || contrib.length, publications: pubs.length || subm.length || (s.otherPubs || []).length, applications: (s.apps || []).some(a => a.status === "available"), reports: (s.reports || []).length, presentations: !/status-box/.test(presHTML), awards: awards.length || (s.honors || []).length || (s.travelAwards || []).length, gallery: (s.gallery || []).length };
    const tabs = [["overview", "Overview"], ["projects", "Research Projects"], ["publications", "Publications"], ["applications", "Computational Applications"], ["reports", "Research Reports"], ["presentations", "Conference Presentations"], ["awards", "Awards and Achievements"], ["gallery", "Photo Gallery"]].filter(t => t[0] === "overview" || has[t[0]]);
    if (!tabs.some(t => t[0] === tab)) tab = "overview";
    const P2 = (k, h) => has[k] ? App.panel(id, k, tab, h) : "";
    const html = App.pageHead(esc(s.name), esc(s.status), [["Students", "#/students"], [S.studentGroups[s.group], "#/students/" + ({ "phd-current": "current", "phd-alumni": "alumni", masters: "masters", undergrad: "undergraduate", mentees: "mentees" })[s.group]], [s.name]], S.studentGroups[s.group]) + `
    <section class="section tight"><div class="container">
      ${reviewNotice()}
      <div class="profile-head card" style="margin-bottom:1.5rem">${App.avatar(s, true)}<div style="flex:1;min-width:240px">
        <p class="meta" style="margin:0">${esc(s.level)}</p><p style="margin:.2rem 0">${esc(s.university)}</p>
        <div class="chips"><a class="chip gray" href="#/research/${dirRoute[s.direction]}">${esc(dirLabel[s.direction] || "")}</a>${s.cohort ? `<span class="chip gray">${esc(s.cohort)}</span>` : ""}</div>${s.website ? `<div class="btn-row" style="margin-top:.6rem">${ext(s.website, ICON.ext + " Personal website", "btn ghost sm")}</div>` : ""}</div>
        <dl class="kv" style="flex:1;min-width:260px">${s.mentorship.map(m => `<dt>${esc(m.level)}</dt><dd>${m.type === "informal" ? "Advised informally from a distance by Prof. Iyiola; officially supervised by " + esc(m.with || "another advisor") : m.type === "co-supervised" ? "Co-supervised" + (m.with ? " with " + esc(m.with) : "") : "Supervised by Prof. Iyiola"} · ${esc(m.period)} · ${esc(m.institution)}</dd>`).join("")}</dl>
      </div>
      <div data-tabs>
      ${App.tabsHTML(id, tabs, tab)}
      ${App.panel(id, "overview", tab, `<div class="two-col"><div><h3>${s.group.startsWith("phd") ? "Dissertation research" : s.group === "masters" ? "Thesis research" : "Research project"}</h3><p class="lead" style="font-size:1.1rem">${esc(s.topic)}</p>${s.mastersTopic ? `<h3>Master's thesis</h3><p>${esc(s.mastersTopic)}</p>` : ""}${s.methods ? `<h3>Methods</h3><p>${esc(s.methods)}</p>` : ""}${(s.roles || []).length ? `<h3>Roles</h3><ul class="ticks">${s.roles.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}</div>
        <aside class="card"><h3>Research interests</h3><div class="chips">${(s.interests || []).map(i => `<span class="chip gray">${esc(i)}</span>`).join("")}</div><h3 style="margin-top:1.2rem">At a glance</h3><dl class="kv"><dt>Publications</dt><dd>${pubs.length}</dd><dt>Awards</dt><dd>${awards.length + (s.honors || []).length}</dd><dt>Projects</dt><dd>${projects.length}</dd></dl></aside></div>` + stuCvDetails(s))}
      ${P2("projects", (projects.length ? `<div class="grid c3">${projects.map(App.projectCard).join("")}</div>` : "") + (contrib.length ? `<h3 style="margin-top:1.5rem">Contributions</h3><ul class="ticks">${contrib.map(c => `<li>${esc(c[1])}</li>`).join("")}</ul>` : "") + (prep.length ? `<h3 style="margin-top:1.5rem">Ongoing work</h3><ul class="ticks">${prep.map(p => `<li>${esc(p.title)} <span class="chip gray">In preparation</span></li>`).join("")}</ul>` : "") + (!projects.length && !prep.length && !contrib.length ? `<div class="status-box">Project descriptions (background, methodology, applications and demonstrations) will be added after review.</div>` : ""))}
      ${P2("publications", (pubs.length ? `<ul class="pub-list">${pubs.map(App.pubShort).join("")}</ul><a class="btn ghost sm" href="#/publications?student=${s.id}">Open in publication library</a>` : `<p class="status-box">No published papers with this student are recorded yet.</p>`) + (subm.length ? `<h3 style="margin-top:1.5rem">Submitted</h3><ul class="ticks">${subm.map(p => `<li>${esc(p.title)}. <span class="muted">${esc(p.venue)}</span></li>`).join("")}</ul>` : "") + ((s.otherPubs || []).length ? `<h3 style="margin-top:1.5rem">Other publications and proceedings</h3><ul class="ticks small">${s.otherPubs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""))}
      ${P2("applications", studentApps(s))}
      ${P2("reports", (s.reports || []).length ? `<ul class="ticks">${s.reports.map(r => `<li><a href="${esc(r.file)}">${esc(r.title)}</a> <span class="muted">${esc(r.date || "")}</span></li>`).join("")}</ul>` : `<div class="status-box">Research reports and posters will be posted here once they are reviewed and approved for public release.</div>`)}
      ${P2("presentations", presHTML)}
      ${P2("awards", (awards.length ? awards.length ? `<div class="grid c2">${awards.map(a => `<article class="card"><div class="card-top"><span class="trophy" aria-hidden="true">★</span><span class="meta">${esc(a.date)}</span></div><h3 style="font-size:1.05rem;margin-top:.5rem">${esc(a.title)}</h3><p class="small muted" style="margin:0">${esc(a.event)}</p>${a.image ? `<img class="news-img" src="${esc(a.image)}" alt="${esc(a.imageAlt || a.title)}" loading="lazy">` : ""}</article>`).join("")}</div>` : `<div class="status-box">No awards are recorded yet.</div>` : "") + stuExtraAwards(s))}
      ${(s.gallery || []).length ? App.panel(id, "gallery", tab, `<p class="small muted">Select a photo to enlarge it. Use the arrow keys to browse.</p>` + App.galleryHTML(s.gallery, "stu-" + s.id)) : ""}
      </div>
      <p style="margin-top:2rem"><a href="#/students/${({ "phd-current": "current", "phd-alumni": "alumni", masters: "masters", undergrad: "undergraduate", mentees: "mentees" })[s.group]}">← ${esc(S.studentGroups[s.group])}</a></p>
    </div></section>`;
    return { title: s.name, html, description: s.name + ", " + s.level + ", " + P.groupName + ": " + s.topic,
      after: root => { const box = $("[data-tabs]", root); App.tabs(box, k => { const h = "#/students/" + s.id + "/" + k; if (location.hash !== h) history.replaceState(null, "", h); }); } };
  }

  function awardKind(a) { const t = a.title; if (/3MT|Three Minute/i.test(t)) return "3mt"; if (/poster/i.test(t)) return "poster"; if (/oral/i.test(t)) return "oral"; if (/dissertation/i.test(t)) return "dissertation"; return "honor"; }
  const kindLabel = { poster: "Poster awards", oral: "Oral presentation awards", "3mt": "Three Minute Thesis", dissertation: "Dissertation", honor: "Honors & recognition" };
  function successWall() {
    const A = S.studentAwards, years = [...new Set(A.map(a => a.year))].sort((a, b) => b - a);
    const studs = [...new Set(A.map(a => a.student))].map(id => byId(S.students, id)).filter(s => s && s.public !== false);
    const html = App.pageHead("Student Success Wall", "Awards and recognition earned by students of the Iyiola Research Group at national and international meetings.", [["Students", "#/students"], ["Success Wall"]], "Student achievements") + stuNav("success") + `
    <section class="section tight"><div class="container">
      <div class="metrics" style="margin-bottom:1.5rem"><div class="metric"><div class="v">${A.length}</div><div class="l">Student awards</div></div><div class="metric"><div class="v">${studs.length}</div><div class="l">Award-winning students</div></div><div class="metric"><div class="v">${A.filter(a => /1st|first|Best Ph\.D/i.test(a.title)).length}</div><div class="l">First-place and best-in-program awards</div></div></div>
      <form class="filters" onsubmit="return false" id="wall-f" aria-label="Filter awards"><div><label for="w-year">Year</label><select id="w-year"><option value="">All years</option>${years.map(y => `<option>${y}</option>`).join("")}</select></div><div><label for="w-stu">Student</label><select id="w-stu"><option value="">All students</option>${studs.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></div><div><label for="w-kind">Type</label><select id="w-kind"><option value="">All types</option>${Object.keys(kindLabel).map(k => `<option value="${k}">${kindLabel[k]}</option>`).join("")}</select></div></form>
      <p class="result-bar" id="wall-count" aria-live="polite"></p>
      <div class="wall" id="wall"></div>
    </div></section>`;
    return { title: "Student Success Wall", html, description: "Awards and recognition earned by students of the Iyiola Research Group.",
      after: root => {
        const draw = () => {
          const y = $("#w-year").value, st = $("#w-stu").value, k = $("#w-kind").value;
          const L = A.filter(a => (!y || String(a.year) === y) && (!st || a.student === st) && (!k || awardKind(a) === k));
          $("#wall-count").textContent = `Showing ${L.length} of ${A.length} awards`;
          $("#wall").innerHTML = L.map(a => { const s = byId(S.students, a.student); return `<article class="card">${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.imageAlt || a.title)}" loading="lazy" style="border-radius:10px;margin-bottom:.75rem">` : ""}<div class="card-top"><span class="trophy" aria-hidden="true">★</span><span class="chip gray">${kindLabel[awardKind(a)]}</span></div><h3 style="font-size:1.08rem;margin:.6rem 0 .3rem">${esc(a.title)}</h3><p class="small" style="margin:0 0 .4rem">${s ? `<a href="#/students/${s.id}">${esc(s.name)}</a>` : ""}</p><p class="small muted" style="margin:0">${esc(a.event)}</p><p class="meta" style="margin:.5rem 0 0">${esc(a.date)}</p></article>`; }).join("") || `<p class="status-box">No awards match these filters.</p>`;
        };
        $$("#wall-f select", root).forEach(el => el.addEventListener("change", draw)); draw();
      } };
  }

  function programsPage() {
    const ids = ["siam-simons-2027", "ceamls-2026", "ceamls-2025", "google-ari-2024"];
    const progs = ids.map(id => byId(S.projects, id)).filter(Boolean);
    const ug = visibleStudents().filter(s => s.group === "undergrad");
    const cohorts = [...new Set(ug.map(s => s.cohort))];
    const html = App.pageHead("Summer Research Programs", "Undergraduate research programs in which Professor Iyiola serves or has served as a faculty mentor.", [["Students", "#/students"], ["Summer programs"]], "Undergraduate research") + stuNav("programs") + `
    <section class="section tight"><div class="container">
      <div class="grid c2">${progs.map(App.projectCard).join("")}</div>
      <div class="note-box">Each program has its own eligibility rules and application process, run by the host institution. For the SIAM-Simons program, see ${ext("https://www.siam.org/programs-initiatives/programs/siam-simons-undergraduate-summer-research-program/", "SIAM\u2019s program page")}. This site does not accept applications.</div>
      ${cohorts.map(c => `<h2 style="font-size:1.4rem;margin-top:2rem">${esc(c)}</h2><div class="grid c3">${ug.filter(s => s.cohort === c).map(App.studentCard).join("")}</div>`).join("")}
    </div></section>`;
    return { title: "Summer Research Programs", html };
  }

  /* ============================ TEACHING ============================ */
  App.route("teaching", (rest) => {
    const T = S.teaching;
    const tsubs = [["", "Philosophy &amp; evaluations"], ["practices", "Teaching practices"], ["courses", "Courses taught"], ["mentoring", "Mentoring &amp; new courses"]];
    const tsub = App.pick(tsubs, rest[0] || ""), tl = tsubs.find(x => x[0] === tsub)[1].replace("&amp;", "&");
    const sec = {};
    sec[""] = `
    <section class="section"><div class="container two-col">
      <div>${T.philosophy.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      <aside class="card" aria-labelledby="eval-h"><p class="eyebrow">Teaching Effectiveness and Recognition</p><h2 id="eval-h" style="font-size:1.3rem">Evaluations, ${esc(T.evaluations.period)}</h2>
        <div class="metrics" style="grid-template-columns:1fr 1fr">${T.evaluations.items.map(m => `<div class="metric"><div class="v">${esc(m.value)}</div><div class="l">${esc(m.label)}</div></div>`).join("")}</div>
        <p class="small muted" style="margin-top:.75rem">${esc(T.evaluations.note)}</p></aside>
    </div></section>`;
    sec.practices = `
    <section class="section"><div class="container"><p class="eyebrow">In the classroom</p><h2>Teaching practices</h2>
      <div class="grid c3">${T.practices.map(p => `<article class="card reveal"><h3 style="font-size:1.08rem">${esc(p.title)}</h3><p class="small" style="margin:0">${esc(p.text)}</p></article>`).join("")}</div></div></section>
    <section class="section alt"><div class="container two-col">
      <div><p class="eyebrow">Recognition</p><h2>Teaching effectiveness</h2><ul class="ticks">${T.effectiveness.map(e => `<li>${esc(e)}</li>`).join("")}</ul></div>
      <article class="card"><p class="eyebrow">Featured course · ${esc(T.featuredCourse.code)}</p><h3>${esc(T.featuredCourse.title)}</h3><p class="meta">${esc(T.featuredCourse.where)}</p><p class="small">${esc(T.featuredCourse.text)}</p><div class="chips">${T.featuredCourse.topics.map(t => `<span class="chip gray">${esc(t)}</span>`).join("")}</div></article>
    </div></section>`;
    const thrive = (S.photoSets || {}).thrive || [];
    if (thrive.length) sec.practices += `
    <section class="section"><div class="container"><p class="eyebrow">Summer teaching</p><h2>Thrive Scholars Summer Academy</h2>
      <p style="max-width:80ch">From 2023 to 2025, Professor Iyiola taught mathematics at the Thrive Scholars Summer Academy at Amherst College and served as chair of its mathematics department, leading 11 faculty members and 22 teaching assistants. Thrive Scholars is a nationwide program that prepares high-achieving students from low-income and underrepresented backgrounds with the academic and professional skills needed to excel at selective colleges and universities.</p>
      ${App.galleryHTML(thrive, "thrive")}</div></section>`;
    sec.courses = `
    <section class="section"><div class="container"><p class="eyebrow">Courses</p><h2>Courses taught</h2>
      <div class="region-chips" role="group" aria-label="Filter courses by level"><button type="button" data-lv="all" aria-pressed="true">All</button><button type="button" data-lv="grad" aria-pressed="false">Graduate</button><button type="button" data-lv="ug" aria-pressed="false">Undergraduate</button></div>
      <div class="grid c3" id="courses">${T.courses.map(c => `<article class="card" data-lv="${c.level}"><div class="card-top"><h3 style="font-size:1.05rem;margin:0">${esc(c.area)}</h3><span class="chip gray">${c.level === "grad" ? "Graduate" : "Undergraduate"}</span></div><ul class="clean small" style="margin:.6rem 0">${c.items.map(i => `<li style="margin:.25rem 0">${esc(i)}</li>`).join("")}</ul>${(c.apps || []).length ? `<div class="chips"><span class="small muted" style="align-self:center">Lab demos:</span>${c.apps.map(App.appChip).join("")}</div>` : ""}${c.syllabus ? `<a class="btn ghost sm" href="${esc(c.syllabus)}">Syllabus</a>` : ""}</article>`).join("")}</div>
    </div></section>`;
    sec.mentoring = `
    <section class="section"><div class="container two-col">
      <div><p class="eyebrow">Mentoring</p><h2>Research mentoring</h2><p>${esc(T.mentoring)}</p><a class="btn ghost" href="#/students">Meet the research group</a></div>
      <div><p class="eyebrow">Course development</p><h2>Proposed courses <span class="proposed-tag">Proposed</span></h2>${T.proposed.map(c => `<article class="card" style="margin-bottom:1rem"><h3 style="font-size:1.05rem">${esc(c.title)}</h3><p class="small" style="margin:0">${esc(c.text)}</p></article>`).join("")}</div>
    </div></section>`;
    const html = App.pageHead("Teaching", tsub ? "" : esc(T.theme), tsub ? [["Teaching", "#/teaching"], [tl]] : [["Teaching"]], tsub ? "Teaching" : "Teaching philosophy") + App.subnav("teaching", tsubs, tsub, "Teaching pages") + sec[tsub];
    return { title: tsub ? tl + " · Teaching" : "Teaching", html, description: "Teaching philosophy, courses and teaching recognition of Professor Olaniyi S. Iyiola.",
      after: root => $$(".region-chips button", root).forEach(b => b.addEventListener("click", () => { $$(".region-chips button", root).forEach(x => x.setAttribute("aria-pressed", x === b)); $$("#courses [data-lv]", root).forEach(c => c.hidden = b.dataset.lv !== "all" && c.dataset.lv !== b.dataset.lv); })) };
  });

  /* ========================= COMPUTATIONAL LAB ====================== */
  const loading = {};
  function loadApp(id, cb) {
    if (window.OSILab && OSILab.apps[id]) return cb(true);
    if (loading[id]) { loading[id].push(cb); return; }
    loading[id] = [cb];
    const s = document.createElement("script"); s.src = "apps/" + id + "/app.js";
    s.onload = () => { loading[id].forEach(f => f(true)); delete loading[id]; };
    s.onerror = () => { loading[id].forEach(f => f(false)); delete loading[id]; };
    document.body.appendChild(s);
  }
  document.addEventListener("click", e => { const l = e.target.closest("a[data-src]"); if (l && window.__SRC && window.__SRC[l.dataset.src]) { e.preventDefault(); App.download(l.dataset.src + "-app.js", window.__SRC[l.dataset.src], "text/javascript;charset=utf-8"); App.toast("Source code downloaded"); } });
  App.route("lab", (rest) => {
    const id = rest[0];
    if (id) {
      const a = byId(S.applications, id); if (!a) return App.routes.notfound();
      const i = S.applications.indexOf(a), prev = S.applications[(i - 1 + S.applications.length) % S.applications.length], next = S.applications[(i + 1) % S.applications.length];
      const pubs = (a.pubs || []).map(x => byId(S.publications, x)).filter(Boolean);
      const rel = (a.related || []).map(x => byId(S.publications, x)).filter(Boolean);
      const full = rest[1] === "full";
      const html = full ? `<section class="lab-full"><div class="lab-full-bar"><a class="btn ghost sm" href="#/lab/${a.id}">← Exit full screen</a><h1 tabindex="-1">${a.n}. ${esc(a.title)}</h1><span class="eyebrow" style="margin:0"></span></div><div class="lab-embed" id="lab-mount" aria-live="polite"><p class="muted">Loading the application…</p></div></section>` : App.pageHead(esc(a.title), esc(a.summary), [["Computational Lab", "#/lab"], [a.title]], P.labName + " · Application " + a.n) + `
      <section class="section tight"><div class="container">
        <div class="lab-embed" id="lab-mount" aria-live="polite"><p class="muted">Loading the application…</p></div>
        <div class="btn-row" style="margin-top:1rem"><a class="btn ghost sm" href="#/lab/${a.id}/full">${ICON.ext} Open full-screen version</a><a class="btn ghost sm" href="apps/${a.id}/app.js" data-src="${a.id}" target="_blank" rel="noopener">${ICON.code} Source code</a><a class="btn ghost sm" href="#/research/${a.direction}">Related research direction</a></div>
        ${a.pubNote ? `<h2 style="font-size:1.3rem;margin-top:2rem">Connection to published research</h2><p class="small">${a.pubNote}</p>` : `<p class="note-box" style="margin-top:2rem">This application is an educational demonstration of standard methods. It is not linked to a specific publication.</p>`}
        ${pubs.length ? `<h3 style="font-size:1.1rem;margin-top:1rem">Method implemented from</h3><ul class="pub-list">${pubs.map(App.pubShort).join("")}</ul>` : ""}
        ${rel.length ? `<h3 style="font-size:1.1rem;margin-top:1rem">Related research (its methods are not implemented here)</h3><ul class="pub-list">${rel.map(App.pubShort).join("")}</ul>` : ""}
        ${(a.projects || []).length ? `<div class="chips" style="margin-top:1rem"><span class="small muted" style="align-self:center">Related projects:</span>${a.projects.map(App.projectChip).join("")}</div>` : ""}
        <nav class="btn-row" style="margin-top:2rem;justify-content:space-between" aria-label="Other applications"><a class="btn ghost sm" href="#/lab/${prev.id}">← ${esc(prev.title)}</a><a class="btn ghost sm" href="#/lab/${next.id}">${esc(next.title)} →</a></nav>
      </div></section>`;
      return { title: a.title, html, description: a.title + ": " + a.summary,
        after: root => { const box = $("#lab-mount", root); loadApp(a.id, ok => { if (!box.isConnected) return; if (!ok) { box.innerHTML = `<p class="note-box warn">The application could not be loaded. Try the <a href="apps/${a.id}/index.html">standalone version</a>.</p>`; return; } OSILab.mount(a.id, box, { base: "", hideHead: true }); const d = OSILab.apps[a.id]; if (d && d.badge) { const h = $(".page-head .eyebrow, .lab-full-bar .eyebrow", root); if (h) h.insertAdjacentHTML("beforeend", (h.textContent ? " · " : "") + `<span class="lab-badge">${esc(d.badge)}</span>`); } App.typeset(box); }); } };
    }
    const stuApps = visibleStudents().flatMap(s => (s.apps || []).map(x => Object.assign({ student: s }, x)));
    const html = App.pageHead("Computational Lab", `The ${esc(P.labName)}: interactive, browser-based applications for exploring the mathematics behind my research. Every application runs locally in your browser; no data leaves your computer.`, [["Computational Lab"]], P.labName) + `
    <section class="section tight"><div class="container">
      <div class="grid c2">${S.applications.map(a => `<article class="card app-card reveal"><div class="card-top"><div class="app-ico">${App.appIcon(a.icon)}</div><span class="chip ${a.status === "available" ? "navy" : "gray"}">${a.status === "available" ? "Available" : "Coming Soon"}</span></div>
        <h2 style="font-size:1.2rem;margin:.6rem 0 .3rem">${a.n}. ${esc(a.title)}</h2><p class="small">${esc(a.summary)}</p><div class="chips">${a.tags.map(t => `<span class="chip gray">${esc(t)}</span>`).join("")}</div>
        <div class="btn-row"><a class="btn sm" href="#/lab/${a.id}">${ICON.play} Launch</a><a class="btn ghost sm" href="#/lab/${a.id}/full">Full screen</a><a class="btn ghost sm" href="apps/${a.id}/app.js" data-src="${a.id}" target="_blank" rel="noopener">${ICON.code} Source</a></div></article>`).join("")}</div>
      <div class="note-box" style="margin-top:2rem"><strong>Scope.</strong> These applications are teaching and research-exploration tools. Each one documents its mathematical model, numerical method and limitations. The epidemiology and machine-learning applications use synthetic or illustrative inputs and are not clinical, forecasting or decision-support tools.</div>
      ${stuApps.length ? `<h2 style="margin-top:2.5rem">Student applications</h2><div class="grid c3">${stuApps.map(x => `<article class="card"><h3 style="font-size:1.05rem">${esc(x.title)}</h3><p class="small muted"><a href="#/students/${x.student.id}">${esc(x.student.name)}</a></p>${x.status === "available" ? (x.appId ? `<a class="btn sm" href="#/lab/${x.appId}">Launch</a>` : x.demo ? ext(x.demo, "Launch", "btn sm") : x.source ? ext(x.source, "Source code", "btn ghost sm") : "") : ""}</article>`).join("")}</div>` : ""}
    </div></section>`;
    return { title: "Computational Lab", html, description: "Interactive computational mathematics applications: Mittag-Leffler functions, reaction-diffusion, optimization, fractional models, image restoration, epidemiology, machine learning and rational approximation." };
  });

  /* ======================== GRANTS & FELLOWSHIPS ==================== */
  const ftLabel = { pi: "Principal Investigator", copi: "Co-Principal Investigator", fellowship: "Individual fellowship", mentorship: "Faculty mentorship program funding", institutional: "Institutional / collaborative funding", program: "Program funding" };
  App.route("grants", (rest) => {
    const cats = [["all", "All"], ["funded", "Funded research & mentored programs"], ["fellowship", "Fellowships"], ["institutional", "Internal & start-up grants"], ["leadership", "Leadership & conference funding"], ["travel", "Travel grants"]];
    let tab = rest[0] || "all"; if (!cats.some(c => c[0] === tab)) tab = "all";
    const card = g => `<article class="card reveal"><div class="card-top"><span class="meta">${esc(g.years)}</span>${ftLabel[g.fundingType] ? `<span class="chip ${g.fundingType === "pi" ? "navy" : "gray"}">${esc(ftLabel[g.fundingType])}</span>` : ""}</div>
      <h3 style="font-size:1.08rem;margin:.5rem 0 .3rem">${g.project ? `<a href="#/projects/${g.project}">${esc(g.title)}</a>` : esc(g.title)}</h3>
      <dl class="kv"><dt>Funder</dt><dd>${esc(g.sponsor)}</dd><dt>Role</dt><dd>${esc(g.role)}</dd>${g.status ? `<dt>Status</dt><dd>${esc(g.status)}</dd>` : ""}</dl></article>`;
    const id = "gr";
    const html = App.pageHead("Grants & Fellowships", "Awarded research grants, fellowships, mentored research programs and conference support, with the funder and Prof. Iyiola's role for each.", rest[0] && rest[0] !== "all" ? [["Grants & Fellowships", "#/grants"], [(cats.find(c => c[0] === tab) || [])[1]]] : [["Grants & Fellowships"]], "Research support") + `
    <section class="section tight"><div class="container" data-tabs>
      <div class="note-box"><strong>About this list.</strong> Each grant and fellowship shows its funder and Prof. Iyiola\'s role. Dollar amounts are not listed. Pending and confidential proposals are not listed.</div>
      ${App.tabsHTML(id, cats, tab)}
      ${cats.filter(c => c[0] !== "travel").map(([k]) => App.panel(id, k, tab, `<div class="grid c2">${S.grants.filter(g => k === "all" || g.category === k).map(card).join("")}</div>`)).join("")}
      ${App.panel(id, "travel", tab, `<p class="small muted">Individual conference and workshop travel support.</p><div class="table-wrap"><table><thead><tr><th scope="col">Date</th><th scope="col">Funder</th><th scope="col">Event</th></tr></thead><tbody>${S.travelGrants.map(t => `<tr><td>${esc(t[0])}</td><td>${esc(t[1])}</td><td>${esc(t[2])}</td></tr>`).join("")}</tbody></table></div>`)}
    </div></section>`;
    return { title: "Grants & Fellowships", html, description: "Research grants, fellowships and mentored research programs of Professor Olaniyi S. Iyiola.",
      after: root => { const box = $("[data-tabs]", root); App.tabs(box, k => { const h = "#/grants/" + k; if (location.hash !== h) history.replaceState(null, "", h); $$(".reveal", box).forEach(e => e.classList.add("in")); }); } };
  });

  /* ========================= AWARDS & HONORS ======================== */
  App.route("awards", (rest) => {
    const sub = rest[0] || "";
    const kinds = { all: "All", research: "Research", teaching: "Teaching", mentoring: "Mentoring", service: "Service", international: "International", student: "Graduate & early career" };
    const subs = [["", "Awards & honors"], ["fellowships", "Fellowships"], ["students", "Student awards"]];
    const nav = k => App.subnav("awards", subs, k, "Awards pages");
    const fellows = S.grants.filter(g => g.category === "fellowship");
    const head = (t, lead) => App.pageHead(t, lead, sub ? [["Awards & Honors", "#/awards"], [t]] : [["Awards & Honors"]], "Recognition");
    if (sub === "fellowships") {
      return { title: "Fellowships · Awards", html: head("Fellowships", "Competitive fellowships and selective research programs, as listed in the CV.") + nav("fellowships") + `
      <section class="section tight"><div class="container"><ol class="award-timeline">${fellows.map(g => `<li class="aw-item" data-k="fellowship"><span class="aw-dot" aria-hidden="true"></span><article class="card aw-card"><p class="meta" style="margin:0">${esc(g.years)}</p><h3>${esc(g.sponsor)}</h3><p class="small muted" style="margin:0">Funder</p><p class="small" style="margin:.2rem 0 0"><em>${esc(g.title)}</em>${g.role ? ` · ${esc(g.role)}` : ""}</p></article></li>`).join("")}</ol>
      <div class="btn-row"><a class="btn ghost sm" href="#/grants">All grants &amp; funded programs ${ICON.arrow}</a></div></div></section>`, description: "Fellowships of Professor Olaniyi S. Iyiola." };
    }
    if (sub === "students") {
      const L = S.studentAwards.slice();
      return { title: "Student awards · Awards", html: head("Student awards", `${L.length} awards received by students mentored in the ${esc(P.groupName)}.`) + nav("students") + `
      <section class="section tight"><div class="container"><ol class="award-timeline">${L.map(a => `<li class="aw-item"><span class="aw-dot" aria-hidden="true"></span><article class="card aw-card${a.image ? " has-img" : ""}">${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.imageAlt || a.title)}" loading="lazy">` : ""}<div><p class="meta" style="margin:0">${esc(a.date)}</p><h3>${esc(a.title)}</h3><p class="small" style="margin:.2rem 0 .4rem">${esc(a.event)}</p>${App.studentChip(a.student)}</div></article></li>`).join("")}</ol>
      <div class="btn-row"><a class="btn ghost sm" href="#/students/success">Student Success Wall ${ICON.arrow}</a></div></div></section>`, description: "Awards received by students of the Iyiola Research Group." };
    }
    if (sub) return App.routes.notfound();
    const A = S.awards.slice().sort((a, b) => b.year - a.year);
    const feat = A.filter(a => a.featured && !/Top 2%/.test(a.title)).slice(0, 4);
    const years = [...new Set(A.map(a => a.year))];
    const counts = { total: A.length, fellow: fellows.length, stu: S.studentAwards.length };
    const card = a => `<article class="card aw-card${a.image ? " has-img" : ""}">${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.imageAlt || a.title)}" loading="lazy">` : ""}<div><p class="meta" style="margin:0">${esc(a.date)} · <span class="aw-kind">${esc(kinds[a.kind] || "")}</span></p><h3>${esc(a.title)}</h3><p class="small" style="margin:.15rem 0 .3rem"><strong>${esc(a.org)}</strong></p>${a.note ? `<p class="small muted" style="margin:0">${esc(a.note)}</p>` : ""}${a.gallery ? App.galleryHTML(a.gallery, "aw-" + a.year + "-" + a.title.replace(/\W+/g, "").slice(0, 12)) : ""}</div></article>`;
    const html = head("Awards &amp; Honors", "Recognition for research, teaching, mentoring and service, as listed in the CV.") + nav("") + `
    <section class="section tight"><div class="container">
      ${S.top2 ? `<section class="top2-hero" aria-label="${esc(S.top2.title)}"><span class="top2-badge lg" aria-hidden="true">Top<br>2%</span><div><p class="eyebrow" style="margin:0">Global recognition</p><h2 style="margin:.15rem 0 .3rem">${esc(S.top2.title)}</h2><p style="margin:0">${esc(S.top2.org)}. ${esc(S.top2.note)}</p><div class="top2-years">${S.top2.years.map(y => `<span>${y}</span>`).join("")}</div></div></section>` : ""}
      <div class="metrics aw-metrics"><div class="metric"><div class="v">${counts.total}</div><div class="l">Awards &amp; honors</div></div><div class="metric"><div class="v">${counts.fellow}</div><div class="l"><a href="#/awards/fellowships">Fellowships</a></div></div><div class="metric"><div class="v">${counts.stu}</div><div class="l"><a href="#/awards/students">Student awards</a></div></div></div>
      <h2 class="conf-h">Highlights</h2>
      <div class="grid c2 aw-feat">${feat.map(a => `<article class="card aw-feature"><span class="trophy" aria-hidden="true">★</span><div><p class="meta" style="margin:0">${esc(a.date)}</p><h3>${esc(a.title)}</h3><p class="small" style="margin:.15rem 0 0">${esc(a.org)}</p></div></article>`).join("")}</div>
      <h2 class="conf-h">Timeline</h2>
      <div class="region-chips" role="group" aria-label="Filter awards by category">${Object.keys(kinds).filter(k => k === "all" || A.some(a => a.kind === k)).map(k => `<button type="button" data-k="${k}" aria-pressed="${k === "all"}">${kinds[k]}</button>`).join("")}</div>
      <ol class="award-timeline" id="awards">${years.map(y => `<li class="aw-year" data-year><span class="aw-y">${y}</span><ol class="clean">${A.filter(a => a.year === y).map(a => `<li class="aw-item" data-k="${a.kind}"><span class="aw-dot" aria-hidden="true"></span>${card(a)}</li>`).join("")}</ol></li>`).join("")}</ol>
      <p class="small muted" style="margin-top:1.5rem">Photos of award ceremonies can be added to any award (see README: “Add an award photo”).</p>
    </div></section>`;
    return { title: "Awards & Honors", html, description: "Awards, honors and fellowships of Professor Olaniyi S. Iyiola, Morgan State University.",
      after: root => $$(".region-chips button", root).forEach(b => b.addEventListener("click", () => { $$(".region-chips button", root).forEach(x => x.setAttribute("aria-pressed", x === b)); const k = b.dataset.k; $$("#awards .aw-item", root).forEach(c => { c.hidden = k !== "all" && c.dataset.k !== k; }); $$("#awards .aw-year", root).forEach(y => { y.hidden = !$$(".aw-item", y).some(c => !c.hidden); }); })) };
  });

  /* ============================ NEWS ================================ */
  App.route("news", (rest) => {
    const up = S.news.filter(App.isUpcoming).sort((a, b) => App.parseDate(a.date) - App.parseDate(b.date));
    const past = S.news.filter(n => !App.isUpcoming(n)).sort((a, b) => App.parseDate(b.date) - App.parseDate(a.date) || String(b.date).length - String(a.date).length);
    const types = [...new Set(S.news.map(n => n.type))];
    const item = n => `<article class="news-item" data-type="${n.type}"><div class="d">${esc(App.fmtDate(n.date))}</div><div><span class="chip gray">${esc(S.newsTypes[n.type] || n.type)}</span><h3>${n.link ? (n.link[0] === "#" ? `<a href="${n.link}">${esc(n.title)}</a>` : ext(n.link, esc(n.title))) : esc(n.title)}</h3><p class="small" style="margin:0">${esc(n.text)}</p>${n.abstract ? `<details class="small" style="margin-top:.4rem"><summary>Abstract</summary><p style="margin:.4rem 0 0">${esc(n.abstract)}</p></details>` : ""}${n.image ? (n.imageFull ? `<a href="${esc(n.imageFull)}" target="_blank" rel="noopener" aria-label="Open full-size image (new tab)"><img class="news-img" src="${esc(n.image)}" alt="${esc(n.imageAlt || n.title)}" loading="lazy"></a>` : `<img class="news-img" src="${esc(n.image)}" alt="${esc(n.imageAlt || n.title)}" loading="lazy">`) : ""}${(n.students || []).length ? `<div class="chips" style="margin-top:.4rem">${n.students.map(App.studentChip).join("")}</div>` : ""}${n.gallerySet && (S.photoSets || {})[n.gallerySet] ? App.galleryHTML(S.photoSets[n.gallerySet], "nw-" + n.gallerySet) : ""}${n.slides ? `<a class="btn ghost sm" href="${esc(n.slides)}">Slides</a>` : ""}</div></article>`;
    const years = [...new Set(past.map(n => App.parseDate(n.date).getFullYear()))];
    const id = "nw"; let tab = rest[0] === "past" ? "past" : (rest[0] === "upcoming" || up.length ? "upcoming" : "past");
    const html = App.pageHead("Talks & News", "Invited talks, conferences, awards, publications and student achievements. Upcoming items move to the past list automatically once their date has passed.", [["Talks & News"]], "News") + `
    <section class="section tight"><div class="container" data-tabs>
      <div class="filters" style="grid-template-columns:minmax(200px,320px)"><div><label for="n-type">Type</label><select id="n-type"><option value="">All types</option>${types.map(t => `<option value="${t}">${esc(S.newsTypes[t] || t)}</option>`).join("")}</select></div></div>
      ${App.tabsHTML(id, [["upcoming", `Upcoming (${up.length})`], ["past", `Past (${past.length})`]], tab)}
      ${App.panel(id, "upcoming", tab, up.length ? up.map(item).join("") : `<p class="status-box">No upcoming events are listed.</p>`)}
      ${App.panel(id, "past", tab, years.map(y => `<div data-year><h2 class="year-h">${y}</h2>${past.filter(n => App.parseDate(n.date).getFullYear() === y).map(item).join("")}</div>`).join(""))}
    </div></section>`;
    return { title: "Talks & News", html, description: "Talks, conferences, awards and news from Professor Olaniyi S. Iyiola and the Iyiola Research Group.",
      after: root => { const box = $("[data-tabs]", root); App.tabs(box, k => { const h = "#/news/" + k; if (location.hash !== h) history.replaceState(null, "", h); });
        $("#n-type", root).addEventListener("change", e => { const t = e.target.value; $$(".news-item", root).forEach(n => n.hidden = t && n.dataset.type !== t); $$("[data-year]", root).forEach(y => y.hidden = !$$(".news-item", y).some(n => !n.hidden)); }); } };
  });

  /* ========================== OPPORTUNITIES ========================= */
  App.route("opportunities", () => {
    const siam = byId(S.projects, "siam-simons-2027");
    const html = App.pageHead("Join My Research Group", `Opportunities to do research with the ${esc(P.groupName)} and the ${esc(P.labName)}.`, [["Students", "#/students"], ["Join the group"]], "Opportunities") + `
    <section class="section"><div class="container two-col">
      <div>
        <p class="lead">I welcome inquiries from motivated students and researchers who want to work on rigorous, computation-driven mathematics: numerical analysis of nonlocal and fractional evolution equations, nonlinear optimization and operator splitting, and scientific machine learning and inverse problems.</p>
        <h2 style="font-size:1.4rem">Who can get involved</h2>
        <div class="grid c2">
          <article class="card"><h3 style="font-size:1.05rem">Prospective Ph.D. students</h3><p class="small">Doctoral study is through Morgan State University's ${ext("https://grad.morgan.edu/program/industrial-and-computational-mathematics", "Ph.D. program in Industrial and Computational Mathematics")}. Admission and funding decisions are made through the university's graduate admissions process.</p></article>
          <article class="card"><h3 style="font-size:1.05rem">Master's students</h3><p class="small">Students in Morgan State's ${ext("https://www.morgan.edu/grad-mathematics", "graduate mathematics programs")} may pursue thesis or project research in computational mathematics.</p></article>
          <article class="card"><h3 style="font-size:1.05rem">Undergraduate researchers</h3><p class="small">Morgan State undergraduates interested in research projects, and students applying to summer programs such as those listed under ${`<a href="#/students/programs">summer research programs</a>`}.</p></article>
          <article class="card"><h3 style="font-size:1.05rem">Visiting scholars and collaborators</h3><p class="small">Researchers interested in joint work on algorithms, analysis or applications are welcome to get in touch.</p></article>
        </div>
        <h2 style="font-size:1.4rem;margin-top:2rem">SIAM-Simons Undergraduate Summer Research Program 2027</h2>
        <p>From ${esc(siam.dates)} I will mentor the Morgan State University site of the SIAM-Simons Undergraduate Summer Research Program, on the project “${esc(siam.title)}”. Applications are handled entirely by SIAM. ${esc(siam.applicationNote || "")}</p>
        <div class="btn-row">${ext(siam.applyUrl, ICON.ext + " SIAM-Simons program and application", "btn accent")}<a class="btn ghost" href="#/projects/siam-simons-2027">Project details</a></div>
        <h2 style="font-size:1.4rem;margin-top:2rem">How to inquire</h2>
        <ol class="ticks"><li>Explore the <a href="#/research">research directions</a>, recent <a href="#/publications">publications</a> and the <a href="#/lab">computational lab</a>.</li><li>Email me with a short note on your background, the direction that interests you and why, and your CV.</li><li>Please do not send transcripts, recommendation letters or other confidential documents by email unless I ask for them.</li></ol>
        <div class="btn-row"><a class="btn" href="${mailto("Prospective research student inquiry")}">${ICON.mail} Email a research inquiry</a><a class="btn ghost" href="${mailto("Research collaboration inquiry")}">Propose a collaboration</a></div>
        <p class="small muted" style="margin-top:1.5rem">This page does not advertise specific funded positions or guarantee admission, funding or placement. Availability depends on university processes and funding at the time of inquiry.</p>
      </div>
      <aside class="card sticky-side"><h3>What students gain</h3><ul class="ticks small"><li>Training in proofs, algorithm design and reproducible computation</li><li>Opportunities to coauthor papers and present at national meetings</li><li>Mentoring on scholarly communication and research integrity</li><li>Experience building interactive computational tools</li></ul>
        <p class="small">Students in the group have presented at NAM MATHFest, CAARMS, the ICM 2026 Satellite Conference and Morgan's Spring into Research Week. See the <a href="#/students/success">Student Success Wall</a>.</p>
        <h3 style="margin-top:1rem">Useful links</h3><ul class="clean small"><li>${ext("https://grad.morgan.edu/program/industrial-and-computational-mathematics", "Ph.D. in Industrial & Computational Mathematics")}</li><li>${ext("https://morgan.edu/mathematics", "Department of Mathematics, Morgan State")}</li></ul></aside>
    </div></section>`;
    return { title: "Join My Research Group", html, description: "Research opportunities in the Iyiola Research Group: doctoral, master's and undergraduate research in computational mathematics at Morgan State University." };
  });

  /* =============================== CV =============================== */
  App.route("cv", () => {
    const html = App.pageHead("Curriculum Vitae", "My curriculum vitae, December 2026.", [["CV"]], "Curriculum vitae") + `
    <section class="section tight"><div class="container two-col">
      <div>
        <div class="btn-row"><a class="btn" href="assets/documents/public-cv.pdf" download>${ICON.download} Download CV (PDF, 28 pages)</a><a class="btn ghost" href="assets/documents/public-cv.pdf" target="_blank" rel="noopener">View in browser</a></div>
        <p class="small muted">This is my full CV. Home contact details and pending proposals are omitted from the public copy. Professional contact: <a href="mailto:${esc(P.contact.email)}">${esc(P.contact.email)}</a>.</p>
        <h2 style="font-size:1.35rem;margin-top:1.5rem">Academic appointments</h2>
        <ol class="timeline">${S.timeline.map(t => `<li class="${t.major ? "major" : ""}"><div class="when">${esc(t.years)}</div><div class="what">${esc(t.role)}</div><div class="where">${esc(t.org)} · ${esc(t.place)}</div></li>`).join("")}</ol>
        <h2 style="font-size:1.35rem;margin-top:1.5rem">Education</h2>
        <ul class="ticks">${S.education.map(e => `<li><strong>${esc(e.degree)}</strong>, ${esc(e.school)} (${e.year})</li>`).join("")}</ul>
      </div>
      <aside class="card sticky-side"><h3>Summary</h3><dl class="kv">
        <dt>Position</dt><dd>${esc(P.title)}, ${esc(P.university)}</dd>
        <dt>Publications</dt><dd><a href="#/publications">${S.publications.filter(p => p.type === "Journal article").length} refereed articles</a>, ${S.books.length} books</dd>
        <dt>Students</dt><dd><a href="#/students">${visibleStudents().filter(s => s.group.startsWith("phd")).length} doctoral, ${visibleStudents().filter(s => s.group === "masters").length} master's, ${visibleStudents().filter(s => s.group === "undergrad").length} undergraduate</a></dd>
        <dt>Funding</dt><dd><a href="#/grants">${S.grants.length} awarded grants, fellowships and programs</a></dd>
        <dt>Awards</dt><dd><a href="#/awards">${S.awards.length} awards and honors</a></dd>
        <dt>Editorial</dt><dd>${S.editorial.length} editorial appointments</dd>
        <dt>Citations</dt><dd>${esc(P.metrics.items[1].value)} (snapshot, ${esc(P.metrics.asOf)})</dd></dl></aside>
    </div></section>`;
    return { title: "Curriculum Vitae", html, description: "Public curriculum vitae of Professor Olaniyi Samuel Iyiola." };
  });

  /* ============================= CONTACT ============================ */
  App.route("contact", () => {
    const C = P.contact;
    const html = App.pageHead("Contact", "For research collaboration, student inquiries, speaking invitations and media requests.", [["Contact"]], "Get in touch") + `
    <section class="section tight"><div class="container">
      <div class="contact-grid">
        <article class="card"><h2 style="font-size:1.1rem">${ICON.mail} Email</h2><p><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></p><a class="btn sm" href="mailto:${esc(C.email)}">Send an email</a></article>
        <article class="card"><h2 style="font-size:1.1rem">${ICON.pin} Office</h2><p class="small">${esc(C.office)}<br>${C.address.map(esc).join("<br>")}</p></article>
        <article class="card"><h2 style="font-size:1.1rem">${ICON.phone} Office phone</h2><p><a href="tel:+1${C.phone.replace(/\D/g, "")}">${esc(C.phone)}</a></p></article>
      </div>
      <h2 style="font-size:1.3rem;margin-top:2rem">Write about</h2>
      <div class="btn-row"><a class="btn" href="${mailto("Research collaboration")}">Research collaboration</a><a class="btn ghost" href="${mailto("Prospective research student inquiry")}">Prospective student</a><a class="btn ghost" href="${mailto("Speaking invitation")}">Speaking invitation</a><a class="btn ghost" href="${mailto("Media inquiry")}">Media inquiry</a></div>
      <p class="small muted">These buttons open your email program. This site has no contact form and stores no messages.</p>
      <h2 style="font-size:1.3rem;margin-top:2rem">Profiles</h2>
      <div class="profile-links">${App.profileLinks()}</div>
    </div></section>`;
    return { title: "Contact", html, description: "Contact Professor Olaniyi S. Iyiola, Department of Mathematics, Morgan State University." };
  });

  /* ============================ CONFERENCES ========================= */
  function confBuild(c) {
    const stu = visibleStudents(), m = c.match || {};
    const sname = id => (byId(S.students, id) || {}).name || "";
    // presentations from student profiles, merged when co-authors list the same poster
    const pres = [];
    if (m.pres) stu.forEach(s => (s.presentations || []).forEach(p => {
      if (!m.pres.test(p.event)) return;
      const key = p.title.toLowerCase().replace(/\s*\(with[^)]*\)\s*$/, "").trim();
      const co = /co-author/i.test(p.event);
      let x = pres.find(q => q.key === key);
      if (!x) { x = { key, title: p.title.replace(/\s*\(with[^)]*\)\s*$/, ""), with: (p.title.match(/\(with ([^)]*)\)\s*$/) || [])[1] || "", presenters: [], coauthors: [], detail: "", image: "", date: p.date }; pres.push(x); }
      (co ? x.coauthors : x.presenters).push(s.id);
      const d = p.event.split(/\.\s+/).slice(1).join(". ");
      if (!co || !x.detail) x.detail = d;
      if (p.abstract && !x.abstract) x.abstract = p.abstract;
      if (!co || !x.image) x.image = p.image || x.image;
    }));
    (c.talks || []).forEach(t => pres.unshift({ title: t.title, presenters: t.who, coauthors: [], detail: t.detail, topics: t.topics, mine: true }));
    pres.forEach(p => { if (!p.topics) p.topics = [...new Set(S.confTopicRules.filter(r => r[0].test(p.title + " " + p.detail)).map(r => r[1]))]; });
    // photos
    const photos = [], seen = new Set(), owners = new Set();
    if (m.photo) stu.forEach(s => (s.gallery || []).forEach(g => {
      if (!m.photo.test((window.__IMGPATH && window.__IMGPATH[g.src]) || g.src) || (m.caption && !m.caption.test(g.caption))) return;
      owners.add(s.id); if (seen.has(g.src)) return; seen.add(g.src); photos.push(g);
    }));
    ((S.photoSets || {})[c.photoSet] || []).forEach(g => { if (!seen.has(g.src)) { seen.add(g.src); photos.push(g); } });
    photos.sort((a, b) => (b.highlight ? 1 : 0) - (a.highlight ? 1 : 0));
    const awards = m.award ? S.studentAwards.filter(a => m.award.test(a.event + " " + a.date)) : [];
    const att = new Set([...pres.flatMap(p => p.presenters), ...owners, ...awards.map(a => a.student), ...(c.students || [])]);
    att.delete("iyiola");
    const attendees = stu.filter(s => att.has(s.id));
    const coOnly = [...new Set(pres.flatMap(p => p.coauthors))].filter(id => !att.has(id));
    const topics = [...new Set(pres.flatMap(p => p.topics))];
    return Object.assign({}, c, { pres, photos, awards, attendees, coOnly, topics, year: c.date.slice(0, 4), sname });
  }
  const confAll = () => S.conferences.map(confBuild).sort((a, b) => b.date.localeCompare(a.date));
  const confSubs = L => [["", "All conferences"]].concat([...new Set(L.map(c => c.year))].map(y => [y, y])).concat([["keynotes", "Keynotes & invited talks"], ["talks", "All talks (CV)"]]);
  const confHead = (title, lead, crumbs) => App.pageHead(title, lead, crumbs, "Conferences & presentations");
  const topicChip = k => S.topicLabels[k] ? `<a class="chip gray" href="#/publications?topic=${k}">${esc(S.topicLabels[k])}</a>` : "";
  const who = id => id === "iyiola" ? `<span class="chip navy">O.S. Iyiola</span>` : App.studentChip(id);
  function confCard(c) {
    const cover = c.photos[0];
    const bits = [c.pres.length ? `${c.pres.length} ${c.pres.length === 1 ? "presentation" : "presentations"}` : "", c.attendees.length ? `${c.attendees.length} ${c.attendees.length === 1 ? "student" : "students"}` : "", c.photos.length ? `${c.photos.length} photos` : "", c.awards.length ? `${c.awards.length} ${c.awards.length === 1 ? "award" : "awards"}` : ""].filter(Boolean);
    return `<article class="card link-card conf-card reveal">${cover ? `<div class="conf-cover"><img src="${esc(cover.thumb || cover.src)}" alt="${esc(cover.alt || cover.caption)}" loading="lazy"></div>` : `<div class="conf-cover conf-cover-empty" aria-hidden="true"><span>${esc(c.short)}</span></div>`}
      <div class="conf-body"><p class="meta" style="margin:0">${esc(c.when)} · ${esc(c.kind)}</p>
      <h3><a class="stretch" href="#/conferences/${c.id}">${esc(c.name)}</a></h3>
      <p class="small muted" style="margin:.1rem 0 .4rem">${esc(c.where)}</p>
      ${bits.length ? `<p class="small" style="margin:0 0 .4rem"><strong>${bits.join(" · ")}</strong></p>` : ""}
      ${c.attendees.length ? `<div class="tile-faces">${c.attendees.slice(0, 7).map(s => App.avatar(s)).join("")}</div>` : ""}</div></article>`;
  }
  function confKeynotesPage(L) {
    const fmt = d => { const [y, mo, da] = d.split("-"); return mo ? new Date(+y, +mo - 1, +(da || 1)).toLocaleString("en-US", da ? { month: "short", day: "numeric", year: "numeric" } : { month: "short", year: "numeric" }) : y; };
    const K = S.news.filter(n => n.type === "keynote").sort((a, b) => b.date.localeCompare(a.date));
    const I = S.news.filter(n => n.type === "invited").sort((a, b) => b.date.localeCompare(a.date));
    const row = n => `<article class="news-item"><div class="d">${esc(fmt(n.date))}</div><div>${n.date > new Date().toISOString().slice(0, 10) ? `<span class="chip">Upcoming</span> ` : ""}<h3>${n.link && n.link[0] === "#" ? `<a href="${n.link}">${esc(n.title)}</a>` : esc(n.title)}</h3><p class="small" style="margin:0">${esc(n.text)}</p>${n.abstract ? `<details class="small" style="margin-top:.4rem"><summary>Abstract</summary><p style="margin:.4rem 0 0">${esc(n.abstract)}</p></details>` : ""}${n.image ? (n.imageFull ? `<a href="${esc(n.imageFull)}" target="_blank" rel="noopener" aria-label="Open full-size image (new tab)"><img class="news-img" src="${esc(n.image)}" alt="${esc(n.imageAlt || n.title)}" loading="lazy"></a>` : `<img class="news-img" src="${esc(n.image)}" alt="${esc(n.imageAlt || n.title)}" loading="lazy">`) : ""}${n.gallerySet && (S.photoSets || {})[n.gallerySet] ? App.galleryHTML(S.photoSets[n.gallerySet], "kn-" + n.gallerySet) : ""}</div></article>`;
    return { title: "Keynotes & invited talks · Conferences", html: confHead("Keynotes &amp; invited talks", "Keynote presentations and invited talks, colloquia and panels by Prof. Iyiola, newest first.", [["Conferences", "#/conferences"], ["Keynotes & invited talks"]]) + App.subnav("conferences", confSubs(L), "keynotes", "Conference pages") + `
      <section class="section tight"><div class="container">
        <h2 class="conf-h">Keynote presentations (${K.length})</h2>${K.map(row).join("") || `<p class="status-box">No keynote presentations are listed yet.</p>`}
        <h2 class="conf-h" style="margin-top:2.5rem">Invited talks, colloquia and panels (${I.length})</h2>${I.map(row).join("")}
        <div class="btn-row"><a class="btn ghost sm" href="#/conferences/talks">All talks (CV) ${ICON.arrow}</a></div></div></section>`, description: "Keynote presentations and invited talks of Professor Olaniyi S. Iyiola." };
  }
  function confTalksPage(L) {
    const T = S.news.filter(n => /^(keynote|talk|invited|workshop|conference|organizer)$/.test(n.type)).sort((a, b) => b.date.localeCompare(a.date));
    const fmt = d => { const [y, mo] = d.split("-"); return mo ? new Date(+y, +mo - 1, 1).toLocaleString("en-US", { month: "short" }) + " " + y : y; };
    return { title: "All talks · Conferences", html: confHead("Talks, conferences and workshops", "Prof. Iyiola's presentations and conference participation as listed in the CV, newest first. Conferences with research group photos and student presentations have their own pages.", [["Conferences", "#/conferences"], ["All talks"]]) + App.subnav("conferences", confSubs(L), "talks", "Conference pages") + `
      <section class="section tight"><div class="container"><div class="table-wrap"><table><thead><tr><th scope="col">Date</th><th scope="col">Type</th><th scope="col">Talk or event</th></tr></thead><tbody>${T.map(n => `<tr><td style="white-space:nowrap">${esc(fmt(n.date))}</td><td>${esc(S.newsTypes[n.type] || n.type)}</td><td><strong>${esc(n.title)}</strong><br><span class="small muted">${esc(n.text)}</span></td></tr>`).join("")}</tbody></table></div>
      <div class="btn-row"><a class="btn ghost sm" href="#/cv">Full list in the CV ${ICON.arrow}</a></div></div></section>`, description: "Talks, conferences and workshops of Professor Olaniyi S. Iyiola." };
  }
  App.route("conferences", (rest) => {
    const L = confAll(), sub = rest[0] || "";
    if (sub === "talks") return confTalksPage(L);
    if (sub === "keynotes") return confKeynotesPage(L);
    const c = L.find(x => x.id === sub);
    if (c) {
      const i = L.indexOf(c), prev = L[i + 1], next = L[i - 1];
      App.galleries["conf-" + c.id] = c.photos;
      const presHTML = c.pres.map(p => `<article class="card conf-pres">${p.image ? (k => k >= 0 ? `<button type="button" class="conf-pres-img gal-btn" data-i="${k}" aria-label="Enlarge photo: ${esc(p.title)}"><img src="${esc(p.image)}" alt="" loading="lazy"></button>` : `<span class="conf-pres-img"><img src="${esc(p.image)}" alt="" loading="lazy"></span>`)(c.photos.findIndex(g => (g.thumb || g.src) === p.image)) : ""}<div>
        <p class="meta" style="margin:0">${esc((p.detail || "").split(/[.:;]/)[0] || "Presentation")}</p>
        <h3 style="font-size:1.05rem;margin:.2rem 0 .4rem">${esc(p.title)}</h3>
        ${p.detail && p.detail.split(/[.:;]/).slice(1).join("").trim() ? `<p class="small" style="margin:0 0 .4rem">${esc((t => t.charAt(0).toUpperCase() + t.slice(1))(p.detail.replace(/^[^.:;]*[.:;]\s*/, "")))}</p>` : ""}
        <p class="small" style="margin:0 0 .3rem"><span class="muted">${p.mine ? "Speaker" : "Presented by"}:</span> ${p.presenters.map(who).join(" ")}${p.coauthors.length ? ` <span class="muted">· Co-authors:</span> ${p.coauthors.map(who).join(" ")}` : ""}${(w => w.length ? ` <span class="muted">· With ${esc(w.join(", "))}</span>` : "")(p.mine ? [] : (p.with || "").split(/,\s*|\s+and\s+/).filter(n => n && ![...p.presenters, ...p.coauthors].some(id => c.sname(id) === n || (byId(S.students, id) || {}).name === n.replace("Chidera P.", "Chidera"))))}</p>
        ${p.topics.length ? `<div class="chips">${p.topics.map(topicChip).join("")}</div>` : ""}${p.abstract ? `<details class="small" style="margin-top:.4rem"><summary>Abstract</summary><p style="margin:.4rem 0 0">${esc(p.abstract)}</p></details>` : ""}</div></article>`).join("");
      const html = confHead(esc(c.name), `${esc(c.when)} · ${esc(c.where)}`, [["Conferences", "#/conferences"], [c.short]]) + App.subnav("conferences", confSubs(L), c.year, "Conference pages") + `
      <section class="section tight"><div class="container">
        <div class="note-box conf-facts"><p style="margin:0"><strong>${esc(c.kind)}.</strong> ${esc(c.role)}</p>${c.funding ? `<p class="small muted" style="margin:.4rem 0 0">Support: ${esc(c.funding)}</p>` : ""}${c.project ? `<p style="margin:.5rem 0 0"><a class="btn ghost sm" href="#/projects/${c.project}">Conference project page ${ICON.arrow}</a></p>` : ""}</div>
        ${c.pres.length ? `<h2 class="conf-h">Presentations and topics</h2><div class="conf-pres-list" data-gallery="conf-${c.id}">${presHTML}</div>` : ""}
        ${c.awards.length ? `<h2 class="conf-h">Awards</h2><ul class="clean award-list">${c.awards.map(a => `<li>${App.studentChip(a.student)} <strong>${esc(a.title)}</strong> <span class="small muted">· ${esc(a.date)}</span></li>`).join("")}</ul>` : ""}
        ${c.attendees.length ? `<h2 class="conf-h">Students who attended with Prof. Iyiola</h2><div class="conf-people">${c.attendees.map(s => `<a class="conf-person" href="#/students/${s.id}">${App.avatar(s)}<span>${esc(s.name)}<br><span class="small muted">${esc(s.level)}</span></span></a>`).join("")}</div>${c.coOnly.length ? `<p class="small muted">Co-author${c.coOnly.length > 1 ? "s" : ""} not pictured: ${c.coOnly.map(c2 => esc(c.sname(c2))).join(", ")}.</p>` : ""}` : ""}
        ${c.topics.length ? `<h2 class="conf-h">Research topics presented</h2><div class="chips">${c.topics.map(topicChip).join("")}</div>` : ""}
        ${c.photos.length ? `<h2 class="conf-h">Photos (${c.photos.length})</h2>${App.galleryHTML(c.photos, "conf-" + c.id)}` : ""}
        <nav class="conf-pn" aria-label="Other conferences">${prev ? `<a class="btn ghost sm" href="#/conferences/${prev.id}">‹ Earlier: ${esc(prev.short)}</a>` : "<span></span>"}${next ? `<a class="btn ghost sm" href="#/conferences/${next.id}">Later: ${esc(next.short)} ›</a>` : ""}</nav>
      </div></section>`;
      return { title: c.short + " · Conferences", html, description: `${c.name}, ${c.when}: presentations, students and photos from the Iyiola Research Group.` };
    }
    const yr = /^\d{4}$/.test(sub) ? sub : "";
    if (sub && !yr) return App.routes.notfound();
    const V = yr ? L.filter(c => c.year === yr) : L;
    const nP = V.reduce((n, c) => n + c.pres.length, 0), nPh = V.reduce((n, c) => n + c.photos.length, 0), nS = new Set(V.flatMap(c => c.attendees.map(s => s.id))).size;
    const html = confHead(yr ? `Conferences in ${yr}` : "Conferences &amp; Presentations", `Conferences and workshops where Prof. Iyiola and the ${esc(P.groupName)} presented research, newest first: ${V.length} events, ${nP} presentations, ${nS} students and ${nPh} photos. Select a conference for its talks, posters, topics and photos.`, yr ? [["Conferences", "#/conferences"], [yr]] : [["Conferences"]]) + App.subnav("conferences", confSubs(L), yr, "Conference pages") + `
      <section class="section tight"><div class="container"><div class="grid c3 conf-grid">${V.map(confCard).join("")}</div>
      <div class="btn-row"><a class="btn ghost sm" href="#/conferences/talks">All of Prof. Iyiola's talks ${ICON.arrow}</a><a class="btn ghost sm" href="#/students/moments">Research group photo gallery ${ICON.arrow}</a></div></div></section>`;
    return { title: yr ? `Conferences ${yr}` : "Conferences", html, description: "Conferences, talks and posters by Professor Olaniyi S. Iyiola and his students, with photos and research topics." };
  });

  App.boot();
})();
