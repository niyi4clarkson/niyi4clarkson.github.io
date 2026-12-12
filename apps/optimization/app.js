/* Application 3: Nonlinear Optimization Visualizer */
(function () {
  "use strict";
  const L = window.OSILab, h = L.h;
  const FUN = {
    rosenbrock: { name: "Rosenbrock", tex: "f(x,y)=(1-x)^2+100(y-x^2)^2", dom: [-2, 2, -1, 3], start: [-1.5, 2], fmin: 0, mins: [[1, 1]],
      f: (x, y) => (1 - x) ** 2 + 100 * (y - x * x) ** 2, g: (x, y) => [-2 * (1 - x) - 400 * x * (y - x * x), 200 * (y - x * x)], eta: 0.0015 },
    quadratic: { name: "Ill-conditioned quadratic", tex: "f(x,y)=\\tfrac12(x^2+\\kappa y^2),\\ \\kappa=25", dom: [-3, 3, -3, 3], start: [-2.6, 2.2], fmin: 0, mins: [[0, 0]],
      f: (x, y) => 0.5 * (x * x + 25 * y * y), g: (x, y) => [x, 25 * y], eta: 0.06 },
    himmelblau: { name: "Himmelblau", tex: "f(x,y)=(x^2+y-11)^2+(x+y^2-7)^2", dom: [-5, 5, -5, 5], start: [0.3, -4.6], fmin: 0, mins: [[3, 2], [-2.805118, 3.131312], [-3.779310, -3.283186], [3.584428, -1.848126]],
      f: (x, y) => (x * x + y - 11) ** 2 + (x + y * y - 7) ** 2, g: (x, y) => [4 * x * (x * x + y - 11) + 2 * (x + y * y - 7), 2 * (x * x + y - 11) + 4 * y * (x + y * y - 7)], eta: 0.01 },
    rastrigin: { name: "Rastrigin", tex: "f(x,y)=20+\\sum_{i}\\big(x_i^2-10\\cos 2\\pi x_i\\big)", dom: [-5.12, 5.12, -5.12, 5.12], start: [3.3, -2.6], fmin: 0, mins: [[0, 0]],
      f: (x, y) => 20 + x * x - 10 * Math.cos(2 * Math.PI * x) + y * y - 10 * Math.cos(2 * Math.PI * y), g: (x, y) => [2 * x + 20 * Math.PI * Math.sin(2 * Math.PI * x), 2 * y + 20 * Math.PI * Math.sin(2 * Math.PI * y)], eta: 0.002 }
  };
  const METHODS = [["tsipp", "Two-step inertial proximal point (Iyiola & Shehu 2022)"], ["gd", "Gradient descent"], ["mom", "Heavy-ball momentum"], ["nag", "Nesterov acceleration"], ["adam", "Adam"], ["armijo", "GD + Armijo backtracking"]];
  L.register("optimization", {
    title: "Nonlinear Optimization Visualizer",
    subtitle: "The two-step inertial proximal point algorithm (Iyiola & Shehu, 2022) alongside standard first-order methods on benchmark functions: contours, 3-D surface, animated trajectories and convergence.",
    badge: "Includes a published method",
    build(root) {
      const S = { fn: "rosenbrock", eta: FUN.rosenbrock.eta, beta: 0.9, lrAdam: 0.05, maxIt: 3000, tol: 1e-6, on: { tsipp: true, gd: true, mom: true, nag: false, adam: false, armijo: true }, lam: 0.1, theta: 0.3, delta: -0.1, start: FUN.rosenbrock.start.slice() };
      let runs = [], anim = 0, raf = null, rot = { az: -0.8, el: 0.85 };
      const ctrl = h("div", { class: "lab-controls" }), out = h("div", { class: "lab-output" });
      root.appendChild(h("div", { class: "lab-grid" }, [ctrl, out]));
      const sf = L.select("Benchmark function", Object.keys(FUN).map(k => [k, FUN[k].name]), S.fn, v => { S.fn = v; S.eta = FUN[v].eta; S.start = FUN[v].start.slice(); se.set(Math.log10(S.eta)); run(); });
      const se = L.slider("Step size η (log₁₀)", -4, 0, 0.05, Math.log10(S.eta), v => { S.eta = Math.pow(10, v); run(); }, v => Math.pow(10, v).toPrecision(3));
      const sb = L.slider("Momentum β", 0, 0.99, 0.01, S.beta, v => { S.beta = v; run(); }, v => v.toFixed(2));
      const sa = L.slider("Adam learning rate (log₁₀)", -3, 0, 0.05, Math.log10(S.lrAdam), v => { S.lrAdam = Math.pow(10, v); run(); }, v => Math.pow(10, v).toPrecision(3));
      const sl = L.slider("Proximal parameter λ (log₁₀)", -3, 1, 0.05, Math.log10(S.lam), v => { S.lam = Math.pow(10, v); run(); }, v => Math.pow(10, v).toPrecision(3));
      const sth = L.slider("Inertial parameter θ", 0, 0.9, 0.01, S.theta, v => { S.theta = v; run(); }, v => v.toFixed(2));
      const sde = L.slider("Second inertial parameter δ", -0.5, 0.5, 0.01, S.delta, v => { S.delta = v; run(); }, v => v.toFixed(2));
      const sm = L.slider("Maximum iterations", 50, 10000, 50, S.maxIt, v => { S.maxIt = v; run(); });
      const st = L.slider("Stopping tolerance ‖∇f‖ (log₁₀)", -10, -2, 0.5, Math.log10(S.tol), v => { S.tol = Math.pow(10, v); run(); }, v => "1e" + v);
      const fs = h("fieldset", { class: "lab-fs" }, [h("legend", {}, ["Algorithms"])].concat(METHODS.map(([k, n]) => L.check(n, S.on[k], v => { S.on[k] = v; run(); }))));
      const sx = L.number("Start x", S.start[0], 0.1, v => { S.start[0] = v; run(); }), sy = L.number("Start y", S.start[1], 0.1, v => { S.start[1] = v; run(); });
      ctrl.append(sf, h("p", { class: "lab-sub" }, ["Two-step inertial proximal point"]), sl, sth, sde, h("p", { class: "lab-sub" }, ["Gradient methods"]), se, sb, sa, sm, st, fs, h("div", { class: "lab-row2" }, [sx, sy]), L.note("Tip: click on the contour plot to choose a new starting point.", "tip"),
        h("div", { class: "lab-actions" }, [L.button("Replay", () => animate()), L.button("Reset", reset, "ghost"), L.button("CSV", csv), L.button("Contour PNG", () => L.downloadCanvas("optimization-contour.png", cv)), L.button("Surface PNG", () => L.downloadCanvas("optimization-surface.png", cs)), L.button("Convergence SVG", () => L.downloadSVG("optimization-convergence.svg", pc.querySelector("svg")))]));
      const eq = h("div", { class: "lab-eq" });
      const cv = h("canvas", { class: "lab-canvas", width: 460, height: 460, "aria-label": "Contour plot with optimization trajectories; click to set start point" });
      const cs = h("canvas", { class: "lab-canvas", width: 460, height: 460, "aria-label": "Three-dimensional surface; drag to rotate" });
      const pc = h("div", { class: "lab-plot" }), tbl = h("div", { class: "lab-table-wrap" });
      out.append(eq, h("div", { class: "lab-two" }, [h("figure", {}, [cv, h("figcaption", {}, ["Contours of log(f − f* + 10⁻³) with trajectories"])]), h("figure", {}, [cs, h("figcaption", {}, ["Surface (height ∝ log(1 + f − f*)); drag to rotate"])])]), pc, tbl);
      function reset() { S.eta = FUN[S.fn].eta; S.beta = 0.9; S.lrAdam = 0.05; S.maxIt = 3000; S.tol = 1e-6; S.lam = 0.1; S.theta = 0.3; S.delta = -0.1; sl.set(-1); sth.set(0.3); sde.set(-0.1); S.start = FUN[S.fn].start.slice(); se.set(Math.log10(S.eta)); sb.set(0.9); sa.set(Math.log10(0.05)); sm.set(3000); st.set(-6); run(); }
      /* resolvent J_{λ∇f}(y) = argmin_z f(z) + |z − y|²/(2λ): solve z + λ∇f(z) = y by damped Newton (finite-difference Hessian) */
      function prox(F, yx, yy, lam, cnt) {
        const phi = (x, y) => F.f(x, y) + ((x - yx) ** 2 + (y - yy) ** 2) / (2 * lam);
        let zx = yx, zy = yy, pz = phi(zx, zy);
        for (let it = 0; it < 60; it++) {
          const g = F.g(zx, zy); cnt.g++;
          const rx = g[0] + (zx - yx) / lam, ry = g[1] + (zy - yy) / lam, rn = Math.hypot(rx, ry);
          if (rn < 1e-12 * (1 + 1 / lam)) break;
          const e = 1e-6, gx = F.g(zx + e, zy), gy = F.g(zx, zy + e); cnt.g += 2;
          const a = (gx[0] - g[0]) / e + 1 / lam, b = (gy[0] - g[0]) / e, c = (gx[1] - g[1]) / e, d = (gy[1] - g[1]) / e + 1 / lam, det = a * d - b * c;
          let dx, dy;
          if (a > 0 && det > 1e-12 * a * a) { dx = (d * rx - b * ry) / det; dy = (-c * rx + a * ry) / det; if (dx * rx + dy * ry <= 0) { dx = rx; dy = ry; } } else { dx = rx; dy = ry; }
          let tt = 1, ok = false;
          for (let k = 0; k < 40; k++) { const nx = zx - tt * dx, ny = zy - tt * dy, pn = phi(nx, ny); if (pn <= pz - 1e-4 * tt * (dx * rx + dy * ry)) { zx = nx; zy = ny; pz = pn; ok = true; break; } tt *= 0.5; }
          if (!ok) break;
        }
        return [zx, zy];
      }
      function optimize(method, F) {
        let [x, y] = S.start; const path = [[x, y]], fv = [F.f(x, y)], gn = [];
        let vx = 0, vy = 0, px = x, py = y, m1 = [0, 0], m2 = [0, 0], status = "max iterations", evals = 1, grads = 0;
        let yx = x, yy = y, ppx = x, ppy = y; const cnt = { g: 0 };
        for (let k = 1; k <= S.maxIt; k++) {
          let g;
          if (method === "tsipp") {
            /* x_{n+1} = J_{λ∇f}(y_n);  y_{n+1} = x_{n+1} + θ(x_{n+1} − x_n) + δ(x_n − x_{n−1}) */
            ppx = px; ppy = py; px = x; py = y;
            [x, y] = prox(F, yx, yy, S.lam, cnt); grads = cnt.g;
            yx = x + S.theta * (x - px) + S.delta * (px - ppx); yy = y + S.theta * (y - py) + S.delta * (py - ppy);
          }
          else if (method === "nag") { const yx = x + S.beta * (x - px), yy = y + S.beta * (y - py); g = F.g(yx, yy); grads++; px = x; py = y; x = yx - S.eta * g[0]; y = yy - S.eta * g[1]; }
          else {
            g = F.g(x, y); grads++;
            if (method === "gd") { x -= S.eta * g[0]; y -= S.eta * g[1]; }
            else if (method === "mom") { vx = S.beta * vx - S.eta * g[0]; vy = S.beta * vy - S.eta * g[1]; x += vx; y += vy; }
            else if (method === "adam") { const b1 = 0.9, b2 = 0.999; m1 = [b1 * m1[0] + (1 - b1) * g[0], b1 * m1[1] + (1 - b1) * g[1]]; m2 = [b2 * m2[0] + (1 - b2) * g[0] ** 2, b2 * m2[1] + (1 - b2) * g[1] ** 2]; const c1 = 1 - b1 ** k, c2 = 1 - b2 ** k; x -= S.lrAdam * (m1[0] / c1) / (Math.sqrt(m2[0] / c2) + 1e-8); y -= S.lrAdam * (m1[1] / c1) / (Math.sqrt(m2[1] / c2) + 1e-8); }
            else if (method === "armijo") { const f0 = F.f(x, y), gg = g[0] * g[0] + g[1] * g[1]; let tt = 1; while (F.f(x - tt * g[0], y - tt * g[1]) > f0 - 1e-4 * tt * gg && tt > 1e-12) { tt *= 0.5; evals++; } evals++; x -= tt * g[0]; y -= tt * g[1]; }
          }
          const f = F.f(x, y); evals++;
          const gnow = F.g(x, y), nrm = Math.hypot(gnow[0], gnow[1]);
          path.push([x, y]); fv.push(f); gn.push(nrm);
          if (!isFinite(f) || Math.abs(x) > 1e6 || Math.abs(y) > 1e6) { status = "diverged"; break; }
          if (nrm < S.tol) { status = "converged (‖∇f‖ < tol)"; break; }
        }
        let dmin = Infinity; F.mins.forEach(m => dmin = Math.min(dmin, Math.hypot(x - m[0], y - m[1])));
        return { method, path, fv, gn, status, iters: path.length - 1, x, y, f: fv[fv.length - 1], gnorm: gn[gn.length - 1], dist: dmin, evals, grads };
      }
      // ------- contour background (cached per function)
      let bg = null, bgKey = "";
      function background(F) {
        if (bgKey === S.fn && bg) return bg;
        const W = cv.width, H = cv.height, [x0, x1, y0, y1] = F.dom, n = 160;
        const grid = new Float64Array(n * n); let lo = Infinity, hi = -Infinity;
        for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / (n - 1), y = y1 - (y1 - y0) * j / (n - 1); const q = Math.log(F.f(x, y) - F.fmin + 1e-3); grid[j * n + i] = q; lo = Math.min(lo, q); hi = Math.max(hi, q); }
        const off = document.createElement("canvas"); off.width = W; off.height = H; const g = off.getContext("2d");
        const im = g.createImageData(n, n), lut = L.cmapLUT("ocean");
        for (let k = 0; k < n * n; k++) { const c = Math.round((grid[k] - lo) / (hi - lo) * 200) * 3; im.data[4 * k] = lut[c]; im.data[4 * k + 1] = lut[c + 1]; im.data[4 * k + 2] = lut[c + 2]; im.data[4 * k + 3] = 255; }
        const tmp = document.createElement("canvas"); tmp.width = n; tmp.height = n; tmp.getContext("2d").putImageData(im, 0, 0);
        g.imageSmoothingEnabled = true; g.drawImage(tmp, 0, 0, W, H);
        // contour lines by marching squares
        g.strokeStyle = "rgba(19,41,75,0.45)"; g.lineWidth = 0.8;
        const sxp = i => i / (n - 1) * W, syp = j => j / (n - 1) * H;
        for (let lev = 1; lev < 18; lev++) {
          const c = lo + (hi - lo) * lev / 18; g.beginPath();
          for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
            const a = grid[j * n + i], b = grid[j * n + i + 1], cc = grid[(j + 1) * n + i + 1], d = grid[(j + 1) * n + i];
            const pts = []; const e = (p, q, P, Q) => { if ((p - c) * (q - c) < 0) { const t = (c - p) / (q - p); pts.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); } };
            e(a, b, [i, j], [i + 1, j]); e(b, cc, [i + 1, j], [i + 1, j + 1]); e(cc, d, [i + 1, j + 1], [i, j + 1]); e(d, a, [i, j + 1], [i, j]);
            if (pts.length >= 2) { g.moveTo(sxp(pts[0][0]), syp(pts[0][1])); g.lineTo(sxp(pts[1][0]), syp(pts[1][1])); }
            if (pts.length === 4) { g.moveTo(sxp(pts[2][0]), syp(pts[2][1])); g.lineTo(sxp(pts[3][0]), syp(pts[3][1])); }
          }
          g.stroke();
        }
        bg = off; bgKey = S.fn; return bg;
      }
      function toPix(F, x, y) { const [x0, x1, y0, y1] = F.dom; return [(x - x0) / (x1 - x0) * cv.width, (y1 - y) / (y1 - y0) * cv.height]; }
      function drawContour(F, upto) {
        const g = cv.getContext("2d"); g.drawImage(background(F), 0, 0);
        F.mins.forEach(m => { const [px, py] = toPix(F, m[0], m[1]); g.fillStyle = "#fff"; g.strokeStyle = "#13294b"; g.beginPath(); g.arc(px, py, 5, 0, 7); g.fill(); g.stroke(); });
        runs.forEach((r, ri) => {
          const col = L.palette[METHODS.findIndex(m => m[0] === r.method) + 1] || "#000";
          g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
          const n = Math.min(r.path.length, upto);
          for (let k = 0; k < n; k++) { const [px, py] = toPix(F, r.path[k][0], r.path[k][1]); if (k) g.lineTo(px, py); else g.moveTo(px, py); }
          g.stroke(); if (n) { const [px, py] = toPix(F, r.path[n - 1][0], r.path[n - 1][1]); g.fillStyle = col; g.beginPath(); g.arc(px, py, 4, 0, 7); g.fill(); }
        });
        const [sx0, sy0] = toPix(F, S.start[0], S.start[1]); g.fillStyle = "#d9771e"; g.fillRect(sx0 - 4, sy0 - 4, 8, 8);
        // axes labels
        g.fillStyle = "rgba(255,255,255,0.85)"; g.fillRect(0, cv.height - 18, 150, 18); g.fillStyle = "#13294b"; g.font = "11px sans-serif"; g.fillText("x ∈ [" + F.dom[0] + ", " + F.dom[1] + "], y ∈ [" + F.dom[2] + ", " + F.dom[3] + "]", 4, cv.height - 5);
      }
      function drawSurface(F, upto) {
        const g = cs.getContext("2d"), W = cs.width, H = cs.height, n = 42, [x0, x1, y0, y1] = F.dom;
        g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, W, H);
        const hgt = (x, y) => Math.log1p(Math.max(0, F.f(x, y) - F.fmin));
        let hmax = 0; const Z = []; for (let j = 0; j <= n; j++) { Z.push([]); for (let i = 0; i <= n; i++) { const z = hgt(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * j / n); Z[j].push(z); hmax = Math.max(hmax, z); } }
        const ca = Math.cos(rot.az), sa = Math.sin(rot.az), ce = Math.cos(rot.el), se2 = Math.sin(rot.el);
        const proj = (u, v, w) => { const X = u * ca - v * sa, Y = u * sa + v * ca; return [W / 2 + X * W * 0.34, H * 0.55 - (w * ce - Y * se2) * H * 0.34, Y * ce + w * se2]; };
        const P = (i, j, z) => proj(i / n - 0.5, j / n - 0.5, z / (hmax || 1) * 0.7 - 0.25);
        const quads = [], lut = L.cmapLUT("navygold");
        for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const z = (Z[j][i] + Z[j][i + 1] + Z[j + 1][i] + Z[j + 1][i + 1]) / 4; const pts = [P(i, j, Z[j][i]), P(i + 1, j, Z[j][i + 1]), P(i + 1, j + 1, Z[j + 1][i + 1]), P(i, j + 1, Z[j + 1][i])]; quads.push({ pts, d: pts.reduce((s, p) => s + p[2], 0), z }); }
        quads.sort((a, b) => a.d - b.d);
        quads.forEach(q => { const c = Math.min(255, Math.round(q.z / (hmax || 1) * 230 + 15)) * 3; g.fillStyle = "rgb(" + lut[c] + "," + lut[c + 1] + "," + lut[c + 2] + ")"; g.strokeStyle = "rgba(19,41,75,0.18)"; g.beginPath(); q.pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke(); });
        runs.forEach(r => {
          const col = L.palette[METHODS.findIndex(m => m[0] === r.method) + 1] || "#000"; g.strokeStyle = col; g.lineWidth = 2.2; g.beginPath();
          const nn = Math.min(r.path.length, upto);
          for (let k = 0; k < nn; k++) { const [x, y] = r.path[k]; if (x < x0 || x > x1 || y < y0 || y > y1) continue; const p = P((x - x0) / (x1 - x0) * n, (y - y0) / (y1 - y0) * n, hgt(x, y) + 0.02 * hmax); if (k) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }
          g.stroke();
        });
      }
      let drag = null;
      cs.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY]; cs.setPointerCapture(e.pointerId); });
      cs.addEventListener("pointermove", e => { if (!drag) return; rot.az += (e.clientX - drag[0]) * 0.01; rot.el = Math.max(0.1, Math.min(1.5, rot.el + (e.clientY - drag[1]) * 0.01)); drag = [e.clientX, e.clientY]; drawSurface(FUN[S.fn], 1e9); });
      cs.addEventListener("pointerup", () => drag = null);
      cv.addEventListener("click", e => { const F = FUN[S.fn], r = cv.getBoundingClientRect(), [x0, x1, y0, y1] = F.dom; S.start = [+(x0 + (e.clientX - r.left) / r.width * (x1 - x0)).toFixed(3), +(y1 - (e.clientY - r.top) / r.height * (y1 - y0)).toFixed(3)]; sx.set(S.start[0]); sy.set(S.start[1]); run(); });
      function animate() {
        if (raf) cancelAnimationFrame(raf); anim = 0; const F = FUN[S.fn]; const maxLen = Math.max(1, ...runs.map(r => r.path.length));
        const stepSz = Math.max(1, Math.ceil(maxLen / 240));
        const tick = () => { if (!root.isConnected) return; anim += stepSz; drawContour(F, anim); if (anim < maxLen) raf = requestAnimationFrame(tick); else drawSurface(F, 1e9); };
        drawSurface(F, 1e9); tick();
      }
      function run() {
        const F = FUN[S.fn];
        eq.innerHTML = "\\[" + F.tex + "\\]"; L.typeset(eq);
        runs = METHODS.filter(([k]) => S.on[k]).map(([k]) => optimize(k, F));
        const series = runs.map(r => ({ name: METHODS.find(m => m[0] === r.method)[1], x: r.fv.map((_, i) => i), y: r.fv.map(v => Math.max(v - F.fmin, 1e-16)), color: L.palette[METHODS.findIndex(m => m[0] === r.method) + 1] }));
        L.linePlot(pc, { series, xlabel: "iteration k", ylabel: "f(x_k) − f*", logY: true, title: "Convergence (f* = global minimum value)", height: 300 });
        tbl.innerHTML = "<table class='lab-table'><caption>Numerical performance comparison</caption><thead><tr><th>Algorithm</th><th>Status</th><th>Iterations</th><th>Gradient evals</th><th>f evals</th><th>Final f</th><th>‖∇f‖</th><th>Distance to nearest minimizer</th></tr></thead><tbody>" +
          runs.map(r => "<tr><td>" + METHODS.find(m => m[0] === r.method)[1] + "</td><td>" + r.status + "</td><td>" + r.iters + "</td><td>" + r.grads + "</td><td>" + r.evals + "</td><td>" + L.sci(r.f) + "</td><td>" + L.sci(r.gnorm) + "</td><td>" + L.sci(r.dist) + "</td></tr>").join("") + "</tbody></table>" +
          (S.fn === "rastrigin" ? "<p class='lab-small'>Rastrigin has many local minima: first-order methods typically stop at a local minimizer near the start. Distance is measured to the global minimizer.</p>" : "") +
          (S.fn === "himmelblau" ? "<p class='lab-small'>Himmelblau has four global minimizers with f = 0; the nearest one is used.</p>" : "");
        animate();
      }
      function csv() {
        const rows = []; runs.forEach(r => r.path.forEach((p, k) => rows.push([r.method, k, p[0], p[1], r.fv[k], k ? r.gn[k - 1] : ""])));
        L.downloadCSV("optimization_" + S.fn + ".csv", ["method", "iteration", "x", "y", "f", "grad_norm"], rows);
      }
      run();
    },
    docs: {
      background: `<p>Unconstrained smooth optimization seeks \\(x^*\\in\\arg\\min f\\). First-order methods use only gradients. Their behaviour depends on conditioning (ratio of curvatures), non-convexity and step-size choice. Momentum methods can be viewed as discretizations of the damped dynamical system \\(\\ddot x+\\gamma\\dot x+\\nabla f(x)=0\\), the same viewpoint that motivates the inertial algorithms for variational inequalities and monotone inclusions studied in Professor Iyiola's research (which address far more general, constrained and set-valued problems than this demonstration).</p>`,
      equations: `<ul><li><b>Gradient descent:</b> \\(x_{k+1}=x_k-\\eta\\nabla f(x_k)\\).</li>
      <li><b>Heavy-ball (Polyak):</b> \\(v_{k+1}=\\beta v_k-\\eta\\nabla f(x_k),\\ x_{k+1}=x_k+v_{k+1}\\).</li>
      <li><b>Nesterov:</b> \\(y_k=x_k+\\beta(x_k-x_{k-1}),\\ x_{k+1}=y_k-\\eta\\nabla f(y_k)\\).</li>
      <li><b>Adam:</b> bias-corrected first and second moment estimates \\(\\hat m_k,\\hat v_k\\) (\\(\\beta_1=0.9,\\beta_2=0.999\\)), \\(x_{k+1}=x_k-\\alpha\\,\\hat m_k/(\\sqrt{\\hat v_k}+10^{-8})\\) componentwise.</li>
      <li><b>Armijo backtracking:</b> \\(t\\leftarrow 1\\); halve \\(t\\) until \\(f(x-t\\nabla f)\\le f(x)-10^{-4}t\\|\\nabla f\\|^2\\).</li></ul>
      <p>Benchmarks: Rosenbrock (curved valley, minimizer (1,1)), ill-conditioned quadratic (\\(\\kappa=25\\)), Himmelblau (four minimizers) and Rastrigin (highly multimodal, global minimizer 0).</p>`,
      method: `<p><b>Two-step inertial proximal point algorithm.</b> This is the scheme studied by Iyiola and Shehu (Appl. Numer. Math., 2022) for finding a zero of a maximal monotone operator \\(A\\). Here \\(A=\\nabla f\\):</p>
      \\[x_{n+1}=J_{\\lambda A}(y_n),\\qquad y_{n+1}=x_{n+1}+\\theta(x_{n+1}-x_n)+\\delta(x_n-x_{n-1}),\\]
      <p>where \\(J_{\\lambda A}=(I+\\lambda A)^{-1}\\) is the resolvent (the proximal map of \\(\\lambda f\\)). Each resolvent is computed by solving \\(z+\\lambda\\nabla f(z)=y_n\\) with a damped Newton iteration. The second inertial term \\(\\delta(x_n-x_{n-1})\\) is what distinguishes the two-step scheme from one-step inertial methods. The paper proves weak convergence and an \\(O(1/n)\\) rate for monotone \\(A\\) under its stated conditions on \\(\\theta,\\delta\\). The convex quadratic is the setting where those hypotheses hold. On the non-convex functions, \\(\\nabla f\\) is not monotone, so the run is exploratory only.</p>
      <p>Each algorithm runs from the same start until \\(\\|\\nabla f(x_k)\\|<\\)tol, the iteration limit, or divergence (\\(|x|>10^6\\) or non-finite values). Contours show \\(\\log(f-f^*+10^{-3})\\) on a 160×160 grid with marching-squares level lines; the surface uses height \\(\\log(1+f-f^*)\\) with painter's-algorithm rendering.</p>
      <p>For an \\(L\\)-smooth convex \\(f\\), gradient descent with \\(\\eta\\le1/L\\) guarantees \\(f(x_k)-f^*=O(1/k)\\) and Nesterov's method \\(O(1/k^2)\\) (with appropriate parameter schedules). The fixed-\\(\\beta\\) variants here are the common practical forms; guarantees do not apply to the non-convex benchmarks.</p>`,
      implementation: `<p>Analytic gradients are coded for each benchmark. The comparison table reports iterations, gradient and function evaluations (including backtracking), final value, gradient norm and distance to the nearest known minimizer. Exports: trajectories as CSV, contour and surface as PNG, convergence plot as SVG.</p>`,
      limitations: `<ul><li>Two-dimensional, deterministic, unconstrained problems only.</li><li>Iteration counts are not a complete measure of cost; see the evaluation counts.</li><li>Results depend strongly on step sizes; a method "losing" here may win with tuned parameters.</li><li>The two-step inertial proximal point method follows the published iteration; the gradient, momentum, Nesterov, Adam and Armijo methods are standard baselines for comparison. The paper's monotone-operator setting is far more general than these two-dimensional smooth examples.</li></ul>`,
      references: ["Y. Nesterov, <i>Lectures on Convex Optimization</i>, 2nd ed., Springer, 2018.", "B.T. Polyak, Some methods of speeding up the convergence of iteration methods, <i>USSR Comput. Math. Math. Phys.</i> 4 (1964) 1–17.", "D.P. Kingma, J. Ba, Adam: A method for stochastic optimization, ICLR 2015.", "J. Nocedal, S.J. Wright, <i>Numerical Optimization</i>, 2nd ed., Springer, 2006.", "O.S. Iyiola, Y. Shehu, Convergence results of two-step inertial proximal point algorithm, <i>Appl. Numer. Math.</i> 182 (2022) 57–75 (the implemented two-step scheme)."]
    }
  });
})();
