/* Application 4: Fractional Differential Equation Explorer (L1 scheme) */
(function () {
  "use strict";
  const L = window.OSILab, h = L.h;
  L.register("fractional-models", {
    title: "Fractional Differential Equation Explorer",
    subtitle: "Fractional relaxation and growth with a Caputo derivative: memory, slow decay, and a documented L1 finite-difference scheme.",
    badge: "Educational",
    build(root) {
      const S = { model: "relax", alpha: 0.6, lam: 1, f: 0.5, r: 1, K: 1, y0: 1, T: 10, n: 400 };
      const ctrl = h("div", { class: "lab-controls" }), out = h("div", { class: "lab-output" });
      root.appendChild(h("div", { class: "lab-grid" }, [ctrl, out]));
      const f2 = v => v.toFixed(2);
      const sm = L.select("Model", [["relax", "Fractional relaxation  D^α y = −λy"], ["forced", "Relaxation with input  D^α y = −λy + f"], ["logistic", "Fractional logistic growth  D^α y = r y(1 − y/K)"]], S.model, v => { S.model = v; vis(); run(); });
      const sa = L.slider("Fractional order α", 0.05, 1, 0.01, S.alpha, v => { S.alpha = v; run(); }, f2);
      const sl = L.slider("Rate λ", 0.05, 5, 0.05, S.lam, v => { S.lam = v; run(); }, f2);
      const sf = L.slider("Input f", -2, 2, 0.05, S.f, v => { S.f = v; run(); }, f2);
      const sr = L.slider("Growth rate r", 0.05, 3, 0.05, S.r, v => { S.r = v; run(); }, f2);
      const sK = L.slider("Carrying capacity K", 0.2, 5, 0.1, S.K, v => { S.K = v; run(); }, f2);
      const sy = L.slider("Initial value y(0)", -2, 3, 0.05, S.y0, v => { S.y0 = v; run(); }, f2);
      const sT = L.slider("Final time T", 1, 50, 1, S.T, v => { S.T = v; run(); });
      const sn = L.slider("Time steps N (Δt = T/N)", 20, 3000, 10, S.n, v => { S.n = v; run(); });
      ctrl.append(sm, sa, sl, sf, sr, sK, sy, sT, sn, h("div", { class: "lab-actions" }, [L.button("Convergence study", conv), L.button("Reset", reset, "ghost"), L.button("CSV", csv), L.button("PNG", () => L.downloadSVGasPNG("fractional-solution.png", p1.querySelector("svg"))), L.button("SVG", () => L.downloadSVG("fractional-solution.svg", p1.querySelector("svg")))]));
      function vis() { sl.hidden = S.model === "logistic"; sf.hidden = S.model !== "forced"; sr.hidden = sK.hidden = S.model !== "logistic"; }
      const info = h("div", { class: "lab-info" }), p1 = h("div", { class: "lab-plot" }), p2 = h("div", { class: "lab-plot" }), p3 = h("div", { class: "lab-plot" }), cv = h("div", { class: "lab-table-wrap" });
      out.append(info, p1, p2, p3, cv);
      let D = null;
      function reset() { Object.assign(S, { model: "relax", alpha: 0.6, lam: 1, f: 0.5, r: 1, K: 1, y0: 1, T: 10, n: 400 }); [sm, sa, sl, sf, sr, sK, sy, sT, sn].forEach((c, i) => c.set([S.model, S.alpha, S.lam, S.f, S.r, S.K, S.y0, S.T, S.n][i])); vis(); cv.innerHTML = ""; run(); }
      function g(y) { return S.model === "logistic" ? S.r * y * (1 - y / S.K) : -S.lam * y + (S.model === "forced" ? S.f : 0); }
      function dg(y) { return S.model === "logistic" ? S.r * (1 - 2 * y / S.K) : -S.lam; }
      function solveL1(alpha, n) {
        const T = S.T, dt = T / n, c = Math.pow(dt, -alpha) / L.gamma(2 - alpha);
        const b = new Float64Array(n + 1); for (let j = 0; j <= n; j++) b[j] = Math.pow(j + 1, 1 - alpha) - Math.pow(j, 1 - alpha);
        const y = new Float64Array(n + 1), t = new Float64Array(n + 1); y[0] = S.y0;
        for (let k = 1; k <= n; k++) {
          t[k] = k * dt; let hist = 0;
          for (let j = 1; j < k; j++) hist += b[j] * (y[k - j] - y[k - j - 1]);
          // solve c(y - y_{k-1}) + c*hist = g(y) by Newton (exact in one step for linear g)
          let yk = y[k - 1];
          for (let it = 0; it < 30; it++) { const F = c * (yk - y[k - 1]) + c * hist - g(yk), J = c - dg(yk); const d = F / J; yk -= d; if (Math.abs(d) < 1e-14 * (1 + Math.abs(yk))) break; }
          y[k] = yk;
        }
        return { t, y, b };
      }
      function exact(tt, alpha) {
        if (S.model === "logistic") return NaN;
        const ys = S.model === "forced" ? S.f / S.lam : 0;
        return ys + (S.y0 - ys) * L.mittagLeffler(-S.lam * Math.pow(tt, alpha), alpha, 1).value;
      }
      function integer(tt) {
        if (S.model === "logistic") { if (S.y0 === 0) return 0; return S.K / (1 + (S.K / S.y0 - 1) * Math.exp(-S.r * tt)); }
        const ys = S.model === "forced" ? S.f / S.lam : 0; return ys + (S.y0 - ys) * Math.exp(-S.lam * tt);
      }
      function run() {
        const t0 = performance.now();
        const n = S.n | 0, R = solveL1(S.alpha, n);
        const ex = Array.from(R.t, tt => exact(tt, S.alpha)), io = Array.from(R.t, integer);
        D = { t: Array.from(R.t), y: Array.from(R.y), ex, io };
        const ms = performance.now() - t0;
        const series = [{ name: "L1 numerical, α = " + S.alpha.toFixed(2), x: D.t, y: D.y, width: 2.6 }];
        if (S.model !== "logistic") series.push({ name: "exact: Mittag-Leffler form", x: D.t, y: ex, dash: "6,4", color: L.palette[1] });
        series.push({ name: "integer order (α = 1), exact", x: D.t, y: io, color: L.palette[2], dash: "2,3" });
        L.linePlot(p1, { series, xlabel: "t", ylabel: "y(t)", title: "Fractional versus integer-order dynamics" });
        if (S.model !== "logistic") {
          L.linePlot(p2, { series: [{ name: "|numerical − exact|", x: D.t.slice(1), y: D.y.slice(1).map((v, i) => Math.max(Math.abs(v - ex[i + 1]), 1e-17)) }], xlabel: "t", ylabel: "absolute error", logY: true, title: "Pointwise error of the L1 scheme", height: 250 });
        } else p2.innerHTML = "<p class='lab-small'>No closed-form solution is available for the fractional logistic equation, so no error curve is shown. Use the convergence study (self-convergence) to assess accuracy.</p>";
        const bj = Array.from(R.b).slice(0, Math.min(n, 400)); const jj = bj.map((_, j) => j + 1);
        L.linePlot(p3, { series: [{ name: "memory weight b_j", x: jj, y: bj, points: bj.length < 60 }], xlabel: "lag j (steps into the past)", ylabel: "b_j", logX: true, logY: true, title: "Memory weights b_j = (j+1)^{1−α} − j^{1−α} ~ (1−α) j^{−α}", height: 250 });
        const ys = S.model === "forced" ? S.f / S.lam : 0;
        info.innerHTML = ""; info.appendChild(L.note("Δt = " + L.sci(S.T / n) + ", " + n + " steps, computed in " + ms.toFixed(1) + " ms (cost grows like N² because every step sums over the whole history)." +
          (S.model !== "logistic" ? "<br>At t = T: numerical " + L.sci(D.y[n]) + ", exact " + L.sci(ex[n]) + ", integer-order " + L.sci(io[n]) + (S.model === "forced" ? "; equilibrium f/λ = " + L.sci(ys) : "") + "." : "")));
        if (S.alpha < 0.3 && n < 1000) info.appendChild(L.note("For small α the solution has a strong initial singularity; the L1 scheme on a uniform mesh converges slowly near t = 0. Increase N or see the limitations tab.", "warn"));
      }
      function conv() {
        const ns = [], errs = [];
        const N0 = 25; const rowsH = [];
        let refY = null, refN = 0;
        if (S.model === "logistic") { refN = 6400; refY = solveL1(S.alpha, refN).y; }
        for (let k = 0; k < 6; k++) {
          const n = N0 * Math.pow(2, k), R = solveL1(S.alpha, n);
          let e = 0;
          for (let i = 1; i <= n; i++) { const ref = S.model === "logistic" ? refY[i * (refN / n)] : exact(R.t[i], S.alpha); e = Math.max(e, Math.abs(R.y[i] - ref)); }
          ns.push(n); errs.push(e);
          rowsH.push("<tr><td>" + n + "</td><td>" + L.sci(S.T / n) + "</td><td>" + L.sci(e) + "</td><td>" + (k ? (Math.log2(errs[k - 1] / e)).toFixed(2) : "–") + "</td></tr>");
        }
        cv.innerHTML = "<table class='lab-table'><caption>Convergence study: maximum error over [0, T] (" + (S.model === "logistic" ? "against a reference solution with N = 6400" : "against the exact Mittag-Leffler solution") + ")</caption><thead><tr><th>N</th><th>Δt</th><th>max error</th><th>observed order</th></tr></thead><tbody>" + rowsH.join("") + "</tbody></table><p class='lab-small'>For smooth solutions the L1 scheme has order 2 − α; for these problems the solution behaves like t<sup>α</sup> near 0, so on a uniform mesh the maximum error typically decays at a reduced rate (close to α), as observed here.</p>";
      }
      function csv() { if (!D) return; L.downloadCSV("fractional_" + S.model + "_alpha" + S.alpha + ".csv", ["t", "y_L1", "y_exact_ML", "y_integer_order"], D.t.map((t, i) => [t, D.y[i], D.ex[i], D.io[i]])); }
      vis(); { const _run = run; let tmr = null; run = () => { clearTimeout(tmr); tmr = setTimeout(_run, 90); }; _run(); }
    },
    docs: {
      background: `<p>A fractional derivative of order \\(0<\\alpha<1\\) weights the entire history of a function. The Caputo derivative is
      \\[{}^{C}\\!D_t^{\\alpha}y(t)=\\frac{1}{\\Gamma(1-\\alpha)}\\int_0^t (t-s)^{-\\alpha}\\,y'(s)\\,ds.\\]
      Because the kernel \\((t-s)^{-\\alpha}\\) decays slowly, the past keeps influencing the present: this is the <b>memory effect</b>. In relaxation, memory produces an initially fast but ultimately slow, algebraic (heavy-tailed) decay \\(\\sim t^{-\\alpha}/\\Gamma(1-\\alpha)\\) instead of exponential decay, matching anomalous relaxation and transport observed in viscoelastic materials, biological tissue and porous media.</p>`,
      equations: `<ul><li>Relaxation: \\(D^{\\alpha}y=-\\lambda y\\), \\(y(t)=y_0E_{\\alpha}(-\\lambda t^{\\alpha})\\).</li>
      <li>With constant input: \\(D^{\\alpha}y=-\\lambda y+f\\), \\(y(t)=\\tfrac{f}{\\lambda}+\\big(y_0-\\tfrac f\\lambda\\big)E_{\\alpha}(-\\lambda t^{\\alpha})\\).</li>
      <li>Logistic growth: \\(D^{\\alpha}y=ry(1-y/K)\\) (no closed form; compared with the integer-order logistic curve).</li></ul>
      <p>As \\(\\alpha\\to1\\) these reduce to the classical ODEs with exponential/logistic solutions.</p>`,
      method: `<p><b>L1 scheme</b> on a uniform mesh \\(t_k=k\\Delta t\\): approximating \\(y\\) piecewise linearly in the Caputo integral gives
      \\[D^{\\alpha}y(t_k)\\approx\\frac{\\Delta t^{-\\alpha}}{\\Gamma(2-\\alpha)}\\sum_{j=0}^{k-1}b_j\\,(y_{k-j}-y_{k-j-1}),\\qquad b_j=(j+1)^{1-\\alpha}-j^{1-\\alpha}.\\]
      The scheme is applied implicitly (the right-hand side is evaluated at \\(t_k\\)); the resulting scalar equation is solved by Newton's method (exact in one step for the linear models). The implicit L1 scheme is unconditionally stable for the linear relaxation problem.</p>
      <p><b>Accuracy:</b> order \\(2-\\alpha\\) for sufficiently smooth solutions; for solutions with the typical \\(t^{\\alpha}\\) behaviour at \\(t=0\\), uniform meshes give reduced accuracy (graded meshes restore the rate; see Stynes, O'Riordan &amp; Gracia 2017). The "Convergence study" button measures the observed order.</p>
      <p>Exact solutions use the Mittag-Leffler evaluator of the Mittag-Leffler Explorer.</p>`,
      implementation: `<p>The history sum makes each step \\(O(k)\\) and the whole solve \\(O(N^2)\\); fast (sum-of-exponentials) history approximations are not implemented. Exports: CSV of numerical, exact and integer-order solutions; PNG/SVG of the solution plot.</p>`,
      limitations: `<ul><li>Scalar equations with \\(0<\\alpha\\le1\\) only; uniform meshes; no adaptive time stepping.</li><li>Reduced accuracy near \\(t=0\\) for small \\(\\alpha\\), as explained above.</li><li>The fractional logistic model is used for illustration; its well-posedness and positivity properties depend on parameters.</li></ul>`,
      references: ["K. Diethelm, <i>The Analysis of Fractional Differential Equations</i>, Springer, 2010.", "Y. Lin, C. Xu, Finite difference/spectral approximations for the time-fractional diffusion equation, <i>J. Comput. Phys.</i> 225 (2007) 1533–1552.", "M. Stynes, E. O'Riordan, J.L. Gracia, Error analysis of a finite difference method on graded meshes for a time-fractional diffusion equation, <i>SIAM J. Numer. Anal.</i> 55 (2017) 1057–1079.", "M.U. Wickramasinghe, O.S. Iyiola, <i>Axioms</i> 15(4), 288 (2026): generalized ETD integrator for time-fractional reaction-diffusion (research context; a different method)."]
    }
  });
})();
