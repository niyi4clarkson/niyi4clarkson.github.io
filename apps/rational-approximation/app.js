/* Application 8: Special Functions and Rational Approximation Laboratory
   Designed to be extended by student projects (e.g., Yale SUMRY 2027).
   To add a function: add an entry to FUNCS with
     - params: [{key,label,min,max,step,value}]
     - ref(x, P): reference value (with error estimate) at the evaluation point
     - taylor(P, K): first K Taylor coefficients in the approximation variable w
     - w(x, P): map from plotted variable x to approximation variable w
     - pre(x, P): multiplicative prefactor (default 1)
   To add an approximation: add to SPECIAL with applies(fnKey,P) and make(P) -> {eval(w), q (denominator coeffs)} */
(function () {
  "use strict";
  const L = window.OSILab, h = L.h;
  const FUNCS = {
    exp: { name: "Exponential  e^{−x}", params: [], xlabel: "x", range: [0, 20],
      ref: (x) => ({ value: Math.exp(-x), err: 1e-16 * Math.exp(-x), method: "Math.exp" }),
      taylor: (P, K) => { const c = [1]; for (let k = 1; k < K; k++) c.push(c[k - 1] / k); return c; }, w: x => -x },
    ml: { name: "Mittag-Leffler  E_{α,β}(−x)", params: [{ key: "a", label: "α", min: 0.1, max: 1, step: 0.01, value: 0.7 }, { key: "b", label: "β", min: 0.2, max: 2.5, step: 0.01, value: 1 }], xlabel: "x", range: [0, 20],
      ref: (x, P) => L.mittagLeffler(-x, P.a, P.b), taylor: (P, K) => Array.from({ length: K }, (_, k) => L.rgamma(P.a * k + P.b)), w: x => -x },
    wright: { name: "Wright  W_{λ,μ}(−x)", params: [{ key: "lam", label: "λ", min: -0.9, max: 1, step: 0.01, value: -0.5 }, { key: "mu", label: "μ", min: 0.1, max: 2, step: 0.01, value: 0.5 }], xlabel: "x", range: [0, 6],
      ref: (x, P) => L.wright(-x, P.lam, P.mu), taylor: (P, K) => { const c = []; let f = 1; for (let k = 0; k < K; k++) { if (k) f *= k; c.push(L.rgamma(P.lam * k + P.mu) / f); } return c; }, w: x => -x },
    mr: { name: "Miller–Ross  E_t(ν, a)", params: [{ key: "nu", label: "ν", min: -0.9, max: 2, step: 0.01, value: 0.5 }, { key: "aa", label: "a", min: -3, max: 1, step: 0.05, value: -1 }], xlabel: "t", range: [0.01, 6],
      ref: (t, P) => L.millerRoss(t, P.nu, P.aa), taylor: (P, K) => Array.from({ length: K }, (_, k) => L.rgamma(P.nu + k + 1)), w: (t, P) => P.aa * t, pre: (t, P) => Math.pow(t, P.nu) }
  };
  const SPECIAL = [
    { key: "be", name: "Backward Euler 1/(1−w)", applies: f => f === "exp", make: () => ({ eval: w => 1 / (1 - w), q: [1, -1] }) },
    { key: "cn", name: "Crank–Nicolson (1+w/2)/(1−w/2)", applies: f => f === "exp", make: () => ({ eval: w => (1 + w / 2) / (1 - w / 2), q: [1, -0.5] }) },
    { key: "rdp", name: "RDP: 9/(1−w/3) − 8/(1−w/4)", applies: f => f === "exp", make: () => ({ eval: w => 9 / (1 - w / 3) - 8 / (1 - w / 4), q: [1, -7 / 12, 1 / 12] }) },
    { key: "rpole", name: "Real-pole R_{α,β} (order 1, 2026)", applies: f => f === "ml", make: P => { const gb = L.gamma(P.b), gab = L.gamma(P.a + P.b); return { eval: w => (1 / gb) / (1 - gb / gab * w), q: [1, -gb / gab] }; } }
  ];
  L.register("rational-approximation", {
    title: "Special Functions and Rational Approximation Laboratory",
    subtitle: "Exponential, Mittag-Leffler, Wright and Miller–Ross functions: verified evaluation, rational approximants, pole structure, error analysis and benchmarking.",
    badge: "Supports Yale SUMRY 2027",
    build(root) {
      const S = { fn: "ml", P: {}, x0: 0, x1: 20, n: 300, m: 2, nn: 2, pade: true, special: {} };
      Object.keys(FUNCS).forEach(k => FUNCS[k].params.forEach(p => S.P[p.key] = p.value));
      SPECIAL.forEach(s => S.special[s.key] = true);
      const ctrl = h("div", { class: "lab-controls" }), out = h("div", { class: "lab-output" });
      root.appendChild(h("div", { class: "lab-grid" }, [ctrl, out]));
      const paramBox = h("div"), specBox = h("fieldset", { class: "lab-fs" });
      const sf = L.select("Function", Object.keys(FUNCS).map(k => [k, FUNCS[k].name]), S.fn, v => { S.fn = v; S.x0 = FUNCS[v].range[0]; S.x1 = FUNCS[v].range[1]; sx0.set(S.x0); sx1.set(S.x1); buildParams(); run(); });
      const sx0 = L.number("Interval from", S.x0, 0.5, v => { S.x0 = v; run(); }), sx1 = L.number("to", S.x1, 0.5, v => { S.x1 = v; run(); });
      const sm = L.slider("Padé numerator degree m", 0, 6, 1, S.m, v => { S.m = v; run(); }), sn = L.slider("Padé denominator degree n", 0, 6, 1, S.nn, v => { S.nn = v; run(); });
      const cp = L.check("Show Padé [m/n] at w = 0", true, v => { S.pade = v; run(); });
      ctrl.append(sf, paramBox, h("div", { class: "lab-row2" }, [sx0, sx1]), cp, sm, sn, specBox, h("div", { class: "lab-actions" }, [L.button("Benchmark", bench), L.button("Reset", () => { S.m = 2; S.nn = 2; sm.set(2); sn.set(2); Object.keys(FUNCS).forEach(k => FUNCS[k].params.forEach(p => S.P[p.key] = p.value)); buildParams(); run(); }, "ghost"), L.button("CSV", csv), L.button("PNG", () => L.downloadSVGasPNG("rational-approx.png", p1.querySelector("svg"))), L.button("SVG", () => L.downloadSVG("rational-approx.svg", p1.querySelector("svg"))), L.button("Error SVG", () => L.downloadSVG("rational-approx-error.svg", p2.querySelector("svg")))]));
      const info = h("div", { class: "lab-info" }), p1 = h("div", { class: "lab-plot" }), p2 = h("div", { class: "lab-plot" }), p3 = h("div", { class: "lab-two" }), bt = h("div", { class: "lab-table-wrap" });
      out.append(info, p1, p2, p3, bt);
      function buildParams() {
        paramBox.innerHTML = ""; FUNCS[S.fn].params.forEach(p => paramBox.appendChild(L.slider(p.label, p.min, p.max, p.step, S.P[p.key], v => { S.P[p.key] = v; run(); }, v => v.toFixed(2))));
        specBox.innerHTML = ""; specBox.appendChild(h("legend", {}, ["Named approximations"]));
        const sp = SPECIAL.filter(s => s.applies(S.fn)); if (!sp.length) specBox.appendChild(h("p", { class: "lab-small" }, ["None registered for this function yet (a place for new student work)."]));
        sp.forEach(s => specBox.appendChild(L.check(s.name, S.special[s.key], v => { S.special[s.key] = v; run(); })));
      }
      let data = null;
      function approximants() {
        const F = FUNCS[S.fn], list = [];
        if (S.pade) { const c = F.taylor(S.P, S.m + S.nn + 1); const pd = L.pade(c, S.m, S.nn); if (pd) list.push({ name: "Padé [" + S.m + "/" + S.nn + "]", eval: pd.eval, q: pd.q, p: pd.p }); }
        SPECIAL.filter(s => s.applies(S.fn) && S.special[s.key]).forEach(s => { const r = s.make(S.P); list.push({ name: s.name, eval: r.eval, q: r.q }); });
        return list;
      }
      function run() {
        const F = FUNCS[S.fn]; info.innerHTML = "";
        if (!(S.x1 > S.x0)) { info.appendChild(L.note("The interval end must exceed its start.", "warn")); return; }
        const xs = [], ref = [], est = [], A = approximants(); const vals = A.map(() => []); let worst = 0;
        for (let i = 0; i < S.n; i++) {
          const x = S.x0 + (S.x1 - S.x0) * i / (S.n - 1), r = F.ref(x, S.P), pre = F.pre ? F.pre(x, S.P) : 1, w = F.w(x, S.P);
          xs.push(x); ref.push(r.value); est.push(r.err); worst = Math.max(worst, r.err / Math.max(Math.abs(r.value), 1e-300));
          A.forEach((a, j) => vals[j].push(pre * a.eval(w)));
        }
        data = { xs, ref, est, A, vals };
        const fin = ref.filter(isFinite), lo = Math.min(...fin), hi = Math.max(...fin), pad = (hi - lo) * 0.3 + 1e-9;
        L.linePlot(p1, { series: [{ name: "reference", x: xs, y: ref, width: 2.8 }].concat(A.map((a, j) => ({ name: a.name, x: xs, y: vals[j], color: L.palette[(j + 1) % 8], dash: j % 2 ? "6,4" : "none" }))), xlabel: F.xlabel, ylabel: "value", title: F.name.replace(/\s+/g, " "), yMin: lo - pad, yMax: hi + pad });
        L.linePlot(p2, { series: A.map((a, j) => ({ name: "|ref − " + a.name + "|", x: xs, y: vals[j].map((v, i) => Math.max(Math.abs(v - ref[i]), 1e-17)), color: L.palette[(j + 1) % 8] })).concat([{ name: "reference error estimate", x: xs, y: est.map(e => Math.max(e, 1e-17)), color: "#13294b", dash: "2,3", width: 1.4 }]), logY: true, xlabel: F.xlabel, ylabel: "absolute error", title: "Absolute error (log scale)" });
        // poles
        const pts = [], rows = [];
        A.forEach((a, j) => { const roots = L.polyRoots(a.q); roots.forEach(r => pts.push({ j, r })); const wmin = Math.min(F.w(S.x0, S.P), F.w(S.x1, S.P)), wmax = Math.max(F.w(S.x0, S.P), F.w(S.x1, S.P)); const bad = roots.filter(r => Math.abs(r.im) < 1e-9 && r.re >= wmin && r.re <= wmax);
          const lim = Math.abs(a.eval(-1e8)); rows.push("<tr><td>" + a.name + "</td><td>" + (roots.length ? roots.map(r => Lfmt(r)).join(", ") : "none") + "</td><td>" + (bad.length ? "<span class='lab-bad'>yes</span>" : "no") + "</td><td>" + L.sci(lim) + "</td></tr>"); });
        const polePlot = h("div", { class: "lab-plot" });
        L.linePlot(polePlot, { series: A.map((a, j) => { const ps = pts.filter(p => p.j === j); return { name: a.name, x: ps.map(p => p.r.re), y: ps.map(p => p.r.im), points: true, r: 4.5, color: L.palette[(j + 1) % 8] }; }), xlabel: "Re w", ylabel: "Im w", title: "Poles in the approximation variable w", height: 280 });
        p3.innerHTML = ""; p3.append(polePlot, h("div", { class: "lab-table-wrap", html: "<table class='lab-table'><caption>Pole structure and stability indicators</caption><thead><tr><th>Approximation</th><th>Poles (w)</th><th>Pole on sampled interval?</th><th>|R(w)| as w → −∞</th></tr></thead><tbody>" + rows.join("") + "</tbody></table><p class='lab-small'>For decaying problems (w ≤ 0) poles should lie off the negative real axis; a limit of 0 as w → −∞ corresponds to L-stability-type damping, while a limit of 1 (e.g., Crank–Nicolson) does not damp stiff components.</p>" }));
        info.appendChild(L.note("Reference evaluation: " + F.ref(S.x0 + (S.x1 - S.x0) / 2, S.P).method + ". Largest estimated relative reference error on the interval: " + L.sci(worst) + "."));
        if (worst > 1e-8) info.appendChild(L.note("The reference value is unreliable at some points (series cancellation). For Wright functions use smaller intervals; results there should not be used to judge approximations.", "warn"));
      }
      function Lfmt(r) { return Math.abs(r.im) < 1e-10 ? L.sci(r.re) : L.sci(r.re) + (r.im < 0 ? " − " : " + ") + L.sci(Math.abs(r.im)) + "i"; }
      function bench() {
        const F = FUNCS[S.fn], A = approximants(), M = 20000, xs = Array.from({ length: M }, (_, i) => S.x0 + (S.x1 - S.x0) * (i + 0.5) / M);
        const time = fn => { const t0 = performance.now(); let s = 0; for (let i = 0; i < M; i++) s += fn(xs[i]); return [(performance.now() - t0) / M * 1e3, s]; };
        const rowsB = [["Reference evaluator", time(x => F.ref(x, S.P).value)[0], "—"]];
        A.forEach(a => { const tm = time(x => (F.pre ? F.pre(x, S.P) : 1) * a.eval(F.w(x, S.P)))[0]; let me = 0; for (let i = 0; i < M; i += 50) { const r = F.ref(xs[i], S.P).value, v = (F.pre ? F.pre(xs[i], S.P) : 1) * a.eval(F.w(xs[i], S.P)); me = Math.max(me, Math.abs(r - v)); } rowsB.push([a.name, tm, L.sci(me)]); });
        bt.innerHTML = "<table class='lab-table'><caption>Benchmark: " + M.toLocaleString() + " evaluations on the interval (browser timings vary)</caption><thead><tr><th>Method</th><th>µs per evaluation</th><th>max abs. error (sampled)</th></tr></thead><tbody>" + rowsB.map(r => "<tr><td>" + r[0] + "</td><td>" + r[1].toFixed(3) + "</td><td>" + r[2] + "</td></tr>").join("") + "</tbody></table>";
      }
      function csv() { if (!data) return; L.downloadCSV("rational-approx_" + S.fn + ".csv", ["x", "reference", "ref_err_est"].concat(data.A.map(a => a.name)), data.xs.map((x, i) => [x, data.ref[i], data.est[i]].concat(data.vals.map(v => v[i])))); }
      buildParams(); run();
    },
    docs: {
      background: `<p>Special functions of fractional calculus generalize the exponential:</p>
      <ul><li>Mittag-Leffler: \\(E_{\\alpha,\\beta}(z)=\\sum_{k\\ge0}\\frac{z^k}{\\Gamma(\\alpha k+\\beta)}\\).</li>
      <li>Wright: \\(W_{\\lambda,\\mu}(z)=\\sum_{k\\ge0}\\frac{z^k}{k!\\,\\Gamma(\\lambda k+\\mu)}\\), \\(\\lambda>-1\\); e.g. \\(W_{-1/2,1/2}(-x)=\\frac{1}{\\sqrt\\pi}e^{-x^2/4}\\) (the fundamental solution kernel of diffusion).</li>
      <li>Miller–Ross: \\(E_t(\\nu,a)=t^{\\nu}\\sum_{k\\ge0}\\frac{(at)^k}{\\Gamma(\\nu+k+1)}=t^{\\nu}E_{1,\\nu+1}(at)\\), the fractional integral of an exponential.</li></ul>
      <p>Rational approximations \\(R=p/q\\) are central to time stepping: applied to a matrix argument, a rational function with real distinct poles reduces to independent shifted linear solves. This laboratory is designed to support undergraduate projects such as the Yale SUMRY 2027 project on higher-order rational approximations of special functions.</p>`,
      equations: `<p><b>Padé approximant</b> \\([m/n]\\) at \\(w=0\\): \\(p_m(w)/q_n(w)\\) with \\(q_n(0)=1\\) and \\(f(w)q_n(w)-p_m(w)=O(w^{m+n+1})\\). The denominator solves the Toeplitz system \\(\\sum_{j=1}^{n}q_jc_{m+i-j}=-c_{m+i}\\) (\\(i=1,\\dots,n\\)).</p>
      <p><b>Exponential (\\(w=-x\\))</b>: backward Euler \\(1/(1-w)\\) (L-stable, order 1), Crank–Nicolson \\((1+w/2)/(1-w/2)\\) (A-stable, order 2, \\(|R|\\to1\\)), and the real-distinct-pole approximation \\(9/(1-w/3)-8/(1-w/4)\\) (order 2, L-stable) used in ETD-RDP schemes.</p>
      <p><b>Mittag-Leffler</b>: first-order real-pole approximant \\(R_{\\alpha,\\beta}(w)=\\frac{1}{\\Gamma(\\beta)}\\big(1-\\frac{\\Gamma(\\beta)}{\\Gamma(\\alpha+\\beta)}w\\big)^{-1}\\) (Wickramasinghe &amp; Iyiola 2026).</p>`,
      method: `<p>Reference values: exponential via <code>Math.exp</code>; Mittag-Leffler via series/Laplace-inversion (see the Mittag-Leffler Explorer, verified against closed forms); Wright via compensated Taylor series with a cancellation-based error estimate (verified against \\(W_{0,1}(z)=e^z\\) and \\(W_{-1/2,1/2}(-x)=e^{-x^2/4}/\\sqrt\\pi\\)); Miller–Ross via its Mittag-Leffler representation. Padé coefficients are obtained by Gaussian elimination with partial pivoting; poles by the Durand–Kerner iteration. Benchmarks time repeated evaluations in the browser.</p>`,
      implementation: `<p>The source file documents how to register a new function (Taylor coefficients, reference evaluator, variable map) or a new named approximation (evaluator and denominator coefficients). New approximations automatically appear in the plots, error analysis, pole table and benchmark.</p>`,
      limitations: `<ul><li>Real arguments; double precision. High-degree Padé systems become ill-conditioned (degrees are capped at 6).</li><li>Wright-function references use series and lose accuracy for large \\(|z|\\) (flagged automatically).</li><li>Padé approximants at 0 are local; they are not the global or L-acceptable approximants of the research literature, and may have poles on the sampled interval (flagged).</li><li>Higher-order real-pole approximants of Mittag-Leffler functions are the subject of ongoing research and are not yet included.</li></ul>`,
      references: ["G.A. Baker, P. Graves-Morris, <i>Padé Approximants</i>, 2nd ed., Cambridge, 1996.", "L.N. Trefethen, <i>Approximation Theory and Approximation Practice</i>, SIAM, 2019.", "F. Mainardi, <i>Fractional Calculus and Waves in Linear Viscoelasticity</i>, Imperial College Press, 2010 (Wright and Mittag-Leffler functions).", "K.S. Miller, B. Ross, <i>An Introduction to the Fractional Calculus and Fractional Differential Equations</i>, Wiley, 1993.", "O.S. Iyiola, E.O. Asante-Asamani, B.A. Wade, <i>J. Comput. Appl. Math.</i> 330 (2018) 307–317; M.U. Wickramasinghe, O.S. Iyiola, <i>Axioms</i> 15(4) 288 (2026)."]
    }
  });
})();
