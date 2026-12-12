/* =====================================================================
   main.js: core utilities, navigation, router, and the Home, About,
   Research and Projects pages. Other pages are in js/pages.js.
   All content comes from the data files in js/ (profile, publications,
   students, research, news, applications).
   ===================================================================== */
(function () {
  "use strict";
  const S = window.SITE;
  const App = window.OSIApp = {};

  /* ------------------------------ helpers ---------------------------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const byId = (arr, id) => (arr || []).find(x => x.id === id);
  const initials = name => name.split(/\s+/).filter(w => /^[A-Z]/.test(w)).map(w => w[0]).slice(0, 2).join("");
  const ext = (href, label, cls) => `<a href="${esc(href)}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ""}>${label}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
  App.esc = esc; App.$ = $; App.$$ = $$; App.byId = byId; App.initials = initials; App.ext = ext;

  const ICON = {
    scholar: '<svg viewBox="0 0 24 24"><path d="M12 3 1 9l11 6 9-4.9V17h2V9z"/><path d="M5 13v4c2 2 4.5 3 7 3s5-1 7-3v-4"/></svg>',
    orcid: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8 8v8M8 6v.01M11 8h2.5a4 4 0 0 1 0 8H11z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7"/></svg>',
    researchgate: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 17V7h3a2.5 2.5 0 0 1 0 5H8m3 0 3 5M16 9.5h2.5V12a2 2 0 0 1-3.5 1.3"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"/></svg>',
    morgan: '<svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V10M19 21V10M9 21v-6h6v6M2 10l10-6 10 6"/></svg>',
    yale: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    download: '<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/></svg>'
  };
  App.ICON = ICON;

  App.profileLinks = function (cls) {
    const L = S.profile.links;
    const items = [["scholar", "Google Scholar", L.scholar], ["orcid", "ORCID", L.orcid], ["researchgate", "ResearchGate", L.researchgate], ["linkedin", "LinkedIn", L.linkedin], ["github", "GitHub", L.github], ["morgan", "Morgan State profile", L.morgan], ["yale", "Yale SUMRY 2027", L.sumry]];
    return items.filter(i => i[2]).map(i => `<a class="plink ${cls || ""}" href="${esc(i[2])}" target="_blank" rel="noopener">${ICON[i[0]]}<span>${i[1]}</span><span class="visually-hidden"> (opens in a new tab)</span></a>`).join("");
  };

  App.toast = function (msg) { const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); };
  App.copy = function (text, msg) {
    const done = () => App.toast(msg || "Copied to clipboard");
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, () => fallback());
    else fallback();
    function fallback() { const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) { App.toast("Copy failed: please select and copy manually"); } ta.remove(); }
  };
  App.download = function (name, text, type) { const b = new Blob([text], { type: type || "text/plain;charset=utf-8" }); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400); };

  App.typeset = function (root) {
    const run = () => { if (window.renderMathInElement) { try { window.renderMathInElement(root || document.getElementById("app"), { delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }], throwOnError: false }); } catch (e) { /* keep raw TeX */ } } };
    if (window.renderMathInElement) run(); else window.addEventListener("load", run, { once: true });
  };

  /* Accessible tabs. container has [role=tablist] with buttons data-tab, panels [data-panel]. onSelect(key) */
  App.tabs = function (container, onSelect) {
    const list = $("[role=tablist]", container); if (!list) return;
    const btns = $$("[role=tab]", list);
    const select = (key, focus) => {
      btns.forEach(b => { const on = b.dataset.tab === key; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
      $$("[role=tabpanel]", container).forEach(p => { if (p.closest("[data-tabs]") === container) p.hidden = p.dataset.panel !== key; });
      if (onSelect) onSelect(key);
    };
    btns.forEach(b => b.addEventListener("click", () => select(b.dataset.tab)));
    list.addEventListener("keydown", e => {
      const i = btns.indexOf(document.activeElement); if (i < 0) return; let j = null;
      if (e.key === "ArrowRight") j = (i + 1) % btns.length; else if (e.key === "ArrowLeft") j = (i - 1 + btns.length) % btns.length; else if (e.key === "Home") j = 0; else if (e.key === "End") j = btns.length - 1;
      if (j != null) { e.preventDefault(); select(btns[j].dataset.tab, true); }
    });
    return select;
  };
  App.tabsHTML = function (id, tabs, active) {
    return `<div class="tabs" role="tablist" aria-label="${esc(id)} sections">` + tabs.map(([k, label]) => `<button type="button" role="tab" id="t-${id}-${k}" aria-controls="p-${id}-${k}" data-tab="${k}" aria-selected="${k === active}" tabindex="${k === active ? 0 : -1}">${label}</button>`).join("") + `</div>`;
  };
  App.panel = (id, k, active, html) => `<div role="tabpanel" id="p-${id}-${k}" aria-labelledby="t-${id}-${k}" data-panel="${k}" tabindex="0" class="tab-panel"${k === active ? "" : " hidden"}>${html}</div>`;

  /* sub-page navigation: a row of links shown under the page header; each link is its own short page */
  App.subnav = function (base, items, active, label) {
    return `<nav class="subnav" aria-label="${esc(label || "Section pages")}"><div class="container"><ul>` + items.map(([k, t]) => `<li><a href="#/${base}${k ? "/" + k : ""}"${k === active ? ' aria-current="page"' : ""}>${t}</a></li>`).join("") + `</ul></div></nav>`;
  };
  App.pick = (items, k) => items.some(x => x[0] === k) ? k : items[0][0];

  /* page header */
  App.pageHead = function (title, lead, crumbs, eyebrow) {
    return `<header class="page-head"><div class="container">` +
      (crumbs ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>` + crumbs.map(c => `<span aria-hidden="true">/</span>` + (c[1] ? `<a href="${c[1]}">${esc(c[0])}</a>` : `<span aria-current="page">${esc(c[0])}</span>`)).join("") + `</nav>` : "") +
      (eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : "") + `<h1 tabindex="-1">${title}</h1>` + (lead ? `<p class="lead">${lead}</p>` : "") + `</div></header>`;
  };

  /* --------------------------- shared renderers ---------------------- */
  App.studentName = id => { const s = byId(S.students, id); return s && s.public !== false ? s.name : null; };
  App.studentChip = id => { const s = byId(S.students, id); return s && s.public !== false ? `<a class="chip" href="#/students/${s.id}">${esc(s.name)}</a>` : ""; };
  App.projectChip = id => { const p = byId(S.projects, id); return p ? `<a class="chip orange" href="#/projects/${p.id}">${esc(p.program.split(",")[0].split("(")[0].trim().slice(0, 48))}</a>` : ""; };
  App.appChip = id => { const a = byId(S.applications, id); return a ? `<a class="chip navy" href="#/lab/${a.id}">${esc(a.title)}</a>` : ""; };
  App.avatar = function (s, lg) {
    const cls = "avatar" + (lg ? " lg" : "") + " d-" + (s.direction || "numerical");
    if (s.photo && s.photoConsent !== false) return `<span class="${cls}"><img src="${esc(s.photo)}" alt="Photograph of ${esc(s.name)}" loading="lazy"></span>`;
    return `<span class="${cls}" aria-hidden="true">${esc(initials(s.name))}</span>`;
  };
  App.authorsHTML = function (p) {
    const studentSurnames = (p.students || []).map(id => { const s = byId(S.students, id); return s ? s.name.split(" ").slice(-1)[0] : ""; }).filter(Boolean);
    return p.authors.map(a => {
      if (/Iyiola/.test(a) && !/^B\./.test(a)) return `<span class="me">${esc(a)}${p.markedAuthor ? "†" : ""}</span>`;
      const sur = a.split(/\s+/).slice(-1)[0];
      if (studentSurnames.some(s => sur.startsWith(s) || s.startsWith(sur))) return `<span class="stu" title="Research group member">${esc(a)}*</span>`;
      return esc(a);
    }).join(", ");
  };
  App.pubCitation = p => `${p.authors.join(", ")} (${p.year}). ${p.title}. ${p.journal}${p.details ? ", " + p.details : ""}.${p.doi ? " https://doi.org/" + p.doi : ""}`;
  App.pubShort = function (p) {
    return `<li class="pub"><div class="yr">${p.year}</div><div><div class="t">${esc(p.title)}</div><div class="a">${App.authorsHTML(p)}</div><div class="j">${esc(p.journal)}${p.details ? ", " + esc(p.details) : ""}</div>` +
      (p.doi ? `<div class="acts">${ext("https://doi.org/" + p.doi, ICON.ext + " DOI " + esc(p.doi), "btn ghost sm")}</div>` : "") + `</div></li>`;
  };

  /* ------------------------------ navigation ------------------------- */
  const NAV = [
    { label: "Home", href: "#/" },
    { label: "About", match: "about|cv", items: [["Biography", "#/about"], ["Career timeline", "#/about/career"], ["Education", "#/about/education"], ["Leadership & service", "#/about/service"], null, ["Curriculum vitae", "#/cv"], ["Contact", "#/contact"]] },
    { label: "Research", match: "research|projects", items: [["Research overview", "#/research"], ["I. Numerical Analysis & Nonlocal Evolution", "#/research/numerical-analysis"], ["II. Nonlinear Optimization & Operator Splitting", "#/research/optimization"], ["III. Scientific ML & Inverse Problems", "#/research/sciml"], ["2027–2032 Research Agenda", "#/research/agenda"], null, ["Featured research projects", "#/projects"], ["Yale SUMRY 2027", "#/projects/yale-sumry-2027"], ["SIAM-Simons 2027 (Morgan site)", "#/projects/siam-simons-2027"]] },
    { label: "Publications", match: "publications", items: [["Journal articles (searchable)", "#/publications"], ["Papers by topic", "#/publications/themes"], ["Submitted & in preparation", "#/publications/forthcoming"], ["Books", "#/publications/books"]] },
    { label: "Students", match: "students|opportunities", items: [["Research group overview", "#/students"], ["Current doctoral students", "#/students/current"], ["Doctoral alumni", "#/students/alumni"], ["Master's students & alumni", "#/students/masters"], ["Undergraduate researchers", "#/students/undergraduate"], ["Photo gallery", "#/students/moments"], ["Committee service", "#/students/committees"], null, ["Student Success Wall", "#/students/success"], ["Summer research programs", "#/students/programs"], ["Join the group", "#/opportunities"]] },
    { label: "Teaching", match: "teaching", items: [["Philosophy & evaluations", "#/teaching"], ["Teaching practices", "#/teaching/practices"], ["Courses taught", "#/teaching/courses"], ["Mentoring & new courses", "#/teaching/mentoring"]] },
    { label: "Computational Lab", html: '<span class="lbl-long">Computational </span>Lab', match: "lab", items: [["All applications", "#/lab"], null].concat(S.applications.map(a => [a.n + ". " + a.title, "#/lab/" + a.id])) },
    { label: "Conferences", match: "conferences", items: [["All conferences", "#/conferences"]].concat([...new Set((S.conferences || []).map(c => c.date.slice(0, 4)))].sort().reverse().map(y => ["Conferences in " + y, "#/conferences/" + y]), [null], (S.conferences || []).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6).map(c => [c.short, "#/conferences/" + c.id]), [null, ["All talks (from the CV)", "#/conferences/talks"]]) },
    { label: "Awards", match: "grants|awards|news", items: [["Awards & honors", "#/awards"], ["Fellowships", "#/awards/fellowships"], ["Student awards", "#/awards/students"], null, ["Grants & funded programs", "#/grants"], ["Travel grants", "#/grants/travel"], null, ["Upcoming talks & events", "#/news/upcoming"], ["Past talks & news", "#/news/past"]] },
    { label: "Contact", href: "#/contact", match: "contact", cta: true }
  ];
  App.NAV_BP = 720;
  const caret = '<svg class="caret" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4"/></svg>';
  function buildNav() {
    const ul = $("#nav-list");
    ul.innerHTML = NAV.map((n, i) => {
      if (!n.items) return `<li data-match="${n.match || "home"}"><a href="${n.href}"${n.cta ? ' class="nav-cta"' : ""}>${n.label}</a></li>`;
      return `<li data-match="${n.match}"><button type="button" class="nav-top" aria-expanded="false" aria-controls="dd-${i}">${n.html || n.label}${caret}</button><ul class="dropdown" id="dd-${i}">` +
        n.items.map(it => it ? `<li><a href="${it[1]}">${esc(it[0])}</a></li>` : `<li class="dd-sep" role="separator"></li>`).join("") + `</ul></li>`;
    }).join("");
    const closeAll = except => $$(".nav-top", ul).forEach(b => { if (b !== except) { b.setAttribute("aria-expanded", "false"); $("#" + b.getAttribute("aria-controls")).classList.remove("open"); } });
    $$(".nav-top", ul).forEach(b => {
      const dd = $("#" + b.getAttribute("aria-controls"));
      b.addEventListener("click", e => { e.stopPropagation(); const open = b.getAttribute("aria-expanded") !== "true"; closeAll(b); b.setAttribute("aria-expanded", open); dd.classList.toggle("open", open); if (open && e.detail === 0) { const f = $("a", dd); f && f.focus(); } });
      b.addEventListener("keydown", e => { if (e.key === "ArrowDown") { e.preventDefault(); b.setAttribute("aria-expanded", "true"); dd.classList.add("open"); $("a", dd).focus(); } });
      dd.addEventListener("keydown", e => {
        const links = $$("a", dd), i = links.indexOf(document.activeElement);
        if (e.key === "ArrowDown") { e.preventDefault(); links[(i + 1) % links.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
        else if (e.key === "Escape") { closeAll(); b.focus(); }
      });
    });
    const desktop = () => innerWidth > App.NAV_BP && matchMedia("(hover: hover)").matches;
    $$(".nav-list > li", ul).forEach(li => {
      const b = $(".nav-top", li); if (!b) return; const dd = $("#" + b.getAttribute("aria-controls")); let t;
      li.addEventListener("mouseenter", () => { if (!desktop()) return; clearTimeout(t); closeAll(b); b.setAttribute("aria-expanded", "true"); dd.classList.add("open"); });
      li.addEventListener("mouseleave", () => { if (!desktop()) return; t = setTimeout(() => { b.setAttribute("aria-expanded", "false"); dd.classList.remove("open"); }, 180); });
    });
    ul.addEventListener("focusout", e => { if (desktop() && !ul.contains(e.relatedTarget)) closeAll(); });
    document.addEventListener("click", e => { if (!e.target.closest(".nav-list > li")) closeAll(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });
    ul.addEventListener("click", e => { if (e.target.closest("a")) { closeAll(); setMenu(false); } });
    const mb = $("#menu-btn");
    function setMenu(open) { $("#main-nav").classList.toggle("open", open); mb.setAttribute("aria-expanded", open); mb.setAttribute("aria-label", open ? "Close menu" : "Open menu"); document.body.style.overflow = open && innerWidth <= App.NAV_BP ? "hidden" : ""; }
    mb.addEventListener("click", () => setMenu(mb.getAttribute("aria-expanded") !== "true"));
    window.addEventListener("resize", () => { if (innerWidth > App.NAV_BP) setMenu(false); });
  }
  function markNav(seg) {
    const cur = "#/" + (location.hash || "#/").replace(/^#\/?/, "").split("?")[0].replace(/\/$/, "");
    $$("#nav-list .dropdown a").forEach(x => { if (x.getAttribute("href").replace(/\/$/, "") === cur) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current"); });
    $$("#nav-list > li").forEach(li => {
      const m = li.dataset.match || "", on = seg === "" ? m === "home" : new RegExp("^(" + m + ")$").test(seg);
      li.classList.toggle("is-active", on);
      const a = $(":scope > a", li); if (a) { if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }
    });
  }

  /* ------------------------------- theme ----------------------------- */
  function initTheme() {
    $("#theme-btn").addEventListener("click", () => {
      const t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", t);
      try { localStorage.setItem("osi-theme", t); } catch (e) { }
    });
  }

  /* ------------------------------- router ---------------------------- */
  App.routes = {};
  App.route = (name, fn) => { App.routes[name] = fn; };
  let lastPath = null;
  function render() {
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    const [pathPart] = raw.split("?");
    const parts = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
    const seg = parts[0] || "";
    const fn = App.routes[seg] || (seg === "" ? App.routes.home : App.routes.notfound);
    const app = $("#app");
    const samePage = lastPath && lastPath.split("/").slice(0, 2).join("/") === parts.slice(0, 2).join("/") && parts.length > 2;
    let out;
    try { out = fn(parts.slice(1), app); }
    catch (err) { console.error(err); out = { title: "Error", html: `<section class="section container"><h1 tabindex="-1">Something went wrong</h1><p>This page could not be displayed. Please <a href="#/">return home</a>.</p></section>` }; }
    if (out && out.html != null) app.innerHTML = out.html;
    document.title = (out && out.title ? out.title + " · " : "") + "Olaniyi Samuel Iyiola, Ph.D.";
    const md = $('meta[name="description"]'); if (md && out && out.description) md.setAttribute("content", out.description);
    markNav(seg);
    if (out && out.after) { try { out.after(app); } catch (err) { console.error(err); } }
    App.typeset(app);
    reveal(app);
    if (!samePage) { window.scrollTo(0, 0); const h1 = $("h1", app); if (h1 && lastPath !== null) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); } }
    lastPath = parts.join("/");
  }
  App.render = render;
  function reveal(root) {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -40px 0px" });
    $$(".reveal", root).forEach(el => io.observe(el));
    setTimeout(() => $$(".reveal", root).forEach(el => el.classList.add("in")), 1500); // safety
  }

  /* ------------------------------ search ----------------------------- */
  function initSearch() {
    const dlg = $("#search-dialog"), inp = $("#search-input"), res = $("#search-results");
    let lastFocus = null;
    const open = () => { lastFocus = document.activeElement; dlg.hidden = false; inp.value = ""; res.innerHTML = hint(); inp.focus(); };
    const close = () => { dlg.hidden = true; if (lastFocus) lastFocus.focus(); };
    const hint = () => `<p class="small muted" style="padding:.5rem .8rem">Type at least two characters. Searches ${S.publications.length} publications, students, projects, applications, news and pages.</p>`;
    const index = () => {
      const items = [];
      S.publications.forEach(p => items.push({ k: "Publication", t: p.title, s: p.authors.join(", ") + " · " + p.journal + " (" + p.year + ")", h: "#/publications?q=" + encodeURIComponent(p.title.slice(0, 60)) }));
      S.students.filter(s => s.public !== false).forEach(s => items.push({ k: "Student", t: s.name, s: s.level + " · " + s.topic, h: "#/students/" + s.id }));
      S.projects.forEach(p => items.push({ k: "Project", t: p.title, s: p.program, h: "#/projects/" + p.id }));
      S.applications.forEach(a => items.push({ k: "Lab application", t: a.title, s: a.summary, h: "#/lab/" + a.id }));
      S.directions.forEach(d => items.push({ k: "Research", t: d.title, s: d.topics.join(", "), h: "#/research/" + d.id }));
      S.news.forEach(n => items.push({ k: "News", t: n.title, s: n.text, h: n.link && n.link[0] === "#" ? n.link : "#/news" }));
      S.awards.forEach(a => items.push({ k: "Award", t: a.title, s: a.org + " · " + a.date, h: "#/awards" }));
      S.grants.forEach(g => items.push({ k: "Grant / fellowship", t: g.title, s: g.sponsor + " · " + g.role, h: "#/grants" }));
      [["About & biography", "#/about"], ["Teaching", "#/teaching"], ["Join my research group", "#/opportunities"], ["Curriculum vitae", "#/cv"], ["Contact", "#/contact"]].forEach(p => items.push({ k: "Page", t: p[0], s: "", h: p[1] }));
      return items;
    };
    let IDX = null;
    inp.addEventListener("input", () => {
      const q = inp.value.trim().toLowerCase(); if (q.length < 2) { res.innerHTML = hint(); return; }
      IDX = IDX || index();
      const terms = q.split(/\s+/);
      const hits = IDX.filter(it => { const hay = (it.t + " " + it.s + " " + it.k).toLowerCase(); return terms.every(t => hay.includes(t)); }).slice(0, 40);
      res.innerHTML = hits.length ? hits.map(it => `<a href="${it.h}"><div class="k">${esc(it.k)}</div><div>${esc(it.t)}</div>${it.s ? `<div class="s">${esc(it.s.slice(0, 140))}</div>` : ""}</a>`).join("") : `<p class="small muted" style="padding:.5rem .8rem">No results for “${esc(q)}”.</p>`;
    });
    res.addEventListener("click", e => { if (e.target.closest("a")) dlg.hidden = true; });
    $("#search-btn").addEventListener("click", open);
    $("#search-close").addEventListener("click", close);
    dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName) && dlg.hidden) { e.preventDefault(); open(); }
      else if (e.key === "Escape" && !dlg.hidden) close();
      else if (e.key === "Tab" && !dlg.hidden) { const f = $$("input, button, a", dlg); if (!f.length) return; const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
    });
  }

  /* --------------------------- hero visual --------------------------- */
  /* Gradient-flow trajectories with momentum on a smooth multi-well
     potential V(x,y) = (x²-1)² + 0.6(y² - 0.6)² + 0.3xy  (heavy-ball
     dynamics x'' + γx' + ∇V = 0, integrated with semi-implicit Euler). */
  function heroViz(canvas) {
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W, H, dpr, parts = [], raf, frame = 0;
    const V = (x, y) => (x * x - 1) ** 2 + 0.6 * (y * y - 0.6) ** 2 + 0.3 * x * y;
    const G = (x, y) => [4 * x * (x * x - 1) + 0.3 * y, 2.4 * y * (y * y - 0.6) + 0.3 * x];
    const toPx = (x, y) => [W * (0.5 + x / 4.4), H * (0.5 - y / 3)];
    function size() { dpr = Math.min(2, window.devicePixelRatio || 1); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); drawField(); }
    function drawField() {
      ctx.clearRect(0, 0, W, H);
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.lineWidth = 1;
      // level sets by marching over a coarse grid
      const nx = 90, ny = 60, levels = [0.05, 0.15, 0.3, 0.5, 0.8, 1.2, 1.8, 2.6, 3.6];
      levels.forEach((c, li) => {
        ctx.strokeStyle = dark ? `rgba(224,181,90,${0.10 + li * 0.012})` : `rgba(19,41,75,${0.07 + li * 0.008})`;
        ctx.beginPath();
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const x0 = -2.2 + 4.4 * i / nx, x1 = -2.2 + 4.4 * (i + 1) / nx, y0 = 1.5 - 3 * j / ny, y1 = 1.5 - 3 * (j + 1) / ny;
          const a = V(x0, y0) - c, b = V(x1, y0) - c, d = V(x0, y1) - c, e = V(x1, y1) - c, pts = [];
          if (a * b < 0) pts.push([x0 + (x1 - x0) * a / (a - b), y0]); if (b * e < 0) pts.push([x1, y0 + (y1 - y0) * b / (b - e)]);
          if (d * e < 0) pts.push([x0 + (x1 - x0) * d / (d - e), y1]); if (a * d < 0) pts.push([x0, y0 + (y1 - y0) * a / (a - d)]);
          if (pts.length >= 2) { const p = toPx(...pts[0]), q = toPx(...pts[1]); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); }
        }
        ctx.stroke();
      });
    }
    function spawn() { return { x: -2 + 4 * Math.random(), y: -1.4 + 2.8 * Math.random(), vx: 0, vy: 0, life: 0, trail: [] }; }
    function stepAll() {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      parts.forEach((p, k) => {
        const g = G(p.x, p.y), dt = 0.02, gam = 1.1;
        p.vx += dt * (-gam * p.vx - g[0]); p.vy += dt * (-gam * p.vy - g[1]); p.x += dt * p.vx; p.y += dt * p.vy; p.life++;
        const [px, py] = toPx(p.x, p.y); p.trail.push([px, py]); if (p.trail.length > 70) p.trail.shift();
        if (p.life > 900 || Math.hypot(p.vx, p.vy) < 0.002 && p.life > 200) parts[k] = spawn();
      });
      drawField();
      parts.forEach((p, k) => {
        ctx.strokeStyle = k % 3 === 0 ? (dark ? "rgba(240,145,74,.75)" : "rgba(217,119,30,.65)") : (dark ? "rgba(143,184,240,.55)" : "rgba(19,41,75,.45)");
        ctx.lineWidth = 1.4; ctx.beginPath(); p.trail.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke();
        const t = p.trail[p.trail.length - 1]; if (t) { ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(t[0], t[1], 2, 0, 7); ctx.fill(); }
      });
    }
    size(); parts = Array.from({ length: 14 }, spawn);
    window.addEventListener("resize", size);
    if (reduce) { for (let i = 0; i < 200; i++) stepAll(); return; }
    const loop = () => { if (!canvas.isConnected) return; if (++frame % 2 === 0) stepAll(); raf = requestAnimationFrame(loop); };
    loop();
  }

  /* ============================== PAGES ============================== */
  const P = S.profile;
  const today = new Date();
  App.parseDate = d => { const m = String(d).match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/); if (!m) return new Date(0); return new Date(+m[1], m[2] ? +m[2] - 1 : 0, m[3] ? +m[3] : 1); };
  App.isUpcoming = n => { const d = App.parseDate(n.date); const m = String(n.date).length === 7 ? new Date(d.getFullYear(), d.getMonth() + 1, 0) : String(n.date).length === 4 ? new Date(d.getFullYear(), 11, 31) : d; return m >= new Date(today.getFullYear(), today.getMonth(), today.getDate()) && String(n.date).length !== 4; };
  App.fmtDate = d => { const s = String(d), dt = App.parseDate(s), M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; if (s.length === 4) return s; if (s.length === 7) return M[dt.getMonth()] + " " + dt.getFullYear(); return M[dt.getMonth()] + " " + dt.getDate() + ", " + dt.getFullYear(); };

  /* ------------------------------- HOME ------------------------------ */
  App.route("home", () => {
    const sumry = byId(S.projects, "yale-sumry-2027"), siam = byId(S.projects, "siam-simons-2027");
    const recent = S.publications.slice().sort((a, b) => b.year - a.year || a.cvNo - b.cvNo).slice(0, 5);
    const upcoming = S.news.filter(App.isUpcoming).sort((a, b) => App.parseDate(a.date) - App.parseDate(b.date));
    const past = S.news.filter(n => !App.isUpcoming(n)).sort((a, b) => App.parseDate(b.date) - App.parseDate(a.date));
    const featNews = upcoming.slice(0, 2).concat(past.filter(n => n.featured).slice(0, 4 - Math.min(2, upcoming.length)));
    const BT = S.bannerTiles || [];
    const bannerCite = t => { const pb = byId(S.publications, t.paper); return (pb ? pb.journal + " " + pb.year : "") + ", " + t.fig + " · " + t.license; };
    const html = `${BT.length ? `<section class="home-banner" aria-label="Figures from Professor Iyiola's papers">${BT.map(t => `<a class="banner-tile" href="${t.link}" title="${esc(t.label + " — " + bannerCite(t))}"><img src="${t.src}" alt="${esc(t.alt)}"><span class="banner-cap"><b>${esc(t.label)}</b><span>${esc(bannerCite(t))}</span></span></a>`).join("")}</section>` : ""}
    <section class="hero" aria-labelledby="hero-name">
      <canvas class="hero-viz" aria-hidden="true"></canvas>
      <div class="hero-inner">
        <div>
          <p class="eyebrow">${esc(P.department)} · ${esc(P.university)}</p>
          <h1 id="hero-name" tabindex="-1">${esc(P.nameWithDegree)}</h1>
          <p class="title-line">${esc(P.title)}</p>
          <p class="affil">${esc(P.department)}, ${esc(P.university)} · ${esc(P.location)}</p>
          ${S.top2 ? `<a class="top2-pill" href="#/awards"><span aria-hidden="true">★</span> ${esc(S.top2.title)} · ${S.top2.years[0]}–${S.top2.years[S.top2.years.length - 1]}</a>` : ""}
          <p class="identity">${esc(P.identity)}</p>
          <p class="tagline">${esc(P.tagline)}</p>
          <p>${esc(P.intro)}</p>
          <div class="btn-row">
            <a class="btn" href="#/research">${ICON.arrow} Explore My Research</a>
            <a class="btn ghost" href="#/students">Meet My Students</a>
            <a class="btn ghost" href="#/lab">Explore Computational Applications</a>
            <a class="btn ghost" href="#/publications">View Publications</a>
            <a class="btn ghost" href="assets/documents/public-cv.pdf" download>${ICON.download} Download CV</a>
            <a class="btn accent" href="#/contact">Research Collaboration</a>
          </div>
          <div class="profile-links">${App.profileLinks()}</div>
        </div>
        <div class="hero-photo"><img src="${esc(P.photo)}" alt="Portrait of Professor Olaniyi Samuel Iyiola" width="640" height="800" fetchpriority="high"></div>
      </div>
    </section>

    <section class="section tight" aria-labelledby="impact-h">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Academic impact</p><h2 id="impact-h">Research at a glance</h2></div>
          <p class="snapshot">Snapshot as of ${esc(P.metrics.asOf)}, not live data · ${ext(P.links.scholar, "Current metrics on Google Scholar")}</p></div>
        <div class="metrics">${P.metrics.items.map(m => `<div class="metric reveal"><div class="v">${esc(m.value)}</div><div class="l">${esc(m.label)}</div></div>`).join("")}</div>
        ${S.top2 ? `<a class="top2-banner reveal" href="#/awards"><span class="top2-badge" aria-hidden="true">Top<br>2%</span><span><strong>${esc(S.top2.title)}</strong>, ${esc(S.top2.org)}<span class="top2-years">${S.top2.years.map(y => `<span>${y}</span>`).join("")}</span></span></a>` : ""}
      </div>
    </section>

    <section class="section tight" aria-labelledby="sumry-h">
      <div class="container">
        <div class="spotlight reveal">
          <div>
            <p class="eyebrow">Upcoming · ${esc(sumry.dates)}</p>
            <h2 id="sumry-h">Yale University SUMRY 2027</h2>
            <h3 style="font-size:1.15rem;font-weight:500">${esc(sumry.title)}</h3>
            <p>${esc(sumry.program)}. Mentors: Professor Olaniyi S. Iyiola and Amara Eze.</p>
            <div class="btn-row">
              <a class="btn accent" href="#/projects/yale-sumry-2027/overview">Project Overview</a>
              <a class="btn ghost" href="#/projects/yale-sumry-2027/background">Mathematical Background</a>
              <a class="btn ghost" href="#/lab/rational-approximation">Interactive Demonstration</a>
              <a class="btn ghost" href="#/projects/yale-sumry-2027/mentors">Research Mentors</a>
              ${ext(sumry.official, ICON.ext + " Official Yale SUMRY Website", "btn ghost")}
              ${ext(sumry.official, "Application Information", "btn ghost")}
            </div>
          </div>
          <div class="math-art" aria-label="Mittag-Leffler function and its real-pole approximant">
            \\[E_{\\alpha,\\beta}(z)=\\sum_{k=0}^{\\infty}\\frac{z^k}{\\Gamma(\\alpha k+\\beta)}\\]
            \\[R_{\\alpha,\\beta}(z)=\\frac{1}{\\Gamma(\\beta)}\\Big(1-\\tfrac{\\Gamma(\\beta)}{\\Gamma(\\alpha+\\beta)}z\\Big)^{-1}\\]
            <p class="small" style="margin:0;opacity:.85">Higher-order analogues, their poles and stability are the subject of the project.</p>
          </div>
        </div>
      </div>
    </section>

    ${siam ? `<section class="section tight" aria-labelledby="siam-h" style="padding-top:0">
      <div class="container">
        <div class="card reveal" style="border-left:4px solid var(--accent, #f5a623)">
          <p class="eyebrow">Upcoming · ${esc(siam.dates)}</p>
          <h2 id="siam-h" style="font-size:1.35rem;margin:.2rem 0">SIAM-Simons Undergraduate Summer Research Program 2027</h2>
          <p style="margin:.3rem 0">Morgan State University site, faculty mentor Professor Olaniyi S. Iyiola: “${esc(siam.title)}”.</p>
          <div class="btn-row">
            <a class="btn accent sm" href="#/projects/siam-simons-2027">Project overview</a>
            ${ext(siam.official, ICON.ext + " Official SIAM 2027 sites page", "btn ghost sm")}
            ${ext(siam.applyUrl, "Application information (SIAM)", "btn ghost sm")}
          </div>
        </div>
      </div>
    </section>` : ""}

    <section class="section" aria-labelledby="dir-h">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Research program</p><h2 id="dir-h">Three connected research directions</h2></div><a class="btn ghost sm" href="#/research">Research overview ${ICON.arrow}</a></div>
        <div class="grid c3">${S.directions.map(d => `<article class="card link-card reveal"><p class="num">${d.numeral}</p><h3><a class="stretch" href="#/research/${d.id}">${esc(d.title)}</a></h3><p class="meta">${esc(d.tagline)}</p><div class="chips">${d.topics.slice(0, 5).map(t => `<span class="chip gray">${esc(t)}</span>`).join("")}</div></article>`).join("")}</div>
      </div>
    </section>

    <section class="section alt" aria-labelledby="latest-h">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">What's new</p><h2 id="latest-h">Latest news and research</h2></div></div>
        <div class="grid c3">
          ${featNews.slice(0, 2).map(n => `<article class="card reveal"><div class="card-top"><span class="meta">${esc(App.fmtDate(n.date))}</span>${App.isUpcoming(n) ? '<span class="chip badge-upcoming">Upcoming</span>' : `<span class="chip gray">${esc(S.newsTypes[n.type] || "")}</span>`}</div><h3 style="margin-top:.4rem;font-size:1.05rem">${n.link && n.link[0] === "#" ? `<a href="${n.link}">${esc(n.title)}</a>` : esc(n.title)}</h3><p class="small" style="margin:0">${esc(n.text.length > 170 ? n.text.slice(0, 167) + "…" : n.text)}</p></article>`).join("")}
          <article class="card reveal"><p class="meta" style="margin:0">Newest article · ${recent[0].year}</p><h3 style="margin-top:.4rem;font-size:1.05rem">${esc(recent[0].title)}</h3><p class="small muted" style="margin:0">${esc(recent[0].journal)}</p></article>
        </div>
        <div class="btn-row"><a class="btn ghost sm" href="#/news/past">All talks &amp; news ${ICON.arrow}</a><a class="btn ghost sm" href="#/publications">Publication library ${ICON.arrow}</a><a class="btn ghost sm" href="#/students/success">Student Success Wall ${ICON.arrow}</a></div>
      </div>
    </section>

    <section class="section" aria-labelledby="explore-h">
      <div class="container">
        <div class="section-head"><div><p class="eyebrow">Explore</p><h2 id="explore-h">Find what you are looking for</h2></div></div>
        <div class="grid c4 explore">
          ${[["Research projects", "#/projects", `${S.projects.length} projects and programs`], ["Publications", "#/publications", `${S.publications.filter(p => p.type === "Journal article").length} refereed articles, with BibTeX`], ["Students", "#/students", `${S.students.filter(x => x.public !== false).length} students mentored`], ["Computational Lab", "#/lab", `${S.applications.length} interactive applications`], ["Teaching", "#/teaching", "Philosophy, courses and evaluations"], ["Grants & fellowships", "#/grants", `${S.grants.length} awarded grants and programs`], ["Awards & honors", "#/awards", `${S.awards.length} awards`], ["Curriculum vitae", "#/cv", "Public CV (PDF)"]].map(x => `<article class="card link-card reveal"><h3 style="font-size:1.05rem;margin:0 0 .25rem"><a class="stretch" href="${x[1]}">${x[0]}</a></h3><p class="small muted" style="margin:0">${x[2]}</p></article>`).join("")}
        </div>
      </div>
    </section>

    <section class="section alt" aria-labelledby="join-h">
      <div class="container two-col">
        <div><p class="eyebrow">${esc(P.groupName)}</p><h2 id="join-h">Join my research group</h2><p class="lead">Prospective doctoral, master's and undergraduate researchers, visiting scholars and collaborators interested in computational mathematics, numerical analysis, optimization and scientific machine learning are welcome to get in touch.</p>
        <div class="btn-row"><a class="btn" href="#/opportunities">Research opportunities</a><a class="btn ghost" href="mailto:${esc(P.contact.email)}?subject=${encodeURIComponent("Prospective research student / collaboration inquiry")}">${ICON.mail} Email Professor Iyiola</a></div></div>
        <div class="card"><h3>Contact</h3><p class="small">${esc(P.contact.address.join(", "))}<br>Office: ${esc(P.contact.office)}<br>Email: <a href="mailto:${esc(P.contact.email)}">${esc(P.contact.email)}</a><br>Phone: <a href="tel:+1${P.contact.phone.replace(/\D/g, "")}">${esc(P.contact.phone)}</a></p></div>
      </div>
    </section>`;
    return { title: "Home", html, description: "Olaniyi Samuel Iyiola, Ph.D., Professor of Mathematics at Morgan State University. " + P.identity + ".", after: root => heroViz($(".hero-viz", root)) };
  });

  App.projectCard = function (p) {
    return `<article class="card link-card reveal">${p.upcoming ? '<span class="chip badge-upcoming" style="margin-bottom:.5rem">Upcoming</span> ' : ""}<p class="meta" style="margin:0 0 .3rem">${esc(p.dates)} · ${esc(p.role)}</p><h3 style="font-size:1.06rem"><a class="stretch" href="#/projects/${p.id}">${esc(p.title)}</a></h3><p class="small muted" style="margin:0">${esc(p.program)}</p></article>`;
  };
  App.appIcon = function (k) {
    const c = "var(--orange)", n = "var(--heading)";
    const I = {
      ml: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.2"><path d="M4 8c6 0 6 24 32 24" stroke="${n}"/><path d="M4 8c8 0 10 14 32 18" stroke="${c}" stroke-dasharray="3 3"/><path d="M4 34h32M4 4v30" stroke="${n}" stroke-width="1.2"/></svg>`,
      rd: `<svg viewBox="0 0 40 40"><g fill="${n}"><circle cx="10" cy="10" r="4"/><circle cx="26" cy="9" r="3"/><circle cx="18" cy="20" r="5"/><circle cx="31" cy="24" r="4"/><circle cx="9" cy="30" r="3"/><circle cx="22" cy="33" r="3"/></g><circle cx="18" cy="20" r="2" fill="${c}"/></svg>`,
      opt: `<svg viewBox="0 0 40 40" fill="none" stroke-width="1.6"><ellipse cx="22" cy="22" rx="14" ry="8" stroke="${n}"/><ellipse cx="22" cy="22" rx="8" ry="4" stroke="${n}"/><path d="M5 6l8 9 3 2 4 3 2 2" stroke="${c}" stroke-width="2.4"/></svg>`,
      frac: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.2"><path d="M4 6c2 14 8 20 32 24" stroke="${c}"/><path d="M4 6c1 8 3 14 8 18s14 8 24 9" stroke="${n}" stroke-dasharray="3 3"/></svg>`,
      img: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2"><rect x="4" y="8" width="14" height="24" rx="2" stroke="${n}"/><rect x="22" y="8" width="14" height="24" rx="2" stroke="${c}"/><circle cx="11" cy="16" r="3" fill="${n}" opacity=".4"/><circle cx="29" cy="16" r="3" fill="${c}"/></svg>`,
      epi: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.2"><path d="M4 8c10 0 12 26 32 26" stroke="${n}"/><path d="M4 33c8 0 8-22 14-22s8 22 18 22" stroke="${c}"/></svg>`,
      mlp: `<svg viewBox="0 0 40 40"><path d="M4 30C14 28 18 12 36 8" stroke="${n}" stroke-width="2" fill="none"/><g fill="${c}"><circle cx="9" cy="12" r="2.5"/><circle cx="15" cy="9" r="2.5"/><circle cx="12" cy="18" r="2.5"/></g><g fill="${n}"><rect x="24" y="24" width="4" height="4"/><rect x="31" y="28" width="4" height="4"/><rect x="27" y="32" width="4" height="4"/></g></svg>`,
      rat: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2"><path d="M4 34h32M20 4v34" stroke="${n}" stroke-width="1.2"/><path d="M5 30c6-1 9-5 11-12 1-6 3-10 4-12" stroke="${n}"/><text x="25" y="20" font-family="Georgia" font-size="12" fill="${c}">p/q</text></svg>`
    };
    return I[k] || I.ml;
  };

  /* ------------------------------- ABOUT ----------------------------- */
  App.route("about", (rest) => {
    const subs = [["", "Biography"], ["career", "Career timeline"], ["education", "Education"], ["service", "Leadership & service"]];
    const sub = App.pick(subs, rest[0] || "");
    const regions = { all: "All", na: "North America", me: "Middle East", af: "Africa" };
    const count = r => S.timeline.filter(t => t.region === r).length;
    const sec = {};
    sec[""] = `
    <section class="section"><div class="container two-col">
      <div>${S.biography.map(p => `<p>${esc(p)}</p>`).join("")}<div class="btn-row"><a class="btn" href="assets/documents/public-cv.pdf" download>${ICON.download} Download CV</a><a class="btn ghost" href="#/research">Research program</a></div></div>
      <aside class="card sticky-side"><img src="${esc(P.photo)}" alt="Portrait of Professor Olaniyi Samuel Iyiola" style="border-radius:12px;margin-bottom:1rem" loading="lazy" width="640" height="800"><h3>${esc(P.nameWithDegree)}</h3><p class="small">${esc(P.title)}<br>${esc(P.department)}<br>${esc(P.university)}, ${esc(P.location)}</p><div class="profile-links">${App.profileLinks()}</div></aside>
    </div></section>`;
    sec.career = `
    <section class="section" aria-labelledby="career-h"><div class="container">
      <p class="eyebrow">Academic career</p><h2 id="career-h">A journey across Africa, the Middle East and North America</h2>
      <div class="journey">
        <div class="card"><b>Africa</b><span class="small muted">Nigeria · B.S., M.S., early teaching and research (${count("af")} roles)</span></div>
        <div class="card"><b>Middle East</b><span class="small muted">Saudi Arabia · KFUPM lecturer and research associate (${count("me")} role)</span></div>
        <div class="card"><b>North America</b><span class="small muted">Ph.D., MBA and faculty appointments in the USA (${count("na")} roles)</span></div>
      </div>
      <div class="region-chips" role="group" aria-label="Filter timeline by region">${Object.keys(regions).map(k => `<button type="button" data-region="${k}" aria-pressed="${k === "all"}">${regions[k]}</button>`).join("")}</div>
      <ol class="timeline" id="timeline">${S.timeline.map(t => `<li class="${t.major ? "major" : ""}" data-region="${t.region}"><div class="when">${esc(t.years)}</div><div class="what">${esc(t.role)}</div><div class="where">${esc(t.org)} · ${esc(t.place)}</div></li>`).join("")}</ol>
    </div></section>`;
    sec.education = `
    <section class="section" aria-labelledby="edu-h"><div class="container">
      <p class="eyebrow">Education</p><h2 id="edu-h">Degrees and certification</h2>
      <div class="grid c2">${S.education.map(e => `<article class="card reveal"><p class="num" style="font-size:1.6rem">${e.year}</p><h3>${esc(e.degree)}</h3><p class="meta">${esc(e.school)}</p><p class="small" style="margin:0">${esc(e.note)}</p></article>`).join("")}</div>
    </div></section>`;
    sec.service = `
    <section class="section" aria-labelledby="lead-h"><div class="container">
      <p class="eyebrow">Leadership &amp; service</p><h2 id="lead-h">Academic leadership, editorial work and service</h2>
      <div data-tabs>${App.tabsHTML("sv", [["lead", "Academic leadership"], ["ed", "Editorial appointments"], ["svc", "Service"], ["aff", "Affiliations &amp; collaborations"]], "lead")}
        ${App.panel("sv", "lead", "lead", `<ul class="ticks">${S.leadership.map(l => `<li><strong>${esc(l.role)}</strong>, ${esc(l.what)} <span class="muted">(${esc(l.years)})</span></li>`).join("")}</ul>`)}
        ${App.panel("sv", "ed", "lead", `<ul class="ticks">${S.editorial.map(l => `<li><strong>${esc(l.role)}</strong>, ${esc(l.venue)} <span class="muted">(${esc(l.years)})</span></li>`).join("")}</ul>`)}
        ${App.panel("sv", "svc", "lead", `<ul class="ticks">${S.service.map(s => `<li>${esc(s)}</li>`).join("")}</ul>`)}
        ${App.panel("sv", "aff", "lead", `<h3>Professional affiliations</h3><ul class="ticks">${S.memberships.map(s => `<li>${esc(s)}</li>`).join("")}</ul><h3 style="margin-top:1.2rem">Research collaborations</h3><p class="small">Frequent coauthors include ${S.collaborators.map(esc).join(", ")}, together with graduate students of the Iyiola Research Group.</p>`)}
      </div>
    </div></section>`;
    const label = subs.find(x => x[0] === sub)[1];
    const html = App.pageHead("About Me", "Professor of Mathematics at Morgan State University, computational mathematician, educator and mentor.", sub ? [["About", "#/about"], [label]] : [["About"]], label) + App.subnav("about", subs, sub, "About pages") + sec[sub];
    return { title: sub ? label + " · About" : "About Me", html, description: "Biography, career timeline, education, leadership and service of Professor Olaniyi Samuel Iyiola.",
      after: root => { const tb = $("[data-tabs]", root); if (tb) App.tabs(tb); $$(".region-chips button", root).forEach(b => b.addEventListener("click", () => { $$(".region-chips button", root).forEach(x => x.setAttribute("aria-pressed", x === b)); const r = b.dataset.region; $$("#timeline li", root).forEach(li => li.hidden = r !== "all" && li.dataset.region !== r); })); } };
  });


  /* research figures: computed reproductions and charts of reported numbers, each labelled with its source */
  App.figCite = function (pid) {
    const p = byId(S.publications, pid); if (!p) return "";
    const sur = p.authors.map(a => a.split(/\s+/).slice(-1)[0]);
    return `<a href="#/publications?id=${p.id}">${esc((sur.length > 2 ? sur.slice(0, -1).join(", ") + " & " + sur[sur.length - 1] : sur.join(" & ")) + " (" + p.year + "), " + p.journal)}</a>`;
  };
  App.figLabel = f => f.source === "published"
    ? `<span class="fig-badge published">Published figure</span> ${esc(f.fig || "Figure")} of ${App.figCite(f.paper)}. ${/^CC/.test(f.license || "") ? "Open access, " + esc(f.license) + "." : esc(f.license || "") + ". Reproduced on the author's academic website."}`
    : f.source === "computed"
    ? `<span class="fig-badge computed">Computed for this website</span> using the method of ${f.paper ? App.figCite(f.paper) : "the cited work"}. Not a figure reproduced from the paper.`
    : `<span class="fig-badge reported">Reported result</span> ${f.paper ? "Numbers from " + App.figCite(f.paper) + "." : "Numbers as reported by Prof. Iyiola."} Chart drawn for this website.`;
  App.figuresHTML = function (figs, group) {
    if (App.galleries) App.galleries[group] = figs.map(f => ({ src: f.src, caption: f.title + ". " + f.caption, alt: f.title }));
    return `<div class="fig-grid" data-gallery="${esc(group)}">` + figs.map((f, i) => `<figure class="card fig-card${f.wide ? " wide" : ""}"><button type="button" class="gal-btn" data-i="${i}" aria-label="Enlarge figure: ${esc(f.title)}"><img src="${esc(f.thumb || f.src)}" alt="${esc(f.title)}" loading="lazy"></button><figcaption><strong>${esc(f.title)}</strong><span class="small">${esc(f.caption)}</span><span class="small fig-src">${App.figLabel(f)}</span></figcaption></figure>`).join("") + `</div>`;
  };

  /* ----------------------------- RESEARCH ---------------------------- */
  App.route("research", (rest) => {
    const sub = rest[0];
    if (sub === "agenda") return agendaPage();
    const d = byId(S.directions, sub);
    if (sub && !d) return App.routes.notfound();
    if (d) return directionPage(d, rest[1] || "overview");
    const html = App.pageHead("Research", esc(S.vision), [["Research"]], P.groupName) + `
      <section class="section"><div class="container">
        <div class="grid c3">${S.directions.map(d => `<article class="card link-card reveal"><p class="num">${d.numeral}</p><h2 style="font-size:1.35rem"><a class="stretch" href="#/research/${d.id}">${esc(d.title)}</a></h2><p class="small">${esc(d.overview.slice(0, 260))}…</p><div class="chips">${d.topics.map(t => `<span class="chip gray">${esc(t)}</span>`).join("")}</div></article>`).join("")}</div>
      </div></section>
      <section class="section tight" aria-labelledby="fig-h"><div class="container"><div class="section-head"><div><p class="eyebrow">Research in pictures</p><h2 id="fig-h">Figures from the three directions</h2><p class="small muted" style="margin:0">Selected figures from the published papers, with patterns computed for this website. Each figure is labelled with its source: a published figure, a figure computed here with a published method, or a chart of reported numbers.</p></div></div>
        ${App.figuresHTML(S.directions.flatMap(d => (d.figures || []).filter(f => f.highlight)), "research-all")}<div class="btn-row">${S.directions.map(d => `<a class="btn ghost sm" href="#/research/${d.id}/figures">All ${(d.figures || []).length} figures: ${esc(d.short === "numerical" ? "numerical analysis" : d.short === "sciml" ? "scientific ML & inverse problems" : "optimization")} ${ICON.arrow}</a>`).join("")}</div></div></section>
      <section class="section alt"><div class="container two-col">
        <div><p class="eyebrow">2027–2032</p><h2>Research agenda</h2><p class="lead">Three interconnected problems guide the next five years. They are proposed directions, clearly separated on this site from established results.</p>
          <ol class="ticks">${S.agenda.map(a => `<li><strong>${esc(a.title)}</strong></li>`).join("")}</ol><a class="btn" href="#/research/agenda">Read the agenda ${ICON.arrow}</a></div>
        <div class="card"><h3>How the directions connect</h3><p class="small">Rational approximations and resolvent evaluations are computational primitives for evolution equations (I). Discretizations of dissipative dynamical systems motivate iterative optimization methods (II). Those methods supply tools for regularized estimation and learning (III).</p>\\[\\dot x(t)+A\\big(x(t)\\big)\\ni0\\ \\longrightarrow\\ x_{n+1}=J_{\\lambda A}(y_n)\\]</div>
      </div></section>
      <section class="section"><div class="container"><div class="section-head"><div><p class="eyebrow">Projects</p><h2>Research projects</h2><p class="small muted" style="margin:0">${S.projects.length} funded projects, fellowships and mentored research programs.</p></div><a class="btn sm" href="#/projects">See all projects ${ICON.arrow}</a></div><div class="grid c3">${S.projects.filter(p => p.featured).slice(0, 3).map(App.projectCard).join("")}</div></div></section>`;
    return { title: "Research", html, description: "Research directions of Professor Olaniyi S. Iyiola: numerical analysis and nonlocal evolution equations, nonlinear optimization and operator splitting, scientific machine learning and inverse problems." };
  });

  function directionPage(d, tab) {
    const tabs = [["overview", "Overview"], ["questions", "Questions & objectives"], ["mathematics", "Mathematics"], ["results", "Results"], ["figures", "Figures"], ["publications", "Publications"], ["students", "Students"], ["projects", "Projects"], ["applications", "Applications"], ["future", "Future directions"]];
    if (!tabs.some(t => t[0] === tab)) tab = "overview";
    const pubs = d.pubs.map(id => byId(S.publications, id)).filter(Boolean);
    const allPubs = S.publications.filter(p => p.areas.includes(d.short) || (d.short === "sciml" && p.areas.includes("biology")));
    const studs = S.students.filter(s => s.public !== false && s.direction === d.short);
    const id = "dir";
    const res = d.results;
    const html = App.pageHead(`<span class="muted" style="font-weight:400">${d.numeral}.</span> ${esc(d.title)}`, esc(d.tagline), [["Research", "#/research"], [d.title]], "Research direction " + d.numeral) + `
    <section class="section tight"><div class="container" data-tabs>
      ${App.tabsHTML(id, tabs, tab)}
      ${App.panel(id, "overview", tab, `<div class="two-col"><div><p>${esc(d.overview)}</p><h3>Topics</h3><div class="chips">${d.topics.map(t => `<span class="chip gray">${esc(t)}</span>`).join("")}</div></div><div class="card"><h3>Mathematical methods</h3><ul class="ticks">${d.methods.map(m => `<li>${esc(m)}</li>`).join("")}</ul></div></div>`)}
      ${App.panel(id, "questions", tab, `<div class="grid c2"><div class="card"><h3>Fundamental mathematical questions</h3><ul class="ticks">${d.questions.map(q => `<li>${esc(q)}</li>`).join("")}</ul></div><div class="card"><h3>Research objectives</h3><ul class="ticks">${d.objectives.map(q => `<li>${esc(q)}</li>`).join("")}</ul></div></div>`)}
      ${App.panel(id, "mathematics", tab, `<p class="muted small">Representative formulations from the research statement. Statements of results hold under the hypotheses of the cited papers.</p>` + d.equations.map(e => `<div class="eq-card"><p class="cap">${e.proposed ? '<span class="proposed-tag">Proposed</span> ' : ""}${e.caption}</p>\\[${e.tex}\\]${e.note ? `<p class="note">${e.note}</p>` : ""}</div>`).join(""))}
      ${App.panel(id, "results", tab, `<p><span class="established-tag">Established results</span></p><h3>${esc(res.title)}</h3>` + (res.text ? `<p>${esc(res.text)}</p>` : "") + (res.table ? `<div class="table-wrap" style="max-width:640px"><table class="data"><thead><tr>${res.table.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${res.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` + App.convChart(res.table) : "") + (res.extra ? `<p class="note-box">${esc(res.extra)}</p>` : "") + (res.list ? `<ul class="ticks">${res.list.map(l => `<li>${esc(l)}</li>`).join("")}</ul>` : ""))}
      ${App.panel(id, "figures", tab, (d.figures || []).length ? `<p class="small muted">Select a figure to enlarge it. Each figure is labelled as a published figure (with its paper and license), a figure computed for this website with a published method, or a chart of numbers reported in a paper.</p>` + App.figuresHTML(d.figures, "dirfig-" + d.short) : `<p class="status-box">Figures for this direction will be added from the published papers.</p>`)}
      ${App.panel(id, "publications", tab, `<h3>Selected publications</h3><ul class="pub-list">${pubs.map(App.pubShort).join("")}</ul><p><a class="btn ghost sm" href="#/publications?area=${d.short}">All ${allPubs.length} publications in this area ${ICON.arrow}</a></p>`)}
      ${App.panel(id, "students", tab, studs.length ? `<div class="grid c3">${studs.map(App.studentCard).join("")}</div>` : `<p class="status-box">No student profiles are currently associated with this direction.</p>`)}
      ${App.panel(id, "projects", tab, `<div class="grid c3">${d.projects.map(pid => byId(S.projects, pid)).filter(Boolean).map(App.projectCard).join("")}</div>`)}
      ${App.panel(id, "applications", tab, `<div class="grid c2">${d.apps.map(aid => byId(S.applications, aid)).filter(Boolean).map(a => `<article class="card link-card app-card"><div class="app-ico">${App.appIcon(a.icon)}</div><h3><a class="stretch" href="#/lab/${a.id}">${esc(a.title)}</a></h3><p class="small">${esc(a.summary)}</p></article>`).join("")}</div>`)}
      ${App.panel(id, "future", tab, `<p><span class="proposed-tag">Proposed future work</span></p><p>${esc(d.future)}</p><a class="btn ghost" href="#/research/agenda">2027–2032 research agenda ${ICON.arrow}</a>`)}
    </div></section>`;
    return { title: d.title, html, description: d.title + ": " + d.overview.slice(0, 150),
      after: root => { const box = $("[data-tabs]", root); App.tabs(box, k => { const h = "#/research/" + d.id + "/" + k; if (location.hash !== h) history.replaceState(null, "", h); App.typeset(box); }); } };
  }
  /* small log-log convergence chart (SVG) for error tables */
  App.convChart = function (table) {
    const rows = table.rows.map(r => [parseFloat(r[0]), parseFloat(r[1].replace("×", "e").replace(/\s/g, "").replace("10⁻", "").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)))]);
    const parsed = table.rows.map(r => { const m = r[1].match(/([\d.]+)\s*×\s*10([⁻-]?)([⁰¹²³⁴⁵⁶⁷⁸⁹\d]+)/); if (!m) return null; const e = m[3].replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)); return [parseFloat(r[0]), parseFloat(m[1]) * Math.pow(10, (m[2] ? -1 : 1) * +e)]; }).filter(Boolean);
    if (parsed.length < 2) return "";
    const W = 360, H = 220, m = 44, lx = parsed.map(p => Math.log10(p[0])), ly = parsed.map(p => Math.log10(p[1]));
    const x0 = Math.min(...lx) - 0.1, x1 = Math.max(...lx) + 0.1, y0 = Math.min(...ly) - 0.3, y1 = Math.max(...ly) + 0.3;
    const sx = v => m + (v - x0) / (x1 - x0) * (W - m - 12), sy = v => H - 34 - (v - y0) / (y1 - y0) * (H - 50);
    const pts = parsed.map((p, i) => `${sx(lx[i]).toFixed(1)},${sy(ly[i]).toFixed(1)}`).join(" ");
    const ref = [lx[0], ly[0]], refEnd = [lx[lx.length - 1], ly[0] + 2 * (lx[lx.length - 1] - lx[0])];
    return `<figure style="margin:1rem 0"><svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;background:#fff;border:1px solid var(--border);border-radius:10px" role="img" aria-label="Log-log plot of error versus time step showing slope two"><polyline points="${pts}" fill="none" stroke="#13294b" stroke-width="2"/>${parsed.map((p, i) => `<circle cx="${sx(lx[i])}" cy="${sy(ly[i])}" r="3.5" fill="#d9771e"/>`).join("")}<line x1="${sx(ref[0])}" y1="${sy(ref[1]) + 14}" x2="${sx(refEnd[0])}" y2="${sy(refEnd[1]) + 14}" stroke="#999" stroke-dasharray="4 3"/><text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#333">log₁₀ time step</text><text x="12" y="${H / 2}" font-size="11" fill="#333" transform="rotate(-90 12 ${H / 2})" text-anchor="middle">log₁₀ error</text><text x="${sx(refEnd[0]) - 4}" y="${sy(refEnd[1]) + 28}" font-size="10" fill="#777" text-anchor="end">slope 2 reference</text></svg><figcaption>Reported errors (points) against time step; the dashed line has slope 2.</figcaption></figure>`;
  };

  function agendaPage() {
    const html = App.pageHead("Research Agenda 2027–2032", "Three interconnected problems for the next five years. <strong>These are proposed research directions, not claims of established results.</strong>", [["Research", "#/research"], ["Agenda"]], "Future research") + `
    <section class="section"><div class="container">
      <div class="grid c3">${S.agenda.map((a, i) => `<article class="card reveal"><span class="proposed-tag">Proposed</span><p class="num" style="margin-top:.5rem">${i + 1}</p><h2 style="font-size:1.3rem">${esc(a.title)}</h2><p class="small">${esc(a.text)}</p>${a.tex ? `<div class="eq-card" style="margin:.5rem 0">\\[${a.tex}\\]<p class="note">${a.texNote}</p></div>` : ""}<a class="btn ghost sm" href="${a.link}">Related direction ${ICON.arrow}</a></article>`).join("")}</div>
      <h2 style="margin-top:3rem">Implementation and milestones</h2>
      <div class="table-wrap"><table class="data"><thead><tr><th>Period</th><th>Research targets</th></tr></thead><tbody>${S.agendaMilestones.map(m => `<tr><td><strong>${esc(m[0])}</strong></td><td>${esc(m[1])}</td></tr>`).join("")}</tbody></table></div>
      <p class="note-box">Milestones are research targets rather than guaranteed outcomes. The scheduled 2027 Yale SUMRY fellowship on higher-order approximations of special functions provides accessible undergraduate subproblems within direction 1.</p>
    </div></section>`;
    return { title: "Research Agenda 2027–2032", html };
  }

  /* ----------------------------- PROJECTS ---------------------------- */
  App.route("projects", (rest) => {
    const id = rest[0];
    if (!id) {
      const html = App.pageHead("Featured Research Projects", "Funded projects, fellowships, mentored research programs and conferences. Each project has a stable, shareable address.", [["Projects"]], "Research projects") +
        `<section class="section"><div class="container"><div class="grid c3">${S.projects.map(App.projectCard).join("")}</div></div></section>`;
      return { title: "Research Projects", html };
    }
    const p = byId(S.projects, id); if (!p) return App.routes.notfound();
    const tabs = [["overview", "Project Overview"]].concat(p.background ? [["background", "Mathematical Background"]] : []).concat(p.mentors || p.team ? [["mentors", p.mentors ? "Research Mentors" : "Research Team"]] : []).concat(p.contributions ? [["students", "Student Contributions"]] : []).concat([["links", "Publications & Applications"]]);
    let tab = rest[1] || "overview"; if (!tabs.some(t => t[0] === tab)) tab = "overview";
    const pubs = (p.pubs || []).map(x => byId(S.publications, x)).filter(Boolean);
    const apps = (p.apps || []).map(x => byId(S.applications, x)).filter(Boolean);
    const tid = "proj";
    const html = App.pageHead(esc(p.title), esc(p.program), [["Projects", "#/projects"], [p.title.length > 50 ? p.title.slice(0, 50) + "…" : p.title]], (p.upcoming ? "Upcoming · " : "") + p.dates) + `
    <section class="section tight"><div class="container" data-tabs>
      <div class="chips" style="margin-bottom:.5rem"><span class="chip navy">${esc(p.role)}</span><span class="chip gray">${esc(p.dates)}</span>${p.where ? `<span class="chip gray">${esc(p.where)}</span>` : ""}</div>
      ${App.tabsHTML(tid, tabs, tab)}
      ${App.panel(tid, "overview", tab, `<div class="two-col"><div><p class="lead">${esc(p.summary)}</p>${p.objectives ? `<h3>Research objectives</h3><ul class="ticks">${p.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul>` : ""}${p.methodology ? `<h3>Methodology</h3><p>${esc(p.methodology)}</p>` : ""}${p.caution ? `<p class="note-box">${esc(p.caution)}</p>` : ""}${(p.gallery || []).length ? `<h3>Photos</h3>${App.galleryHTML(p.gallery, "proj-" + p.id)}` : ""}</div>
        <aside class="card"><h3>At a glance</h3><dl class="kv"><dt>Program</dt><dd>${esc(p.program)}</dd><dt>Dates</dt><dd>${esc(p.dates)}</dd><dt>Role</dt><dd>${esc(p.role)}</dd>${p.direction ? `<dt>Direction</dt><dd><a href="#/research/${p.direction}">${esc((byId(S.directions, p.direction) || {}).title || "")}</a></dd>` : ""}</dl>
        ${p.official ? `<div class="btn-row" style="margin-top:1rem">${ext(p.official, ICON.ext + " " + (p.officialLabel || "Official Yale SUMRY Website"), "btn sm")}${ext(p.applyUrl || p.official, "Application Information", "btn ghost sm")}</div>${p.applicationNote ? `<p class="small muted" style="margin-top:.8rem">${esc(p.applicationNote)}</p>` : ""}` : ""}</aside></div>`)}
      ${p.background ? App.panel(tid, "background", tab, `<div style="max-width:78ch">${p.background.map(b => `<p>${b}</p>`).join("")}</div>${apps.length ? `<a class="btn" href="#/lab/${apps[0].id}">${ICON.play} Interactive Demonstration</a>` : ""}`) : ""}
      ${p.mentors || p.team ? App.panel(tid, "mentors", tab, p.mentors ? `<div class="grid c2">${p.mentors.map(m => { const s = m.student ? byId(S.students, m.student) : null; return `<article class="card student-card">${s ? App.avatar(s) : `<span class="avatar"><img src="${esc(P.photo)}" alt="" loading="lazy"></span>`}<div><h3>${s ? `<a href="#/students/${s.id}">${esc(m.name)}</a>` : `<a href="#/about">${esc(m.name)}</a>`}</h3><p class="meta">${esc(m.note)}</p></div></article>`; }).join("")}</div>` : `<ul class="ticks">${p.team.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`) : ""}
      ${p.contributions ? App.panel(tid, "students", tab, `<div class="grid c2">${p.contributions.map(([sid, what]) => { const s = byId(S.students, sid); return s && s.public !== false ? `<article class="card link-card student-card">${App.avatar(s)}<div><h3><a class="stretch" href="#/students/${s.id}">${esc(s.name)}</a></h3><p class="meta">${esc(s.university)}</p><p class="small" style="margin:0">Application: <strong>${esc(what)}</strong></p></div></article>` : ""; }).join("")}</div><p class="small muted">Contributions as documented in the CV. Posters, reports and code will be linked here when supplied and approved.</p>`) : ""}
      ${App.panel(tid, "links", tab, `<h3>Associated publications</h3>${pubs.length ? `<ul class="pub-list">${pubs.map(App.pubShort).join("")}</ul>` : `<p class="muted">No publications are linked to this project yet.</p>`}<h3 style="margin-top:1.5rem">Related computational demonstrations</h3>${apps.length ? `<div class="chips">${apps.map(a => App.appChip(a.id)).join("")}</div><p class="small muted" style="margin-top:.5rem">Lab demonstrations illustrate the mathematics involved; they are not the project's research software unless stated.</p>` : `<p class="muted">None linked.</p>`}${(p.students || []).length ? `<h3 style="margin-top:1.5rem">Students</h3><div class="chips">${p.students.map(App.studentChip).join("")}</div>` : ""}`)}
    </div></section>`;
    return { title: p.title, html, description: p.title + ", " + p.program,
      after: root => { const box = $("[data-tabs]", root); App.tabs(box, k => { const h = "#/projects/" + p.id + "/" + k; if (location.hash !== h) history.replaceState(null, "", h); App.typeset(box); }); } };
  });

  App.route("notfound", () => ({ title: "Page not found", html: `<section class="section container"><h1 tabindex="-1">Page not found</h1><p>The page you requested does not exist. Try the <a href="#/">home page</a> or use the search (press “/”).</p></section>` }));

  /* ------------------------------- boot ------------------------------ */
  App.boot = function () {
    buildNav(); initTheme(); initSearch();
    $("#footer-profiles").innerHTML = App.profileLinks();
    $("#year").textContent = new Date().getFullYear();
    window.addEventListener("hashchange", render);
    render();
  };
})();
