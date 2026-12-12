/* Application 6: Mathematical Epidemiology Simulator (SIR / SEIR) */
(function () {
  "use strict";
  const L = window.OSILab, h = L.h;
  L.register("epidemiology", {
    title: "Mathematical Epidemiology Simulator",
    subtitle: "Compartmental SIR and SEIR models with interventions and vaccination, and sensitivity of the epidemic curve to parameters.",
    badge: "Educational demonstration",
    build(root) {
      const D0 = { model: "seir", N: 1e6, beta: 0.5, sigma: 1 / 5, gamma: 1 / 7, I0: 10, E0: 20, Rinit: 0, nu: 0, tOn: 40, tOff: 120, eff: 0, T: 240, sens: "beta" };
      const S = Object.assign({}, D0);
      const ctrl = h("div", { class: "lab-controls" }), out = h("div", { class: "lab-output" });
      root.appendChild(h("div", { class: "lab-grid" }, [ctrl, out]));
      const f3 = v => v.toFixed(3), f0 = v => Math.round(v).toLocaleString();
      const C = {
        model: L.select("Model", [["sir", "SIR"], ["seir", "SEIR (with latent period)"]], S.model, v => { S.model = v; vis(); run(); }),
        N: L.slider("Population N (log₁₀)", 3, 8, 0.1, Math.log10(S.N), v => { S.N = Math.round(Math.pow(10, v)); run(); }, v => Math.round(Math.pow(10, v)).toLocaleString()),
        beta: L.slider("Transmission rate β (per day)", 0.05, 1.5, 0.01, S.beta, v => { S.beta = v; run(); }, f3),
        sigma: L.slider("Mean latent period 1/σ (days)", 1, 14, 0.5, 1 / S.sigma, v => { S.sigma = 1 / v; run(); }, v => v.toFixed(1)),
        gamma: L.slider("Mean infectious period 1/γ (days)", 1, 21, 0.5, 1 / S.gamma, v => { S.gamma = 1 / v; run(); }, v => v.toFixed(1)),
        I0: L.slider("Initial infectious I(0)", 1, 1000, 1, S.I0, v => { S.I0 = v; run(); }, f0),
        E0: L.slider("Initial exposed E(0)", 0, 1000, 1, S.E0, v => { S.E0 = v; run(); }, f0),
        Rinit: L.slider("Initially immune (% of N)", 0, 90, 1, S.Rinit, v => { S.Rinit = v; run(); }, v => v + "%"),
        nu: L.slider("Vaccination rate ν (% of S per day)", 0, 3, 0.05, S.nu, v => { S.nu = v; run(); }, v => v.toFixed(2) + "%"),
        eff: L.slider("Intervention: reduction of β", 0, 0.9, 0.01, S.eff, v => { S.eff = v; run(); }, v => Math.round(v * 100) + "%"),
        tOn: L.slider("Intervention start (day)", 0, 365, 1, S.tOn, v => { S.tOn = v; run(); }),
        tOff: L.slider("Intervention end (day)", 0, 365, 1, S.tOff, v => { S.tOff = v; run(); }),
        T: L.slider("Simulation horizon (days)", 30, 730, 10, S.T, v => { S.T = v; run(); }),
        sens: L.select("Sensitivity: vary", [["beta", "β (transmission)"], ["gamma", "γ (recovery)"], ["eff", "intervention strength"], ["nu", "vaccination rate"]], S.sens, v => { S.sens = v; run(); })
      };
      function vis() { C.sigma.hidden = C.E0.hidden = S.model === "sir"; }
      ctrl.append(L.note("<b>Educational research demonstration.</b> Not a validated forecasting tool and not for healthcare or policy decisions.", "warn"));
      Object.values(C).forEach(c => ctrl.appendChild(c));
      ctrl.appendChild(h("div", { class: "lab-actions" }, [L.button("Reset", () => { Object.assign(S, D0); C.model.set(S.model); C.N.set(Math.log10(S.N)); C.beta.set(S.beta); C.sigma.set(1 / S.sigma); C.gamma.set(1 / S.gamma); C.I0.set(S.I0); C.E0.set(S.E0); C.Rinit.set(0); C.nu.set(0); C.eff.set(0); C.tOn.set(40); C.tOff.set(120); C.T.set(240); C.sens.set("beta"); vis(); run(); }, "ghost"), L.button("CSV", csv), L.button("PNG", () => L.downloadSVGasPNG("epidemic.png", p1.querySelector("svg"))), L.button("SVG", () => L.downloadSVG("epidemic.svg", p1.querySelector("svg"))), L.button("Sensitivity SVG", () => L.downloadSVG("epidemic-sensitivity.svg", p3.querySelector("svg")))]));
      const info = h("div", { class: "lab-info" }), p1 = h("div", { class: "lab-plot" }), p2 = h("div", { class: "lab-plot" }), p3 = h("div", { class: "lab-plot" }), p4 = h("div", { class: "lab-plot" });
      out.append(info, p1, p2, p3, p4);
      let last = null;
      function simulate(P) {
        const dt = 0.1, steps = Math.round(P.T / dt), seir = P.model === "seir";
        const R0init = P.N * P.Rinit / 100;
        let s = Math.max(0, P.N - P.I0 - (seir ? P.E0 : 0) - R0init), e = seir ? P.E0 : 0, i = P.I0, r = R0init;
        const out = { t: [], S: [], E: [], I: [], R: [], Rt: [] };
        const rhs = (t, y) => {
          const b = P.beta * (t >= P.tOn && t < P.tOff ? 1 - P.eff : 1), nu = P.nu / 100;
          const inf = b * y[0] * y[2] / P.N;
          return seir ? [-inf - nu * y[0], inf - P.sigma * y[1], P.sigma * y[1] - P.gamma * y[2], P.gamma * y[2] + nu * y[0]]
                      : [-inf - nu * y[0], 0, inf - P.gamma * y[2], P.gamma * y[2] + nu * y[0]];
        };
        let y = [s, e, i, r];
        for (let k = 0; k <= steps; k++) {
          const t = k * dt;
          if (k % 10 === 0) { const b = P.beta * (t >= P.tOn && t < P.tOff ? 1 - P.eff : 1); out.t.push(t); out.S.push(y[0]); out.E.push(y[1]); out.I.push(y[2]); out.R.push(y[3]); out.Rt.push(b / P.gamma * y[0] / P.N); }
          const k1 = rhs(t, y), k2 = rhs(t + dt / 2, y.map((v, j) => v + dt / 2 * k1[j])), k3 = rhs(t + dt / 2, y.map((v, j) => v + dt / 2 * k2[j])), k4 = rhs(t + dt, y.map((v, j) => v + dt * k3[j]));
          y = y.map((v, j) => Math.max(0, v + dt / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])));
        }
        let pk = 0, tp = 0; out.I.forEach((v, j) => { if (v > pk) { pk = v; tp = out.t[j]; } });
        out.peak = pk; out.tpeak = tp; out.final = out.R[out.R.length - 1] - R0init; return out;
      }
      function run() {
        const R = simulate(S); last = R;
        const ser = [{ name: "S susceptible", x: R.t, y: R.S, color: L.palette[0] }];
        if (S.model === "seir") ser.push({ name: "E exposed", x: R.t, y: R.E, color: L.palette[4] });
        ser.push({ name: "I infectious", x: R.t, y: R.I, color: L.palette[3] }, { name: "R removed / immune", x: R.t, y: R.R, color: L.palette[2] });
        L.linePlot(p1, { series: ser, xlabel: "time (days)", ylabel: "number of people", title: "Compartment trajectories" + (S.eff > 0 ? " (intervention days " + S.tOn + "–" + S.tOff + ")" : "") });
        L.linePlot(p2, { series: [{ name: "effective reproduction number R_t", x: R.t, y: R.Rt, color: L.palette[1] }], hlines: [{ y: 1 }], xlabel: "time (days)", ylabel: "R_t", title: "Effective reproduction number R_t = (β_t/γ)·S/N (threshold 1 dashed)", height: 230, yMin: 0 });
        // sensitivity
        const base = { beta: S.beta, gamma: S.gamma, eff: S.eff, nu: S.nu }[S.sens];
        const factors = S.sens === "eff" || S.sens === "nu" ? [0, 0.25, 0.5, 0.75, 1].map(f => f) : [0.7, 0.85, 1, 1.15, 1.3];
        const vals = S.sens === "eff" ? factors.map(f => f * 0.8) : S.sens === "nu" ? factors.map(f => f * 2) : factors.map(f => f * base);
        const sser = vals.map((v, j) => { const P = Object.assign({}, S); P[S.sens] = v; if (S.sens === "eff") { P.tOn = S.tOn; P.tOff = S.tOff; } const r = simulate(P); return { name: S.sens + " = " + (S.sens === "gamma" ? v.toFixed(3) + " (1/γ=" + (1 / v).toFixed(1) + "d)" : S.sens === "eff" ? Math.round(v * 100) + "%" : S.sens === "nu" ? v.toFixed(2) + "%/day" : v.toFixed(3)), x: r.t, y: r.I, color: L.palette[(j + 1) % 8], peak: r.peak, final: r.final }; });
        L.linePlot(p3, { series: sser, xlabel: "time (days)", ylabel: "infectious I(t)", title: "Sensitivity of I(t) to " + S.sens, height: 280 });
        const sweep = [], pk = [], fin = [];
        for (let j = 0; j <= 30; j++) { const P = Object.assign({}, S); const v = S.sens === "eff" ? 0.9 * j / 30 : S.sens === "nu" ? 3 * j / 30 : base * (0.5 + j / 30); P[S.sens] = v; const r = simulate(P); sweep.push(v); pk.push(r.peak / S.N * 100); fin.push(r.final / S.N * 100); }
        L.linePlot(p4, { series: [{ name: "peak infectious (% of N)", x: sweep, y: pk, color: L.palette[3] }, { name: "cumulative removed (% of N)", x: sweep, y: fin, color: L.palette[2] }], xlabel: S.sens, ylabel: "% of population", title: "Peak and final size as functions of " + S.sens, height: 260 });
        const R0 = S.beta / S.gamma;
        info.innerHTML = ""; info.appendChild(L.note("Basic reproduction number R₀ = β/γ = <b>" + R0.toFixed(2) + "</b>" + (R0 > 1 ? " (&gt; 1: an outbreak can grow while S/N &gt; 1/R₀ = " + (1 / R0).toFixed(2) + ")" : " (≤ 1: no sustained outbreak)") +
          ". Peak I = " + Math.round(R.peak).toLocaleString() + " (" + (R.peak / S.N * 100).toFixed(1) + "% of N) on day " + R.tpeak.toFixed(0) + "; cumulative removed by day " + S.T + ": " + (R.final / S.N * 100).toFixed(1) + "% of N (includes vaccinated)."));
        if (S.tOff <= S.tOn && S.eff > 0) info.appendChild(L.note("The intervention end is not after its start, so no intervention is applied.", "warn"));
      }
      function csv() { if (!last) return; L.downloadCSV("epidemic_" + S.model + ".csv", ["day", "S", "E", "I", "R", "R_t"], last.t.map((t, j) => [t, last.S[j], last.E[j], last.I[j], last.R[j], last.Rt[j]])); }
      vis(); run();
    },
    docs: {
      background: `<p>Compartmental models divide a population into susceptible (S), exposed but not yet infectious (E), infectious (I) and removed (R) groups and describe the flows between them. Despite their simplicity they explain epidemic thresholds, the effect of interventions, and herd immunity. Professor Iyiola's work extends such models to fractional (memory-dependent) dynamics, optimal control, and parameter estimation (e.g., Chagas vector re-infestation, COVID-19, diabetes–tuberculosis interaction); this simulator shows the classical integer-order foundation.</p>`,
      equations: `<p><b>SEIR</b> (SIR is the special case without E):
      \\[S'=-\\beta(t)\\frac{SI}{N}-\\nu S,\\quad E'=\\beta(t)\\frac{SI}{N}-\\sigma E,\\quad I'=\\sigma E-\\gamma I,\\quad R'=\\gamma I+\\nu S,\\]
      with \\(\\beta(t)=\\beta(1-\\epsilon)\\) during the intervention window and \\(\\beta\\) otherwise, vaccination rate \\(\\nu\\), and \\(N=S+E+I+R\\) conserved.</p>
      <p>Basic reproduction number \\(\\mathcal R_0=\\beta/\\gamma\\); effective reproduction number \\(\\mathcal R_t=\\beta(t)S(t)/(\\gamma N)\\). Without vaccination, the SIR final size \\(z\\) satisfies \\(z=1-e^{-\\mathcal R_0 z}\\) (for \\(I(0)\\to0\\)).</p>`,
      method: `<p>Classical fourth-order Runge–Kutta with \\(\\Delta t=0.1\\) day; output every day. Sensitivity curves re-solve the model for perturbed parameter values; the sweep plots peak prevalence and cumulative removals over a parameter range (one-at-a-time local sensitivity).</p>`,
      implementation: `<p>All computation runs in the browser. Exports: CSV of trajectories and \\(\\mathcal R_t\\); PNG/SVG of the trajectory plot and SVG of the sensitivity plot.</p>`,
      limitations: `<ul><li><b>Not a forecasting or decision tool.</b> Parameters are illustrative, not fitted to data.</li><li>Homogeneous mixing, no age or spatial structure, no stochasticity, no waning immunity, constant rates.</li><li>Vaccination is modelled as instantaneous perfect immunity of a fraction of susceptibles per day.</li></ul>`,
      references: ["W.O. Kermack, A.G. McKendrick, A contribution to the mathematical theory of epidemics, <i>Proc. R. Soc. A</i> 115 (1927) 700–721.", "H.W. Hethcote, The mathematics of infectious diseases, <i>SIAM Review</i> 42 (2000) 599–653.", "F. Brauer, C. Castillo-Chavez, Z. Feng, <i>Mathematical Models in Epidemiology</i>, Springer, 2019.", "O.S. Iyiola, B. Oduro, T. Zabilowicz, B. Iyiola, D. Kenes, System of time fractional models for COVID-19: modeling, analysis and solutions, <i>Symmetry</i> 13(5) 787 (2021) (research context)."]
    }
  });
})();
