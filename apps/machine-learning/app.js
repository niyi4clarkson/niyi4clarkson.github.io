/* Application 7: Scientific Machine Learning Playground (synthetic data only) */
(function () {
  "use strict";
  const L = window.OSILab, h = L.h;
  function makeData(kind, n, noise, seed) {
    const r = L.rng(seed), X = [], y = [];
    for (let i = 0; i < n; i++) {
      const c = i % 2; let a, b;
      if (kind === "moons") { const t = Math.PI * r(); if (c === 0) { a = Math.cos(t); b = Math.sin(t); } else { a = 1 - Math.cos(t); b = 0.5 - Math.sin(t); } a = (a - 0.5) * 1.6; b = (b - 0.25) * 1.6; }
      else if (kind === "circles") { const t = 2 * Math.PI * r(), rad = c === 0 ? 1.4 : 0.6; a = rad * Math.cos(t); b = rad * Math.sin(t); }
      else if (kind === "xor") { a = (r() * 2 - 1) * 1.6; b = (r() * 2 - 1) * 1.6; const lab = (a * b > 0) ? 0 : 1; X.push([a + noise * r.normal(), b + noise * r.normal()]); y.push(lab); continue; }
      else if (kind === "spiral") { const t = 0.4 + 3.2 * Math.PI * r() / 1.0 * 0.5, rad = t / (1.6 * Math.PI) * 1.7; const ph = c ? Math.PI : 0; a = rad * Math.cos(t + ph); b = rad * Math.sin(t + ph); }
      else { a = c ? 0.8 : -0.8; b = c ? 0.6 : -0.6; a += 0.55 * r.normal(); b += 0.55 * r.normal(); }
      X.push([a + noise * r.normal(), b + noise * r.normal()]); y.push(c);
    }
    return { X, y };
  }
  const sig = z => 1 / (1 + Math.exp(-Math.max(-35, Math.min(35, z))));
  function poly(x, d) { const f = []; for (let i = 0; i <= d; i++) for (let j = 0; j <= d - i; j++) if (i + j > 0) f.push(Math.pow(x[0], i) * Math.pow(x[1], j)); return f; }
  function logLoss(p, y) { let s = 0; for (let i = 0; i < y.length; i++) { const q = Math.min(1 - 1e-12, Math.max(1e-12, p[i])); s -= y[i] ? Math.log(q) : Math.log(1 - q); } return s / y.length; }
  /* ---- models: each returns {predict(x)->prob, history:[{epoch,train,test}]} ---- */
  function trainLinear(feat, Xtr, ytr, Xte, yte, P) {
    const F = Xtr.map(feat), Ft = Xte.map(feat), d = F[0].length; let w = new Array(d).fill(0), b = 0; const hist = [];
    const m = new Array(d + 1).fill(0), v = new Array(d + 1).fill(0);
    for (let ep = 1; ep <= P.epochs; ep++) {
      const g = new Array(d).fill(0); let gb = 0;
      for (let i = 0; i < F.length; i++) { const e = sig(b + F[i].reduce((s, f, j) => s + f * w[j], 0)) - ytr[i]; for (let j = 0; j < d; j++) g[j] += e * F[i][j]; gb += e; }
      for (let j = 0; j < d; j++) g[j] = g[j] / F.length + P.l2 * w[j]; gb /= F.length;
      const all = g.concat([gb]);
      for (let j = 0; j <= d; j++) { m[j] = 0.9 * m[j] + 0.1 * all[j]; v[j] = 0.999 * v[j] + 0.001 * all[j] ** 2; const st = P.lr * (m[j] / (1 - 0.9 ** ep)) / (Math.sqrt(v[j] / (1 - 0.999 ** ep)) + 1e-8); if (j < d) w[j] -= st; else b -= st; }
      if (ep % Math.max(1, P.epochs / 100 | 0) === 0 || ep === P.epochs) { const pr = x => sig(b + x.reduce((s, f, j) => s + f * w[j], 0)); hist.push({ epoch: ep, train: logLoss(F.map(pr), ytr), test: logLoss(Ft.map(pr), yte) }); }
    }
    return { predict: x => sig(b + feat(x).reduce((s, f, j) => s + f * w[j], 0)), history: hist };
  }
  function trainMLP(Xtr, ytr, Xte, yte, P, seed) {
    const H = P.hidden, r = L.rng(seed + 11);
    const W1 = Array.from({ length: H }, () => [r.normal() * Math.sqrt(1 / 2), r.normal() * Math.sqrt(1 / 2)]), b1 = new Array(H).fill(0), W2 = Array.from({ length: H }, () => r.normal() * Math.sqrt(1 / H)); let b2 = 0;
    const params = () => [].concat(...W1, b1, W2, [b2]); const np = 4 * H + 1; const m = new Array(np).fill(0), v = new Array(np).fill(0);
    const fwd = x => { const a = W1.map((w, k) => Math.tanh(w[0] * x[0] + w[1] * x[1] + b1[k])); return { a, p: sig(b2 + a.reduce((s, q, k) => s + q * W2[k], 0)) }; };
    const hist = [];
    for (let ep = 1; ep <= P.epochs; ep++) {
      const gW1 = W1.map(() => [0, 0]), gb1 = new Array(H).fill(0), gW2 = new Array(H).fill(0); let gb2 = 0;
      for (let i = 0; i < Xtr.length; i++) { const x = Xtr[i], f = fwd(x), e = f.p - ytr[i]; gb2 += e; for (let k = 0; k < H; k++) { gW2[k] += e * f.a[k]; const da = e * W2[k] * (1 - f.a[k] * f.a[k]); gW1[k][0] += da * x[0]; gW1[k][1] += da * x[1]; gb1[k] += da; } }
      const n = Xtr.length, g = [].concat(...gW1.map((q, k) => [q[0] / n + P.l2 * W1[k][0], q[1] / n + P.l2 * W1[k][1]]), gb1.map(q => q / n), gW2.map((q, k) => q / n + P.l2 * W2[k]), [gb2 / n]);
      const p = params();
      for (let j = 0; j < np; j++) { m[j] = 0.9 * m[j] + 0.1 * g[j]; v[j] = 0.999 * v[j] + 0.001 * g[j] ** 2; p[j] -= P.lr * (m[j] / (1 - 0.9 ** ep)) / (Math.sqrt(v[j] / (1 - 0.999 ** ep)) + 1e-8); }
      let o = 0; for (let k = 0; k < H; k++) { W1[k][0] = p[o++]; W1[k][1] = p[o++]; } for (let k = 0; k < H; k++) b1[k] = p[o++]; for (let k = 0; k < H; k++) W2[k] = p[o++]; b2 = p[o];
      if (ep % Math.max(1, P.epochs / 100 | 0) === 0 || ep === P.epochs) hist.push({ epoch: ep, train: logLoss(Xtr.map(x => fwd(x).p), ytr), test: logLoss(Xte.map(x => fwd(x).p), yte) });
    }
    return { predict: x => fwd(x).p, history: hist };
  }
  function trainKNN(Xtr, ytr, P) { const k = P.k; return { predict: x => { const d = Xtr.map((q, i) => [(q[0] - x[0]) ** 2 + (q[1] - x[1]) ** 2, ytr[i]]).sort((a, b) => a[0] - b[0]); let s = 0; for (let i = 0; i < k && i < d.length; i++) s += d[i][1]; return s / Math.min(k, d.length); }, history: [] }; }
  function trainELM(Xtr, ytr, P, seed) {
    // hidden layer H(x) = tanh(Ax + c), random and fixed; output weights by ridge: min ||HB - Y||^2 + λ||B||^2
    const Hn = P.hidden * 2, r = L.rng(seed + 99), A = Array.from({ length: Hn }, () => [r.normal() * 1.5, r.normal() * 1.5]), c = Array.from({ length: Hn }, () => r.normal());
    const feat = x => A.map((a, k) => Math.tanh(a[0] * x[0] + a[1] * x[1] + c[k])).concat([1]);
    const Hm = Xtr.map(feat), d = Hn + 1, G = Array.from({ length: d }, () => new Array(d).fill(0)), rhs = new Array(d).fill(0);
    Hm.forEach((row, i) => { const t = ytr[i] ? 1 : -1; for (let a = 0; a < d; a++) { rhs[a] += row[a] * t; for (let b = 0; b < d; b++) G[a][b] += row[a] * row[b]; } });
    for (let a = 0; a < d; a++) G[a][a] += P.ridge;
    const B = L.solveLinear(G, rhs) || new Array(d).fill(0);
    return { predict: x => { const s = feat(x).reduce((q, f, j) => q + f * B[j], 0); return sig(3 * s); }, history: [] };
  }
  const MODELS = [["logreg", "Logistic regression (linear)"], ["poly", "Logistic regression, cubic features"], ["mlp", "Neural network (1 hidden layer, tanh)"], ["knn", "k-nearest neighbours"], ["elm", "Extreme learning machine (ridge)"]];
  L.register("machine-learning", {
    title: "Scientific Machine Learning Playground",
    subtitle: "Train classifiers on synthetic two-dimensional data and compare decision boundaries, loss curves, confusion matrices and accuracy.",
    badge: "Synthetic data only",
    build(root) {
      const D0 = { data: "moons", n: 300, noise: 0.15, test: 0.3, seed: 3, model: "mlp", lr: 0.05, epochs: 400, l2: 0.0005, hidden: 12, k: 9, ridge: 0.1 };
      const S = Object.assign({}, D0);
      const ctrl = h("div", { class: "lab-controls" }), out = h("div", { class: "lab-output" });
      root.appendChild(h("div", { class: "lab-grid" }, [ctrl, out]));
      const C = {
        data: L.select("Dataset", [["moons", "Two moons"], ["circles", "Concentric circles"], ["xor", "XOR quadrants"], ["spiral", "Two spirals"], ["blobs", "Gaussian blobs"]], S.data, v => { S.data = v; run(); }),
        n: L.slider("Number of points", 60, 800, 20, S.n, v => { S.n = v; run(); }),
        noise: L.slider("Noise level", 0, 0.6, 0.01, S.noise, v => { S.noise = v; run(); }, v => v.toFixed(2)),
        test: L.slider("Test fraction", 0.1, 0.5, 0.05, S.test, v => { S.test = v; run(); }, v => Math.round(v * 100) + "%"),
        model: L.select("Model", MODELS, S.model, v => { S.model = v; run(); }),
        lr: L.slider("Learning rate (log₁₀)", -3, 0, 0.05, Math.log10(S.lr), v => { S.lr = Math.pow(10, v); run(); }, v => Math.pow(10, v).toPrecision(2)),
        epochs: L.slider("Training epochs", 20, 2000, 20, S.epochs, v => { S.epochs = v; run(); }),
        l2: L.slider("L2 regularization (log₁₀)", -6, -1, 0.1, Math.log10(S.l2), v => { S.l2 = Math.pow(10, v); run(); }, v => Math.pow(10, v).toPrecision(2)),
        hidden: L.slider("Hidden units (NN; ELM uses 2×)", 2, 40, 1, S.hidden, v => { S.hidden = v; run(); }),
        k: L.slider("k (nearest neighbours)", 1, 31, 2, S.k, v => { S.k = v; run(); }),
        ridge: L.slider("ELM ridge λ (log₁₀)", -4, 2, 0.1, Math.log10(S.ridge), v => { S.ridge = Math.pow(10, v); run(); }, v => Math.pow(10, v).toPrecision(2))
      };
      ctrl.append(L.note("Synthetic data for teaching. These experiments are <b>not</b> validated clinical or biomedical models.", "warn"));
      Object.values(C).forEach(c => ctrl.appendChild(c));
      ctrl.appendChild(h("div", { class: "lab-actions" }, [L.button("New sample", () => { S.seed++; run(); }), L.button("Compare all models", compare), L.button("Reset", () => { Object.assign(S, D0); Object.keys(C).forEach(k => C[k].set(["lr", "l2", "ridge"].includes(k) ? Math.log10(S[k]) : S[k])); run(); }, "ghost"), L.button("Boundary PNG", () => L.downloadCanvas("decision-boundary.png", cv)), L.button("Loss SVG", () => pl.querySelector("svg") && L.downloadSVG("loss-curve.svg", pl.querySelector("svg"))), L.button("CSV", csv)]));
      const cv = h("canvas", { class: "lab-canvas", width: 420, height: 420, "aria-label": "Decision boundary with training (circles) and test (squares) points" });
      const metrics = h("div", { class: "lab-metrics" }), pl = h("div", { class: "lab-plot" }), cmp = h("div", { class: "lab-table-wrap" });
      out.append(h("div", { class: "lab-two" }, [h("figure", {}, [cv, h("figcaption", {}, ["Predicted probability of class 1; circles = training, squares = test"])]), metrics]), pl, cmp);
      let state = null;
      function vis() { C.hidden.hidden = !["mlp", "elm"].includes(S.model); C.k.hidden = S.model !== "knn"; C.ridge.hidden = S.model !== "elm"; C.lr.hidden = C.epochs.hidden = C.l2.hidden = ["knn", "elm"].includes(S.model); }
      function split() {
        const d = makeData(S.data, S.n, S.noise, S.seed), r = L.rng(S.seed + 5), idx = d.X.map((_, i) => i);
        for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
        const nt = Math.round(S.n * S.test), te = idx.slice(0, nt), tr = idx.slice(nt);
        return { Xtr: tr.map(i => d.X[i]), ytr: tr.map(i => d.y[i]), Xte: te.map(i => d.X[i]), yte: te.map(i => d.y[i]) };
      }
      function train(model, sp) {
        const P = S;
        if (model === "logreg") return trainLinear(x => x, sp.Xtr, sp.ytr, sp.Xte, sp.yte, P);
        if (model === "poly") return trainLinear(x => poly(x, 3), sp.Xtr, sp.ytr, sp.Xte, sp.yte, P);
        if (model === "mlp") return trainMLP(sp.Xtr, sp.ytr, sp.Xte, sp.yte, P, S.seed);
        if (model === "knn") return trainKNN(sp.Xtr, sp.ytr, P);
        return trainELM(sp.Xtr, sp.ytr, P, S.seed);
      }
      function evalM(m, X, y) { let tp = 0, tn = 0, fp = 0, fn = 0; X.forEach((x, i) => { const p = m.predict(x) >= 0.5 ? 1 : 0; if (p && y[i]) tp++; else if (!p && !y[i]) tn++; else if (p) fp++; else fn++; }); const acc = (tp + tn) / Math.max(1, y.length), prec = tp / Math.max(1, tp + fp), rec = tp / Math.max(1, tp + fn); return { tp, tn, fp, fn, acc, prec, rec, f1: 2 * prec * rec / Math.max(1e-12, prec + rec) }; }
      function draw(m, sp) {
        const g = cv.getContext("2d"), W = cv.width, R = 2.6, res = 4;
        const toX = px => -R + px / W * 2 * R, toP = v => (v + R) / (2 * R) * W;
        for (let py = 0; py < W; py += res) for (let px = 0; px < W; px += res) { const p = m.predict([toX(px + res / 2), -toX(py + res / 2)]); const c0 = [217, 119, 30], c1 = [19, 41, 75]; const t = p; g.fillStyle = "rgba(" + Math.round(c0[0] * (1 - t) + c1[0] * t) + "," + Math.round(c0[1] * (1 - t) + c1[1] * t) + "," + Math.round(c0[2] * (1 - t) + c1[2] * t) + ",0.35)"; g.clearRect(px, py, res, res); g.fillRect(px, py, res, res); }
        // decision contour p=0.5
        g.fillStyle = "#000";
        for (let py = 0; py < W; py += 2) for (let px = 0; px < W; px += 2) { const a = m.predict([toX(px), -toX(py)]) >= 0.5, b = m.predict([toX(px + 2), -toX(py)]) >= 0.5, c = m.predict([toX(px), -toX(py + 2)]) >= 0.5; if (a !== b || a !== c) g.fillRect(px, py, 1.5, 1.5); }
        const pt = (x, cls, test) => { const X = toP(x[0]), Y = toP(-x[1]); g.fillStyle = cls ? "#13294b" : "#d9771e"; g.strokeStyle = "#fff"; g.lineWidth = 1; g.beginPath(); if (test) g.rect(X - 4, Y - 4, 8, 8); else g.arc(X, Y, 3.5, 0, 7); g.fill(); g.stroke(); };
        sp.Xtr.forEach((x, i) => pt(x, sp.ytr[i], false)); sp.Xte.forEach((x, i) => pt(x, sp.yte[i], true));
      }
      function run() {
        vis();
        const t0 = performance.now(), sp = split(), m = train(S.model, sp), ms = performance.now() - t0;
        const tr = evalM(m, sp.Xtr, sp.ytr), te = evalM(m, sp.Xte, sp.yte);
        state = { sp, m, tr, te };
        draw(m, sp);
        metrics.innerHTML = "<h4>" + MODELS.find(q => q[0] === S.model)[1] + "</h4><div class='lab-kpis'><div><b>" + (te.acc * 100).toFixed(1) + "%</b><span>test accuracy</span></div><div><b>" + (tr.acc * 100).toFixed(1) + "%</b><span>training accuracy</span></div><div><b>" + te.f1.toFixed(3) + "</b><span>test F1</span></div></div>" +
          "<table class='lab-table lab-cm'><caption>Confusion matrix (test set, " + sp.yte.length + " points)</caption><thead><tr><th></th><th>Predicted 0</th><th>Predicted 1</th></tr></thead><tbody><tr><th>Actual 0</th><td>" + te.tn + "</td><td>" + te.fp + "</td></tr><tr><th>Actual 1</th><td>" + te.fn + "</td><td>" + te.tp + "</td></tr></tbody></table>" +
          "<p class='lab-small'>Precision " + te.prec.toFixed(3) + " · Recall " + te.rec.toFixed(3) + " · training time " + ms.toFixed(0) + " ms</p>";
        if (m.history.length) L.linePlot(pl, { series: [{ name: "training log-loss", x: m.history.map(q => q.epoch), y: m.history.map(q => q.train) }, { name: "test log-loss", x: m.history.map(q => q.epoch), y: m.history.map(q => q.test), dash: "6,4", color: L.palette[1] }], xlabel: "epoch", ylabel: "cross-entropy loss", title: "Loss curves", height: 250 });
        else pl.innerHTML = "<p class='lab-small'>" + (S.model === "knn" ? "k-NN has no training phase (it stores the data), so there is no loss curve." : "The ELM output weights are computed in closed form by solving the ridge normal equations (HᵀH + λI)B = HᵀY, so there is no iterative loss curve.") + "</p>";
      }
      function compare() {
        const sp = split(), rows = MODELS.map(([k, name]) => { const t0 = performance.now(), m = train(k, sp), ms = performance.now() - t0, tr = evalM(m, sp.Xtr, sp.ytr), te = evalM(m, sp.Xte, sp.yte); return "<tr><td>" + name + "</td><td>" + (tr.acc * 100).toFixed(1) + "%</td><td>" + (te.acc * 100).toFixed(1) + "%</td><td>" + te.f1.toFixed(3) + "</td><td>" + ms.toFixed(0) + " ms</td></tr>"; });
        cmp.innerHTML = "<table class='lab-table'><caption>Model comparison on the current dataset and split</caption><thead><tr><th>Model</th><th>Train acc.</th><th>Test acc.</th><th>Test F1</th><th>Time</th></tr></thead><tbody>" + rows.join("") + "</tbody></table><p class='lab-small'>Single split, single seed: differences of a few percent are not meaningful without repeated experiments.</p>";
      }
      function csv() { if (!state) return; const rows = []; state.sp.Xtr.forEach((x, i) => rows.push(["train", x[0], x[1], state.sp.ytr[i], state.m.predict(x)])); state.sp.Xte.forEach((x, i) => rows.push(["test", x[0], x[1], state.sp.yte[i], state.m.predict(x)])); L.downloadCSV("ml-playground_" + S.data + "_" + S.model + ".csv", ["set", "x1", "x2", "label", "predicted_prob"], rows); }
      { const _run = run; let tmr = null; run = () => { clearTimeout(tmr); tmr = setTimeout(_run, 120); }; _run(); }
    },
    docs: {
      background: `<p>Supervised classification learns a map from features to labels from examples. Even in two dimensions, the trade-offs that matter in scientific applications appear clearly: model capacity versus overfitting, the role of regularization, and the gap between training and test performance. Professor Iyiola's research integrates optimization algorithms (e.g., adaptive inertial methods for split variational inequalities) into the training of extreme learning machines for biomedical classification; this playground illustrates the underlying model classes on synthetic data only.</p>`,
      equations: `<ul><li><b>Logistic regression:</b> \\(p(x)=\\sigma(w^{\\top}\\phi(x)+b)\\), loss \\(-\\frac1n\\sum[y\\log p+(1-y)\\log(1-p)]+\\frac{\\lambda}{2}\\|w\\|^2\\), with \\(\\phi(x)=x\\) or all monomials of degree \\(\\le3\\).</li>
      <li><b>Neural network:</b> \\(p(x)=\\sigma\\big(v^{\\top}\\tanh(Wx+c)+b\\big)\\), trained by full-batch Adam on the regularized cross-entropy.</li>
      <li><b>k-NN:</b> \\(p(x)\\) = fraction of class-1 labels among the \\(k\\) nearest training points.</li>
      <li><b>Extreme learning machine:</b> random fixed hidden layer \\(H=\\tanh(XA^{\\top}+c)\\); output weights solve \\(\\min_B\\|HB-Y\\|_F^2+\\lambda\\|B\\|_F^2\\), i.e. \\((H^{\\top}H+\\lambda I)B=H^{\\top}Y\\) with targets \\(\\pm1\\).</li></ul>`,
      method: `<p>Data are generated with a seeded random number generator and split into training and test sets. Gradients are computed analytically (backpropagation for the network). Metrics on the test set: accuracy, precision, recall, F1 and the confusion matrix at threshold 0.5. The decision boundary is traced where the predicted class changes on a fine pixel grid.</p>`,
      implementation: `<p>Pure JavaScript; no external ML library. Exports: decision-boundary PNG, loss-curve SVG, and CSV with each point's label and predicted probability.</p>`,
      limitations: `<ul><li><b>Synthetic data only; not a clinical model.</b> Nothing here should be interpreted as medical prediction.</li><li>Small, two-dimensional problems; one random split; no hyperparameter search or cross-validation.</li><li>The ELM here uses standard ridge regression, not the operator-splitting training schemes of the author's publications.</li></ul>`,
      references: ["T. Hastie, R. Tibshirani, J. Friedman, <i>The Elements of Statistical Learning</i>, 2nd ed., Springer, 2009.", "G.-B. Huang, Q.-Y. Zhu, C.-K. Siew, Extreme learning machine: theory and applications, <i>Neurocomputing</i> 70 (2006) 489–501.", "L. Madu, O.S. Iyiola, B. Wade, Fast and efficient optimization algorithms for split variational inequality problem with applications in data classification problems, <i>J. Ind. Manag. Optim.</i> 22(8) (2026) 3605–3667 (research context)."]
    }
  });
})();
