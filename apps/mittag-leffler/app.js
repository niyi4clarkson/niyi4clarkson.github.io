/* Application 1: Mittag-Leffler Function Explorer */
(function () {
  "use strict";
  const L = window.OSILab, h = L.h;
  L.register("mittag-leffler", {
    title: "Mittag-Leffler Function Explorer",
    subtitle: "Evaluate E\u2090,\u1D66(z) on a real interval, compare with the exponential and with rational approximations, and inspect the error.",
    badge: "Research-linked",
    build(root) {
      const S = { a: 0.8, b: 1, zmin: -10, zmax: 2, n: 400, exp: true, rpole: true, pade: true, m: 2, rdp: true };
      const ctrl = h("div", { class: "lab-controls" });
      const out = h("div", { class: "lab-output" });
      root.appendChild(h("div", { class: "lab-grid" }, [ctrl, out]));
      const fmt2 = v => v.toFixed(2);
      const sa = L.slider("α (order)", 0.05, 2, 0.01, S.a, v => { S.a = v; run(); }, fmt2);
      const sb = L.slider("β", 0.05, 3, 0.01, S.b, v => { S.b = v; run(); }, fmt2);
      const zmin = L.number("Argument z from", S.zmin, 0.5, v => { S.zmin = v; run(); });
      const zmax = L.number("to", S.zmax, 0.5, v => { S.zmax = v; run(); });
      const np = L.slider("Sample points", 50, 1000, 10, S.n, v => { S.n = v; run(); });
      const cE = L.check("Overlay exp(z)", S.exp, v => { S.exp = v; run(); });
      const cR = L.check("First-order real-pole approximant R\u2090,\u1D66 (2026)", S.rpole, v => { S.rpole = v; run(); });
      const cP = L.check("Local Padé [m/m] approximant", S.pade, v => { S.pade = v; run(); });
      const sm = L.slider("Padé degree m", 1, 6, 1, S.m, v => { S.m = v; run(); });
      const cD = L.check("RDP approximation of exp (α = β = 1 only)", S.rdp, v => { S.rdp = v; run(); });
      const presets = L.select("Presets", [["", "Choose a preset…"], ["exp", "α=1, β=1 (exponential)"], ["half", "α=0.5, β=1 (erfc relation)"], ["cos", "α=2, β=1 (cosine on z<0)"], ["relax", "α=0.6, β=1 (fractional relaxation)"], ["b2", "α=1, β=2: (eᶻ−1)/z"]], "", v => {
        const P = { exp: [1, 1, -8, 2], half: [0.5, 1, -10, 2], cos: [2, 1, -60, 0], relax: [0.6, 1, -20, 0], b2: [1, 2, -10, 3] }[v]; if (!P) return;
        [S.a, S.b, S.zmin, S.zmax] = P; sa.set(S.a); sb.set(S.b); zmin.set(S.zmin); zmax.set(S.zmax); run();
      });
      ctrl.append(presets, sa, sb, h("div", { class: "lab-row2" }, [zmin, zmax]), np, h("fieldset", { class: "lab-fs" }, [h("legend", {}, ["Comparisons"]), cE, cR, cP, sm, cD]),
        h("div", { class: "lab-actions" }, [L.button("Reset", reset, "ghost"), L.button("CSV", () => csv()), L.button("PNG", () => L.downloadSVGasPNG("mittag-leffler.png", p1.querySelector("svg"))), L.button("SVG", () => L.downloadSVG("mittag-leffler.svg", p1.querySelector("svg"))), L.button("Error PNG", () => L.downloadSVGasPNG("mittag-leffler-error.png", p2.querySelector("svg")))]));
      const info = h("div", { class: "lab-info", "aria-live": "polite" });
      const p1 = h("div", { class: "lab-plot" }), p2 = h("div", { class: "lab-plot" });
      out.append(info, p1, p2);
      let data = null;
      function reset() { Object.assign(S, { a: 0.8, b: 1, zmin: -10, zmax: 2, n: 400 }); sa.set(S.a); sb.set(S.b); zmin.set(S.zmin); zmax.set(S.zmax); np.set(S.n); run(); }
      function run() {
        info.innerHTML = "";
        if (!(S.zmax > S.zmin)) { info.appendChild(L.note("The upper end of the interval must exceed the lower end.", "warn")); return; }
        const a = S.a, b = S.b, n = S.n | 0;
        const z = [], E = [], err = [], ex = [], R = [], P = [], D = [];
        const methods = {}; let worstRel = 0, overflow = false;
        const c = []; for (let k = 0; k <= 2 * S.m; k++) c.push(L.rgamma(a * k + b));
        const pd = L.pade(c, S.m, S.m);
        const gb = L.gamma(b), gab = L.gamma(a + b);
        for (let i = 0; i < n; i++) {
          const x = S.zmin + (S.zmax - S.zmin) * i / (n - 1);
          const r = L.mittagLeffler(x, a, b);
          z.push(x); E.push(r.value); err.push(r.err);
          methods[r.method] = (methods[r.method] || 0) + 1;
          if (r.overflow || !isFinite(r.value)) overflow = true; else worstRel = Math.max(worstRel, r.err / Math.max(Math.abs(r.value), 1e-300));
          ex.push(Math.exp(x));
          R.push((1 / gb) / (1 - gb / gab * x));
          P.push(pd ? pd.eval(x) : NaN);
          D.push(x <= 0 ? 9 / (1 - x / 3) - 8 / (1 - x / 4) : NaN);
        }
        data = { z, E, err, ex, R, P, D };
        const series = [{ name: "E_{α,β}(z), α=" + a.toFixed(2) + ", β=" + b.toFixed(2), x: z, y: E, width: 2.6 }];
        const isExp = Math.abs(a - 1) < 1e-9 && Math.abs(b - 1) < 1e-9;
        if (S.exp) series.push({ name: "exp(z)", x: z, y: ex, dash: "6,4", color: "#888" });
        if (S.rpole) series.push({ name: "R_{α,β} real-pole (order 1)", x: z, y: R, color: L.palette[1] });
        if (S.pade && pd) series.push({ name: "Padé [" + S.m + "/" + S.m + "]", x: z, y: P, color: L.palette[2] });
        if (S.rdp && isExp) series.push({ name: "RDP r(−z) (z ≤ 0)", x: z, y: D, color: L.palette[3] });
        const finite = E.filter(isFinite); let lo = Math.min(...finite), hi = Math.max(...finite);
        const pad = (hi - lo) * 0.25 + 1e-9;
        L.linePlot(p1, { series, xlabel: "z", ylabel: "value", title: "Mittag-Leffler function and approximations", yMin: lo - pad, yMax: hi + pad });
        const es = [];
        if (S.rpole) es.push({ name: "|E − R_{α,β}|", x: z, y: E.map((v, i) => Math.abs(v - R[i]) || 1e-17), color: L.palette[1] });
        if (S.pade && pd) es.push({ name: "|E − Padé[" + S.m + "/" + S.m + "]|", x: z, y: E.map((v, i) => Math.abs(v - P[i]) || 1e-17), color: L.palette[2] });
        if (S.rdp && isExp) es.push({ name: "|e^z − r(−z)|", x: z, y: E.map((v, i) => Math.abs(v - D[i]) || 1e-17), color: L.palette[3] });
        if (S.exp && !isExp) es.push({ name: "|E − exp|", x: z, y: E.map((v, i) => Math.abs(v - ex[i]) || 1e-17), color: "#888", dash: "6,4" });
        es.push({ name: "estimated evaluation error", x: z, y: err.map(v => Math.max(v, 1e-17)), color: "#13294b", dash: "2,3", width: 1.5 });
        L.linePlot(p2, { series: es, xlabel: "z", ylabel: "absolute error", logY: true, title: "Absolute approximation error (log scale)" });
        // info
        const msgs = [];
        msgs.push("<b>Evaluation:</b> " + Object.keys(methods).map(k => k + " (" + methods[k] + " pts)").join("; ") + ". Largest estimated relative evaluation error: " + L.sci(worstRel) + ".");
        if (isExp) msgs.push("For α = β = 1, E<sub>1,1</sub>(z) = e<sup>z</sup> exactly.");
        if (Math.abs(a - 1) < 1e-9 && Math.abs(b - 2) < 1e-9) msgs.push("For α = 1, β = 2, E<sub>1,2</sub>(z) = (e<sup>z</sup> − 1)/z.");
        if (Math.abs(a - 2) < 1e-9 && Math.abs(b - 1) < 1e-9) msgs.push("For α = 2, β = 1, E<sub>2,1</sub>(−x²) = cos x.");
        info.appendChild(L.note(msgs.join("<br>")));
        const warns = [];
        if (overflow) warns.push("Some values overflow double precision (E grows like exp(z<sup>1/α</sup>) for z &gt; 0). Those points are omitted from the plot.");
        if (worstRel > 1e-8) warns.push("Estimated evaluation error exceeds 10<sup>−8</sup> relative at some points; treat those values with caution.");
        if (a < 0.15) warns.push("Very small α: evaluation remains stable, but approximations converge slowly and behaviour is close to a step-like profile.");
        if (S.rpole && b > 0 && gb < 1) warns.push("Γ(β) &lt; 1: the L-acceptability condition Γ(γ) ≥ 1 of the real-pole approximant is not met for this β.");
        const pole = gab / gb; if (S.rpole && pole > S.zmin && pole < S.zmax) warns.push("R<sub>α,β</sub> has its real pole at z = Γ(α+β)/Γ(β) ≈ " + pole.toFixed(3) + ", inside the interval. It is designed for z ≤ 0 (decaying solutions).");
        if (S.pade && pd) { const roots = L.polyRoots(pd.q).filter(r => Math.abs(r.im) < 1e-8 && r.re > S.zmin && r.re < S.zmax); if (roots.length) warns.push("The Padé denominator has real pole(s) in the interval at z ≈ " + roots.map(r => r.re.toFixed(3)).join(", ") + ". Local Padé approximants are accurate only near z = 0."); }
        if (warns.length) info.appendChild(L.note(warns.join("<br>"), "warn"));
      }
      function csv() {
        if (!data) return;
        const rows = data.z.map((x, i) => [x, data.E[i], data.err[i], data.ex[i], data.R[i], data.P[i], data.D[i]]);
        L.downloadCSV("mittag-leffler_a" + S.a + "_b" + S.b + ".csv", ["z", "E_alpha_beta", "est_abs_error", "exp_z", "R_realpole", "Pade_mm", "RDP_exp_approx"], rows);
      }
      run();
    },
    docs: {
      background: `<p>The two-parameter Mittag-Leffler function
      \\[E_{\\alpha,\\beta}(z)=\\sum_{k=0}^{\\infty}\\frac{z^k}{\\Gamma(\\alpha k+\\beta)},\\qquad \\alpha>0,\\ \\beta>0,\\]
      generalizes the exponential (\\(E_{1,1}(z)=e^z\\)). It is the solution operator of linear time-fractional equations: for a Caputo derivative of order \\(0<\\alpha<1\\), \\(D_t^{\\alpha}u=-\\lambda u\\), \\(u(0)=u_0\\) gives \\(u(t)=u_0E_{\\alpha,1}(-\\lambda t^{\\alpha})\\). Unlike the exponential, \\(E_{\\alpha,1}(-x)\\) decays only algebraically (\\(\\sim x^{-1}/\\Gamma(1-\\alpha)\\)) as \\(x\\to\\infty\\) for \\(0<\\alpha<1\\): this slow decay is the signature of memory.</p>
      <p>Special cases used as checks: \\(E_{1,2}(z)=(e^z-1)/z\\), \\(E_{2,1}(-x^2)=\\cos x\\), \\(E_{1/2,1}(-x)=e^{x^2}\\operatorname{erfc}(x)\\).</p>`,
      equations: `<p><b>Laplace transform pair.</b> \\[\\mathcal{L}\\{t^{\\beta-1}E_{\\alpha,\\beta}(\\lambda t^{\\alpha})\\}(s)=\\frac{s^{\\alpha-\\beta}}{s^{\\alpha}-\\lambda},\\qquad \\Re s>|\\lambda|^{1/\\alpha}.\\]</p>
      <p><b>First-order real-pole approximant</b> (Wickramasinghe &amp; Iyiola, <i>Axioms</i> 15(4), 288, 2026):
      \\[R_{\\alpha,\\beta}(z)=\\frac{1}{\\Gamma(\\beta)}\\left(1-\\frac{\\Gamma(\\beta)}{\\Gamma(\\alpha+\\beta)}z\\right)^{-1},\\]
      which matches the first two Taylor coefficients (local error \\(O(z^2)\\)); L-acceptability holds when \\(\\Gamma(\\beta)\\ge1\\).</p>
      <p><b>Local Padé approximant</b> \\([m/m]\\): the rational function \\(p_m/q_m\\) whose Taylor expansion agrees with \\(E_{\\alpha,\\beta}\\) through \\(z^{2m}\\), computed from the coefficients \\(1/\\Gamma(\\alpha k+\\beta)\\). This is a generic textbook construction included for comparison; it is not a method from the author's publications.</p>
      <p><b>RDP approximation of the exponential</b> (used in exponential time differencing): \\(r(z)=\\frac{9}{1+z/3}-\\frac{8}{1+z/4}\\approx e^{-z}\\), so \\(e^{z}\\approx r(-z)\\) for \\(z\\le0\\).</p>`,
      method: `<p><b>Taylor series</b> with compensated (Kahan) summation is used for positive arguments (all terms positive, so no cancellation) and for small negative arguments when the cancellation estimate \\(\\varepsilon\\sum_k|t_k|\\) is below \\(10^{-13}\\) relative. Terms are formed in logarithmic form via \\(\\log\\Gamma\\) to avoid overflow.</p>
      <p><b>Numerical Laplace inversion</b> is used otherwise. With \\(t=1\\), \\(E_{\\alpha,\\beta}(z)=\\frac{1}{2\\pi i}\\int_{\\mathcal C}e^{s}\\frac{s^{\\alpha-\\beta}}{s^{\\alpha}-z}\\,ds\\) is evaluated on the parabolic contour \\(s(u)=\\mu(1+iu)^2\\) with the trapezoidal rule (\\(N=32\\), \\(h=3/N\\), \\(\\mu=\\pi N/12\\); Weideman &amp; Trefethen 2007). Poles \\(s^*\\) of \\(s^{\\alpha}=z\\) on the principal sheet that lie to the right of the contour contribute residues \\(\\frac1\\alpha e^{s^*}(s^*)^{1-\\beta}\\) (as in Garrappa 2015). \\(\\mu\\) is adjusted when a pole lies close to the contour.</p>
      <p><b>Verification</b> (run during development): agreement to about \\(10^{-12}\\) with \\(\\cos x\\) (\\(\\alpha=2\\)), \\((1-e^{-x})/x\\), \\(\\sin x/x\\) and \\(e^{x^2}\\operatorname{erfc}(x)\\) for \\(x\\) up to 80, and with the series wherever the series is well conditioned.</p>`,
      implementation: `<p>Functions: <code>OSILab.mittagLeffler(z, α, β)</code> returns <code>{value, err, method}</code>; <code>OSILab.mlSeries</code>, <code>OSILab.mlContour</code>, <code>OSILab.pade(coeffs, m, n)</code>, <code>OSILab.rgamma</code> (Lanczos approximation with reflection). Plots are generated as SVG (exportable as SVG or PNG); data are exported as CSV including the error estimate.</p>`,
      limitations: `<ul><li>Real arguments only; \\(0<\\alpha\\le2\\), \\(\\beta>0\\) in the interface (the core accepts \\(\\alpha\\le2.5\\)).</li>
      <li>Double-precision arithmetic: absolute accuracy about \\(10^{-12}\\) for the contour method; relative accuracy degrades where \\(|E|\\) is much smaller than this.</li>
      <li>For large positive \\(z\\), values overflow once \\(z^{1/\\alpha}\\gtrsim 700\\).</li>
      <li>The first-order approximant and the local Padé approximants are intended for small \\(|z|\\) or for \\(z\\le0\\); they are shown to illustrate approximation error, not as general-purpose evaluators.</li></ul>`,
      references: ["R. Gorenflo, A.A. Kilbas, F. Mainardi, S.V. Rogosin, <i>Mittag-Leffler Functions, Related Topics and Applications</i>, Springer, 2014/2020.", "R. Garrappa, Numerical evaluation of two and three parameter Mittag-Leffler functions, <i>SIAM J. Numer. Anal.</i> 53 (2015) 1350–1369.", "J.A.C. Weideman, L.N. Trefethen, Parabolic and hyperbolic contours for computing the Bromwich integral, <i>Math. Comp.</i> 76 (2007) 1341–1356.", "M.U. Wickramasinghe, O.S. Iyiola, A novel generalized time-stepping scheme for time-fractional reaction-diffusion models using a new rational function approximation of Mittag-Leffler functions, <i>Axioms</i> 15(4), 288 (2026).", "O.S. Iyiola, E.O. Asante-Asamani, B.A. Wade, A real distinct poles rational approximation of generalized Mittag-Leffler functions and their inverses: applications to fractional calculus, <i>J. Comput. Appl. Math.</i> 330 (2018) 307–317."]
    }
  });
})();
