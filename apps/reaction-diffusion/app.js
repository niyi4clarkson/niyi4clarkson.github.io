/* Application 2: Reaction-Diffusion Pattern Simulator: classical Gray–Scott (explicit Euler) and
   space-fractional Gray–Scott advanced with the second-order ETD-RDP scheme (spectral fractional Laplacian). */
(function () {
  "use strict";
  const L = window.OSILab, h = L.h;
  const PRESETS = {
    mitosis: { F: 0.0367, k: 0.0649, label: "Mitosis (self-replicating spots)" },
    coral: { F: 0.0545, k: 0.062, label: "Coral growth" },
    spots: { F: 0.035, k: 0.065, label: "Stable spots" },
    worms: { F: 0.078, k: 0.061, label: "Worms / stripes" },
    maze: { F: 0.029, k: 0.057, label: "Labyrinth" },
    waves: { F: 0.014, k: 0.045, label: "Travelling waves" }
  };
  /* in-place iterative radix-2 FFT on (re, im) of length n (power of two); inv = true for the inverse (scaled) */
  function fft1(re, im, n, inv) {
    for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = 2 * Math.PI / len * (inv ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang), half = len >> 1;
      for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = 0; k < half; k++) { const a = i + k, b = a + half, xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } }
    }
    if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  function fft2(re, im, N, inv) {
    const r = new Float64Array(N), c = new Float64Array(N);
    for (let y = 0; y < N; y++) { const o = y * N; for (let x = 0; x < N; x++) { r[x] = re[o + x]; c[x] = im[o + x]; } fft1(r, c, N, inv); for (let x = 0; x < N; x++) { re[o + x] = r[x]; im[o + x] = c[x]; } }
    for (let x = 0; x < N; x++) { for (let y = 0; y < N; y++) { r[y] = re[y * N + x]; c[y] = im[y * N + x]; } fft1(r, c, N, inv); for (let y = 0; y < N; y++) { re[y * N + x] = r[y]; im[y * N + x] = c[y]; } }
  }
  L.register("reaction-diffusion", {
    title: "Reaction-Diffusion Pattern Simulator",
    subtitle: "Gray–Scott patterns with classical diffusion, or with space-fractional super-diffusion advanced by the ETD-RDP exponential integrator used in Professor Iyiola's research.",
    badge: "Research method: space-fractional ETD-RDP",
    build(root) {
      const S = { mode: "frac", alpha: 1.6, N: 128, Du: 1.0, Dv: 0.5, F: 0.0545, k: 0.062, dt: 1.0, speed: 6, cmap: "navygold", ic: "square", show: "v", running: true };
      let u, v, u2, v2, t = 0, raf = null, img, lut = L.cmapLUT(S.cmap), hist = { t: [], mv: [] };
      const ctrl = h("div", { class: "lab-controls" }), out = h("div", { class: "lab-output" });
      root.appendChild(h("div", { class: "lab-grid" }, [ctrl, out]));
      const canvas = h("canvas", { class: "lab-canvas", width: S.N, height: S.N, "aria-label": "Gray–Scott simulation; click or drag to add chemical V" });
      const stat = h("div", { class: "lab-info", "aria-live": "off" });
      const plot = h("div", { class: "lab-plot" });
      out.append(h("div", { class: "lab-canvas-wrap" }, [canvas]), stat, plot);
      const f4 = v => v.toFixed(4), f2 = v => v.toFixed(2);
      const pre = L.select("Pattern preset", [["", "Custom"]].concat(Object.keys(PRESETS).map(k => [k, PRESETS[k].label])), "coral", k => { const p = PRESETS[k]; if (!p) return; S.F = p.F; S.k = p.k; sF.set(S.F); sk.set(S.k); });
      const smode = L.select("Model and method", [["frac", "Space-fractional, ETD-RDP (research method)"], ["classic", "Classical diffusion, explicit Euler"]], S.mode, v => { S.mode = v; if (v === "frac" && (S.N & (S.N - 1))) { S.N = 128; sN.set("128"); } vis(); check(); init(); });
      const sal = L.slider("Fractional order α of (−Δ)^{α/2}", 1.1, 2, 0.05, S.alpha, v => { S.alpha = v; }, f2);
      const sF = L.slider("Feed rate F", 0.005, 0.1, 0.0005, S.F, v => { S.F = v; pre.set(""); }, f4);
      const sk = L.slider("Kill rate k", 0.03, 0.075, 0.0005, S.k, v => { S.k = v; pre.set(""); }, f4);
      const sDu = L.slider("Diffusion D_u", 0.2, 1.2, 0.01, S.Du, v => { S.Du = v; check(); }, f2);
      const sDv = L.slider("Diffusion D_v", 0.05, 1.0, 0.01, S.Dv, v => { S.Dv = v; check(); }, f2);
      const sdt = L.slider("Time step Δt", 0.1, 1.2, 0.05, S.dt, v => { S.dt = v; check(); }, f2);
      const ssp = L.slider("Steps per frame (speed)", 1, 40, 1, S.speed, v => { S.speed = v; });
      const sN = L.select("Grid size", [["96", "96 × 96"], ["128", "128 × 128"], ["160", "160 × 160"], ["200", "200 × 200"], ["256", "256 × 256"]], "128", v => { S.N = +v; if (S.mode === "frac" && (S.N & (S.N - 1))) { S.N = 128; sN.set("128"); } init(); });
      const sic = L.select("Initial condition", [["square", "Central square"], ["spots", "Random spots"], ["noise", "Random noise"], ["ring", "Ring"]], S.ic, v => { S.ic = v; init(); });
      const scm = L.select("Colour map", L.cmaps.map(c => [c, c]), S.cmap, v => { S.cmap = v; lut = L.cmapLUT(v); draw(); });
      const sshow = L.select("Display", [["v", "Concentration v"], ["u", "Concentration u"]], "v", v => { S.show = v; draw(); });
      const warn = h("div");
      const bPlay = L.button("Pause", () => { S.running = !S.running; bPlay.textContent = S.running ? "Pause" : "Play"; if (S.running) loop(); });
      function vis() { sal.style.display = S.mode === "frac" ? "" : "none"; }
      ctrl.append(smode, sal, pre, sF, sk, sDu, sDv, sdt, ssp, sN, sic, scm, sshow, warn,
        h("div", { class: "lab-actions" }, [bPlay, L.button("Restart", () => init()), L.button("Reset all", resetAll, "ghost"), L.button("PNG", () => L.downloadCanvas("gray-scott_t" + Math.round(t) + ".png", canvas)), L.button("CSV (v field)", csv), L.button("Plot SVG", () => plot.querySelector("svg") && L.downloadSVG("gray-scott-mean-v.svg", plot.querySelector("svg")))]));
      function check() {
        warn.innerHTML = "";
        if (S.mode === "frac") { warn.appendChild(L.note("ETD-RDP treats diffusion exactly in Fourier space through the L-stable rational function r(z), so there is no diffusive step-size limit. Grid sizes must be powers of two (96, 160 and 200 switch to 128).")); return; }
        const lam = 1.6 * S.dt * Math.max(S.Du, S.Dv);
        if (lam >= 1.9) warn.appendChild(L.note("Explicit Euler stability requires Δt·max(D)·1.6 &lt; 2 for this 9-point Laplacian (currently " + lam.toFixed(2) + "). Reduce Δt or the diffusion coefficients.", "warn"));
      }
      function resetAll() { Object.assign(S, { mode: "frac", alpha: 1.6, Du: 1.0, Dv: 0.5, F: 0.0545, k: 0.062, dt: 1, speed: 6, ic: "square" }); smode.set("frac"); sal.set(1.6); if (S.N & (S.N - 1)) { S.N = 128; sN.set("128"); } vis(); sF.set(S.F); sk.set(S.k); sDu.set(S.Du); sDv.set(S.Dv); sdt.set(S.dt); ssp.set(S.speed); sic.set("square"); pre.set("coral"); check(); init(); }
      function init() {
        const N = S.N; canvas.width = N; canvas.height = N;
        u = new Float32Array(N * N).fill(1); v = new Float32Array(N * N); u2 = new Float32Array(N * N); v2 = new Float32Array(N * N);
        const rnd = L.rng(20261212);
        const put = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const i = ((cy + y + N) % N) * N + ((cx + x + N) % N); u[i] = 0.5; v[i] = 0.25; } };
        if (S.ic === "square") put(N >> 1, N >> 1, Math.max(4, N / 16 | 0));
        if (S.ic === "spots") for (let s = 0; s < 14; s++) put(rnd() * N | 0, rnd() * N | 0, 3);
        if (S.ic === "noise") for (let i = 0; i < N * N; i++) { if (rnd() < 0.08) { u[i] = 0.5; v[i] = 0.25 + 0.1 * rnd(); } }
        if (S.ic === "ring") for (let a = 0; a < 360; a += 3) { const r = N / 5; put((N / 2 + r * Math.cos(a * Math.PI / 180)) | 0, (N / 2 + r * Math.sin(a * Math.PI / 180)) | 0, 1); }
        for (let i = 0; i < N * N; i++) v[i] += 0.01 * (rnd() - 0.5) * (v[i] > 0 ? 1 : 0);
        img = canvas.getContext("2d").createImageData(N, N); t = 0; hist = { t: [], mv: [] };
        draw(); if (S.running) loop();
      }
      /* ETD-RDP step in Fourier space for u_t + A u = f(u), A = c·D·(−Δ)^{α/2} (spectral, periodic):
           predictor  û* = (I + hA)^{-1}(û + h f̂(u))
           corrector  û⁺ = (I + hA/3)^{-1}(9û + 2h f̂(u) + h f̂(u*)) − (I + hA/4)^{-1}(8û + (3/2)h f̂(u) + (1/2)h f̂(u*))  */
      let W = null;
      function fracStep() {
        const N = S.N, n = N * N, h = S.dt, F = S.F, k = S.k, c = 0.3, al = S.alpha;
        if (!W || W.N !== N) W = { N, ur: new Float64Array(n), ui: new Float64Array(n), vr: new Float64Array(n), vi: new Float64Array(n), fr: new Float64Array(n), fi: new Float64Array(n), gr: new Float64Array(n), gi: new Float64Array(n), pr: new Float64Array(n), pi: new Float64Array(n), qr: new Float64Array(n), qi: new Float64Array(n), sym: null, al: -1 };
        if (W.al !== al) { W.sym = new Float64Array(n); for (let y = 0; y < N; y++) { const ky = 2 * Math.PI * (y <= N / 2 ? y : y - N) / N; for (let x = 0; x < N; x++) { const kx = 2 * Math.PI * (x <= N / 2 ? x : x - N) / N; W.sym[y * N + x] = c * Math.pow(kx * kx + ky * ky, al / 2); } } W.al = al; }
        const { ur, ui, vr, vi, fr, fi, gr, gi, pr, pi, qr, qi, sym } = W;
        for (let i = 0; i < n; i++) { const uvv = u[i] * v[i] * v[i]; ur[i] = u[i]; ui[i] = 0; vr[i] = v[i]; vi[i] = 0; fr[i] = -uvv + F * (1 - u[i]); fi[i] = 0; gr[i] = uvv - (F + k) * v[i]; gi[i] = 0; }
        fft2(ur, ui, N); fft2(vr, vi, N); fft2(fr, fi, N); fft2(gr, gi, N);
        for (let i = 0; i < n; i++) { const a = 1 / (1 + h * S.Du * sym[i]), b = 1 / (1 + h * S.Dv * sym[i]); pr[i] = (ur[i] + h * fr[i]) * a; pi[i] = (ui[i] + h * fi[i]) * a; qr[i] = (vr[i] + h * gr[i]) * b; qi[i] = (vi[i] + h * gi[i]) * b; }
        fft2(pr, pi, N, true); fft2(qr, qi, N, true);
        for (let i = 0; i < n; i++) { const us = pr[i], vs = qr[i], uvv = us * vs * vs; pr[i] = -uvv + F * (1 - us); pi[i] = 0; qr[i] = uvv - (F + k) * vs; qi[i] = 0; }
        fft2(pr, pi, N); fft2(qr, qi, N);
        for (let i = 0; i < n; i++) {
          const zu = h * S.Du * sym[i], zv = h * S.Dv * sym[i], a3 = 1 / (1 + zu / 3), a4 = 1 / (1 + zu / 4), b3 = 1 / (1 + zv / 3), b4 = 1 / (1 + zv / 4);
          const nur = a3 * (9 * ur[i] + 2 * h * fr[i] + h * pr[i]) - a4 * (8 * ur[i] + 1.5 * h * fr[i] + 0.5 * h * pr[i]);
          const nui = a3 * (9 * ui[i] + 2 * h * fi[i] + h * pi[i]) - a4 * (8 * ui[i] + 1.5 * h * fi[i] + 0.5 * h * pi[i]);
          const nvr = b3 * (9 * vr[i] + 2 * h * gr[i] + h * qr[i]) - b4 * (8 * vr[i] + 1.5 * h * gr[i] + 0.5 * h * qr[i]);
          const nvi = b3 * (9 * vi[i] + 2 * h * gi[i] + h * qi[i]) - b4 * (8 * vi[i] + 1.5 * h * gi[i] + 0.5 * h * qi[i]);
          ur[i] = nur; ui[i] = nui; vr[i] = nvr; vi[i] = nvi;
        }
        fft2(ur, ui, N, true); fft2(vr, vi, N, true);
        for (let i = 0; i < n; i++) { u[i] = ur[i]; v[i] = vr[i]; }
        t += h;
      }
      function step() {
        if (S.mode === "frac") return fracStep();
        const N = S.N, Du = S.Du, Dv = S.Dv, F = S.F, k = S.k, dt = S.dt;
        for (let y = 0; y < N; y++) {
          const ym = ((y - 1 + N) % N) * N, y0 = y * N, yp = ((y + 1) % N) * N;
          for (let x = 0; x < N; x++) {
            const xm = (x - 1 + N) % N, xp = (x + 1) % N, i = y0 + x;
            const lu = 0.2 * (u[y0 + xm] + u[y0 + xp] + u[ym + x] + u[yp + x]) + 0.05 * (u[ym + xm] + u[ym + xp] + u[yp + xm] + u[yp + xp]) - u[i];
            const lv = 0.2 * (v[y0 + xm] + v[y0 + xp] + v[ym + x] + v[yp + x]) + 0.05 * (v[ym + xm] + v[ym + xp] + v[yp + xm] + v[yp + xp]) - v[i];
            const uvv = u[i] * v[i] * v[i];
            u2[i] = u[i] + dt * (Du * lu - uvv + F * (1 - u[i]));
            v2[i] = v[i] + dt * (Dv * lv + uvv - (F + k) * v[i]);
          }
        }
        [u, u2] = [u2, u]; [v, v2] = [v2, v]; t += dt;
      }
      function draw() {
        if (!img) return; const N = S.N, d = img.data, fld = S.show === "v" ? v : u;
        let lo = Infinity, hi = -Infinity; for (let i = 0; i < N * N; i++) { const q = fld[i]; if (q < lo) lo = q; if (q > hi) hi = q; }
        const sc = hi > lo ? 255 / (hi - lo) : 0;
        for (let i = 0; i < N * N; i++) { const c = Math.max(0, Math.min(255, (fld[i] - lo) * sc | 0)) * 3; d[4 * i] = lut[c]; d[4 * i + 1] = lut[c + 1]; d[4 * i + 2] = lut[c + 2]; d[4 * i + 3] = 255; }
        canvas.getContext("2d").putImageData(img, 0, 0);
        let mv = 0; for (let i = 0; i < N * N; i++) mv += v[i]; mv /= N * N;
        stat.innerHTML = (S.mode === "frac" ? "Space-fractional, α = " + S.alpha.toFixed(2) + ", ETD-RDP &nbsp;·&nbsp; " : "Classical, explicit Euler &nbsp;·&nbsp; ") + "t = " + t.toFixed(0) + " &nbsp;·&nbsp; F = " + S.F.toFixed(4) + ", k = " + S.k.toFixed(4) + " &nbsp;·&nbsp; mean v = " + mv.toFixed(5) + " &nbsp;·&nbsp; range of " + S.show + ": [" + lo.toFixed(3) + ", " + hi.toFixed(3) + "]";
        if (!isFinite(mv)) { S.running = false; bPlay.textContent = "Play"; stat.appendChild(L.note("The solution became non-finite (numerical instability). Reduce Δt and press Restart.", "warn")); }
        return mv;
      }
      let frame = 0;
      function loop() {
        if (raf) cancelAnimationFrame(raf);
        const tick = () => {
          if (!S.running || !root.isConnected) { raf = null; return; }
          for (let s = 0; s < S.speed; s++) step();
          const mv = draw();
          if (++frame % 10 === 0) { hist.t.push(t); hist.mv.push(mv); if (hist.t.length > 600) { hist.t.shift(); hist.mv.shift(); } if (frame % 30 === 0) L.linePlot(plot, { series: [{ name: "mean v", x: hist.t, y: hist.mv }], xlabel: "time", ylabel: "spatial mean of v", height: 220, title: "Spatial mean of v over time" }); }
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }
      function paint(ev) {
        const r = canvas.getBoundingClientRect(), N = S.N;
        const cx = ((ev.clientX - r.left) / r.width * N) | 0, cy = ((ev.clientY - r.top) / r.height * N) | 0;
        for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { if (x * x + y * y > 9) continue; const i = ((cy + y + N) % N) * N + ((cx + x + N) % N); u[i] = 0.5; v[i] = 0.25; }
        if (!S.running) draw();
      }
      let down = false;
      canvas.addEventListener("pointerdown", e => { down = true; paint(e); });
      canvas.addEventListener("pointermove", e => { if (down) paint(e); });
      window.addEventListener("pointerup", () => down = false);
      function csv() {
        const N = S.N, stride = N > 128 ? 2 : 1, rows = [];
        for (let y = 0; y < N; y += stride) for (let x = 0; x < N; x += stride) rows.push([x, y, u[y * N + x], v[y * N + x]]);
        L.downloadCSV("gray-scott_t" + Math.round(t) + ".csv", ["i", "j", "u", "v"], rows);
      }
      vis(); check(); init();
      this.onShow = () => { if (S.running) loop(); };
    },
    docs: {
      background: `<p>Reaction-diffusion systems describe species that react locally and spread by diffusion. When the inhibitor diffuses faster than the activator, a uniform state can become unstable and spatial patterns (spots, stripes, labyrinths) emerge (Turing, 1952). The Gray–Scott model is a classical two-species example with a rich pattern catalogue (Pearson, 1993).</p>
      <p><b>Space-fractional (super-)diffusion.</b> Professor Iyiola's research on nonlinear space-fractional systems replaces the Laplacian by the nonlocal operator \\(-(-\\Delta)^{\\alpha/2}\\), \\(1<\\alpha\\le2\\), which models super-diffusion (Lévy-flight-type spreading). Smaller \\(\\alpha\\) damps short wavelengths less strongly and changes the patterns that form. Following that research, the default mode here advances the space-fractional Gray–Scott system with an exponential time-differencing scheme built on a rational approximation with real distinct poles (ETD-RDP). The research statement reports second-order temporal convergence for a two-dimensional space-fractional Gray–Scott benchmark with \\(\\alpha=1.6\\), the default order here.</p>`,
      equations: `\\[\\frac{\\partial u}{\\partial t}=-D_u\\,c\\,(-\\Delta)^{\\alpha/2}u-uv^2+F(1-u),\\qquad \\frac{\\partial v}{\\partial t}=-D_v\\,c\\,(-\\Delta)^{\\alpha/2}v+uv^2-(F+k)v,\\]
      <p>on a periodic square grid with unit spacing, feed rate \\(F\\), kill rate \\(k\\) and \\(c=0.3\\) (which makes \\(\\alpha=2\\) match the effective diffusion of the classical 9-point mode). The classical mode uses \\(\\alpha=2\\) with the discrete Laplacian. The uniform state \\((u,v)=(1,0)\\) is always a steady state.</p>`,
      method: `<p><b>Space-fractional mode (ETD-RDP).</b> Write the system as \\(U'+AU=f(U)\\). The fractional Laplacian is applied in Fourier space by its spectral symbol \\(|\\xi|^{\\alpha}\\), \\(\\xi\\in[-\\pi,\\pi]^2\\), so \\(A\\) is diagonal there. The variation-of-constants formula \\(U(t+h)=e^{-hA}U(t)+\\int_0^h e^{-(h-s)A}f(U(t+s))\\,ds\\) is approximated using the L-stable rational function with real distinct poles</p>
      \\[r(z)=\\frac{9}{1+z/3}-\\frac{8}{1+z/4}=1-z+\\tfrac{z^2}{2}+O(z^3),\\]
      <p>which gives the predictor–corrector scheme (one step of size \\(h\\))</p>
      \\[U^{*}=(I+hA)^{-1}\\big(U_n+h f(U_n)\\big),\\]
      \\[U_{n+1}=(I+\\tfrac{h}{3}A)^{-1}\\big(9U_n+2hf(U_n)+hf(U^{*})\\big)-(I+\\tfrac{h}{4}A)^{-1}\\big(8U_n+\\tfrac32 hf(U_n)+\\tfrac12 hf(U^{*})\\big).\\]
      <p>With \\(f=0\\) it reduces to \\(U_{n+1}=r(hA)U_n\\), and with \\(A=0\\) to Heun's (trapezoidal) method. The partial-fraction form replaces the matrix exponential by shifted linear solves; on this periodic grid those solves are exact divisions in Fourier space. There is no diffusive step-size restriction.</p>
      <p><b>Classical mode.</b> 9-point discrete Laplacian (weights 0.2, 0.05, −1) with explicit Euler. Stability requires \\(1.6\\,\\Delta t\\max(D_u,D_v)<2\\), and the interface warns when this is violated.</p>`,
      implementation: `<p>Fractional mode: a radix-2 complex FFT (written in plain JavaScript, no libraries) performs ten 2-D transforms per step on grids of size 128 or 256. Classical mode: <code>Float32Array</code> stencil updates. Several steps run per animation frame. Clicking or dragging on the canvas adds a perturbation. Exports: PNG of the field, CSV of \\((u,v)\\) on the grid, SVG of the spatial-mean time series.</p>`,
      limitations: `<ul><li>The fractional Laplacian is the spectral (Fourier) operator on a periodic domain. Published studies may use other boundary conditions and spatial discretizations, so this reproduces the time-stepping method, not a specific paper's test problems or tables.</li><li>Grid units are dimensionless and patterns are qualitative.</li><li>The classical mode uses forward Euler, which becomes unstable for large \\(\\Delta t\\).</li></ul>`,
      references: ["O.S. Iyiola, B.A. Wade, Exponential integrator methods for system of nonlinear space-fractional models with super-diffusion processes in pattern formation, <i>Comput. Math. Appl.</i> 75(10) (2018) 3719–3736.", "E.O. Asante-Asamani, A.Q.M. Khaliq, B.A. Wade, A real distinct poles exponential time differencing scheme for reaction–diffusion systems, <i>J. Comput. Appl. Math.</i> (2016).", "A.M. Turing, The chemical basis of morphogenesis, <i>Phil. Trans. R. Soc. B</i> 237 (1952) 37–72.", "J.E. Pearson, Complex patterns in a simple system, <i>Science</i> 261 (1993) 189–192."]
    }
  });
})();
