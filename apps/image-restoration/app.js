/* Application 5: Image Restoration and Inverse Problems */
(function () {
  "use strict";
  const L = window.OSILab, h = L.h, N = 128;
  function sampleImage() {
    const c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d");
    const grd = g.createLinearGradient(0, 0, N, N); grd.addColorStop(0, "#1b1b1b"); grd.addColorStop(1, "#5a5a5a"); g.fillStyle = grd; g.fillRect(0, 0, N, N);
    g.fillStyle = "#e8e8e8"; g.beginPath(); g.arc(40, 42, 22, 0, 7); g.fill();
    g.fillStyle = "#a0a0a0"; g.fillRect(70, 18, 40, 28);
    g.strokeStyle = "#ffffff"; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(72 + i * 7, 60); g.lineTo(72 + i * 7, 100); g.stroke(); }
    g.fillStyle = "#cfcfcf"; g.beginPath(); g.moveTo(16, 116); g.lineTo(44, 72); g.lineTo(62, 116); g.closePath(); g.fill();
    g.fillStyle = "#ffffff"; g.font = "bold 20px Georgia, serif"; g.fillText("OSI", 76, 122);
    return toGray(g.getImageData(0, 0, N, N));
  }
  function toGray(id) { const u = new Float64Array(N * N); for (let i = 0; i < N * N; i++) u[i] = (0.299 * id.data[4 * i] + 0.587 * id.data[4 * i + 1] + 0.114 * id.data[4 * i + 2]) / 255; return u; }
  function kernelFFT(type, s) {
    const re = new Float64Array(N * N), im = new Float64Array(N * N); let sum = 0;
    const R = type === "gauss" ? Math.ceil(3 * s) : Math.ceil(s);
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
      let w = 0;
      if (type === "gauss") w = Math.exp(-(x * x + y * y) / (2 * s * s));
      else if (type === "motion") w = y === 0 && Math.abs(x) <= s / 2 ? 1 : 0;
      else w = Math.abs(x) <= s / 2 && Math.abs(y) <= s / 2 ? 1 : 0;
      if (w) { re[((y + N) % N) * N + ((x + N) % N)] += w; sum += w; }
    }
    for (let i = 0; i < N * N; i++) re[i] /= sum;
    L.fft2(re, im, N, false); return { re, im };
  }
  function conv(u, K, adj) { // periodic convolution via FFT (adj: with conj kernel)
    const re = Float64Array.from(u), im = new Float64Array(N * N); L.fft2(re, im, N, false);
    for (let i = 0; i < N * N; i++) { const kr = K.re[i], ki = adj ? -K.im[i] : K.im[i]; const r = re[i] * kr - im[i] * ki; im[i] = re[i] * ki + im[i] * kr; re[i] = r; }
    L.fft2(re, im, N, true); return re;
  }
  function psnr(u, v) { let s = 0; for (let i = 0; i < u.length; i++) s += (u[i] - v[i]) ** 2; return 10 * Math.log10(1 / (s / u.length)); }
  function snr(u, v) { let a = 0, b = 0; for (let i = 0; i < u.length; i++) { a += u[i] * u[i]; b += (u[i] - v[i]) ** 2; } return 10 * Math.log10(a / b); }
  function ssim(x, y) { // 7x7 uniform windows, C1=(0.01)^2, C2=(0.03)^2, mean over valid windows
    const r = 3, C1 = 1e-4, C2 = 9e-4; let acc = 0, cnt = 0;
    for (let cy = r; cy < N - r; cy += 2) for (let cx = r; cx < N - r; cx += 2) {
      let mx = 0, my = 0, sxx = 0, syy = 0, sxy = 0, n = 0;
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const k = (cy + j) * N + cx + i; mx += x[k]; my += y[k]; n++; }
      mx /= n; my /= n;
      for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const k = (cy + j) * N + cx + i; const a = x[k] - mx, b = y[k] - my; sxx += a * a; syy += b * b; sxy += a * b; }
      sxx /= n - 1; syy /= n - 1; sxy /= n - 1;
      acc += ((2 * mx * my + C1) * (2 * sxy + C2)) / ((mx * mx + my * my + C1) * (sxx + syy + C2)); cnt++;
    }
    return acc / cnt;
  }
  L.register("image-restoration", {
    title: "Image Restoration and Inverse Problems",
    subtitle: "Blur and corrupt an image, then recover it with regularized reconstruction: Tikhonov filtering, Landweber iteration, and ISTA/FISTA for ℓ1-regularized least squares.",
    badge: "Research model, standard algorithms",
    build(root) {
      const S = { blur: "gauss", bs: 1.6, noise: 0.01, seed: 7, lamT: 0.01, sig: 0.0005, iters: 150, methods: { tik: true, land: true, ista: true, fista: true } };
      let u = sampleImage(), K, a, results = [];
      const ctrl = h("div", { class: "lab-controls" }), out = h("div", { class: "lab-output" });
      root.appendChild(h("div", { class: "lab-grid" }, [ctrl, out]));
      const file = h("input", { type: "file", accept: "image/*", "aria-label": "Upload an image" });
      file.addEventListener("change", () => {
        const f = file.files[0]; if (!f) return;
        const img = new Image(); img.onload = () => { const c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d"); const s = Math.min(img.width, img.height); g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, N, N); u = toGray(g.getImageData(0, 0, N, N)); URL.revokeObjectURL(img.src); run(); };
        img.onerror = () => out.prepend(L.note("That file could not be read as an image.", "warn"));
        img.src = URL.createObjectURL(f);
      });
      const sbt = L.select("Blur operator P", [["gauss", "Gaussian blur"], ["motion", "Horizontal motion blur"], ["box", "Uniform (box) blur"]], S.blur, v => { S.blur = v; run(); });
      const sbs = L.slider("Blur width (σ or length, pixels)", 0.5, 9, 0.1, S.bs, v => { S.bs = v; run(); }, v => v.toFixed(1));
      const sn = L.slider("Noise standard deviation", 0, 0.1, 0.001, S.noise, v => { S.noise = v; run(); }, v => v.toFixed(3));
      const sl = L.slider("Tikhonov parameter λ (log₁₀)", -5, 0, 0.1, Math.log10(S.lamT), v => { S.lamT = Math.pow(10, v); run(); }, v => Math.pow(10, v).toPrecision(2));
      const ss = L.slider("ℓ1 weight σ (log₁₀)", -6, -1, 0.1, Math.log10(S.sig), v => { S.sig = Math.pow(10, v); run(); }, v => Math.pow(10, v).toPrecision(2));
      const si = L.slider("Iterations (iterative methods)", 10, 600, 10, S.iters, v => { S.iters = v; run(); });
      const fs = h("fieldset", { class: "lab-fs" }, [h("legend", {}, ["Methods"]), L.check("Tikhonov (FFT, closed form)", true, v => { S.methods.tik = v; run(); }), L.check("Landweber (unregularized)", true, v => { S.methods.land = v; run(); }), L.check("ISTA, ℓ1", true, v => { S.methods.ista = v; run(); }), L.check("FISTA, ℓ1", true, v => { S.methods.fista = v; run(); })]);
      ctrl.append(h("div", { class: "lab-ctrl" }, [h("label", {}, [h("span", {}, ["Image (uses a built-in sample by default)"])]), file]), L.button("Use sample image", () => { u = sampleImage(); file.value = ""; run(); }, "ghost"), sbt, sbs, sn, sl, ss, si, fs,
        h("div", { class: "lab-actions" }, [L.button("New noise", () => { S.seed++; run(); }), L.button("Reset", reset, "ghost"), L.button("PNG (panel)", png), L.button("CSV (metrics)", csv), L.button("Plot SVG", () => L.downloadSVG("restoration-psnr.svg", pl.querySelector("svg")))]));
      const gridEl = h("div", { class: "lab-imgs" }), pl = h("div", { class: "lab-plot" }), tbl = h("div", { class: "lab-table-wrap" }), info = h("div", { class: "lab-info" });
      out.append(info, gridEl, tbl, pl);
      function reset() { Object.assign(S, { blur: "gauss", bs: 1.6, noise: 0.01, lamT: 0.01, sig: 0.0005, iters: 150 }); sbt.set("gauss"); sbs.set(1.6); sn.set(0.01); sl.set(-2); ss.set(Math.log10(0.0005)); si.set(150); u = sampleImage(); run(); }
      function imgCanvas(v, label, sub) {
        const c = h("canvas", { width: N, height: N, class: "lab-img" }); const g = c.getContext("2d"), id = g.createImageData(N, N);
        for (let i = 0; i < N * N; i++) { const q = Math.max(0, Math.min(255, Math.round(v[i] * 255))); id.data[4 * i] = id.data[4 * i + 1] = id.data[4 * i + 2] = q; id.data[4 * i + 3] = 255; }
        g.putImageData(id, 0, 0); c.setAttribute("aria-label", label);
        return h("figure", {}, [c, h("figcaption", { html: "<b>" + label + "</b>" + (sub ? "<br>" + sub : "") })]);
      }
      function run() {
        const t0 = performance.now();
        K = kernelFFT(S.blur, S.bs);
        const rnd = L.rng(S.seed * 7919);
        a = conv(u, K, false); for (let i = 0; i < N * N; i++) a[i] += S.noise * rnd.normal();
        let Lc = 0; for (let i = 0; i < N * N; i++) Lc = Math.max(Lc, K.re[i] ** 2 + K.im[i] ** 2);
        const tau = 1 / Lc;
        results = [];
        if (S.methods.tik) {
          const re = Float64Array.from(a), im = new Float64Array(N * N); L.fft2(re, im, N, false);
          for (let i = 0; i < N * N; i++) { const kr = K.re[i], ki = K.im[i], d = kr * kr + ki * ki + S.lamT; const r = (kr * re[i] + ki * im[i]) / d, q = (kr * im[i] - ki * re[i]) / d; re[i] = r; im[i] = q; }
          L.fft2(re, im, N, true); results.push({ key: "tik", name: "Tikhonov (λ = " + S.lamT.toPrecision(2) + ")", x: re, hist: null });
        }
        const iterative = (key, name, prox, fast) => {
          let x = Float64Array.from(a), xo = Float64Array.from(a), y = Float64Array.from(a), t = 1; const hist = [];
          for (let k = 0; k < S.iters; k++) {
            const r = conv(y, K, false); for (let i = 0; i < N * N; i++) r[i] -= a[i];
            const gr = conv(r, K, true);
            xo.set(x);
            for (let i = 0; i < N * N; i++) x[i] = prox(y[i] - tau * gr[i]);
            if (fast) { const tn = (1 + Math.sqrt(1 + 4 * t * t)) / 2; for (let i = 0; i < N * N; i++) y[i] = x[i] + ((t - 1) / tn) * (x[i] - xo[i]); t = tn; } else y.set(x);
            if (k % 2 === 0 || k === S.iters - 1) hist.push([k + 1, psnr(u, x)]);
          }
          results.push({ key, name, x, hist });
        };
        const soft = th => v => v > th ? v - th : v < -th ? v + th : 0;
        if (S.methods.land) iterative("land", "Landweber", v => v, false);
        if (S.methods.ista) iterative("ista", "ISTA ℓ1 (σ = " + S.sig.toPrecision(2) + ")", soft(tau * S.sig), false);
        if (S.methods.fista) iterative("fista", "FISTA ℓ1 (σ = " + S.sig.toPrecision(2) + ")", soft(tau * S.sig), true);
        gridEl.innerHTML = "";
        gridEl.append(imgCanvas(u, "Original u"), imgCanvas(a, "Observed a = Pu + noise", "PSNR " + psnr(u, a).toFixed(2) + " dB"));
        results.forEach(r => { r.psnr = psnr(u, r.x); r.snr = snr(u, r.x); r.ssim = ssim(u, r.x); gridEl.append(imgCanvas(r.x, r.name, "PSNR " + r.psnr.toFixed(2) + " dB · SSIM " + r.ssim.toFixed(3))); });
        const base = { psnr: psnr(u, a), snr: snr(u, a), ssim: ssim(u, a) };
        tbl.innerHTML = "<table class='lab-table'><caption>Reconstruction quality (higher is better)</caption><thead><tr><th>Image</th><th>PSNR (dB)</th><th>SNR (dB)</th><th>SSIM</th></tr></thead><tbody><tr><td>Observed (degraded)</td><td>" + base.psnr.toFixed(2) + "</td><td>" + base.snr.toFixed(2) + "</td><td>" + base.ssim.toFixed(3) + "</td></tr>" + results.map(r => "<tr><td>" + r.name + "</td><td>" + r.psnr.toFixed(2) + "</td><td>" + r.snr.toFixed(2) + "</td><td>" + r.ssim.toFixed(3) + "</td></tr>").join("") + "</tbody></table>";
        const ser = results.filter(r => r.hist).map((r, i) => ({ name: r.name, x: r.hist.map(p => p[0]), y: r.hist.map(p => p[1]), color: L.palette[i + 1] }));
        if (ser.length) L.linePlot(pl, { series: ser, xlabel: "iteration", ylabel: "PSNR (dB)", title: "Reconstruction PSNR versus iteration", height: 260 }); else pl.innerHTML = "";
        info.innerHTML = ""; info.appendChild(L.note("Image " + N + "×" + N + " (grayscale, intensities in [0,1]); periodic boundary conditions; step τ = 1/‖P‖² = " + tau.toFixed(3) + ". Computed in " + (performance.now() - t0).toFixed(0) + " ms."));
        if (S.methods.land && S.noise > 0 && S.iters > 200) info.appendChild(L.note("Landweber has no regularization: with noisy data its error first decreases and then grows (semi-convergence). The iteration count acts as the regularization parameter.", "tip"));
      }
      function png() {
        const figs = [...gridEl.querySelectorAll("canvas")]; const cols = 3, rows = Math.ceil(figs.length / cols), pad = 24;
        const c = document.createElement("canvas"); c.width = cols * (N * 2 + 10); c.height = rows * (N * 2 + pad + 10); const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingEnabled = false; g.font = "12px sans-serif"; g.fillStyle = "#13294b";
        figs.forEach((f, i) => { const x = (i % cols) * (N * 2 + 10), y = Math.floor(i / cols) * (N * 2 + pad + 10); g.drawImage(f, x + 5, y + 5, N * 2, N * 2); g.fillText(f.getAttribute("aria-label").slice(0, 40), x + 5, y + N * 2 + 20); });
        L.downloadCanvas("image-restoration.png", c);
      }
      function csv() {
        const rows = [["observed", "", psnr(u, a), snr(u, a), ssim(u, a)]];
        results.forEach(r => { rows.push([r.name, "final", r.psnr, r.snr, r.ssim]); (r.hist || []).forEach(p => rows.push([r.name, p[0], p[1], "", ""])); });
        L.downloadCSV("image-restoration-metrics.csv", ["method", "iteration", "PSNR_dB", "SNR_dB", "SSIM"], rows);
      }
      { const _run = run; let tmr = null; run = () => { clearTimeout(tmr); tmr = setTimeout(_run, 90); }; _run(); }
    },
    docs: {
      background: `<p>Image deblurring is a classical <b>ill-posed inverse problem</b>: the blur operator \\(P\\) damps high spatial frequencies, so naive inversion amplifies noise without bound. Regularization replaces exact inversion by a stable approximation that balances data fidelity against prior information about the image. This connects directly to Professor Iyiola's research on operator splitting and proximal algorithms, where image recovery is a recurring application.</p>`,
      equations: `<p>Observation model: \\(a=Pu+\\varepsilon\\), with \\(P\\) a periodic convolution and \\(\\varepsilon\\) Gaussian noise.</p>
      <ul><li><b>Tikhonov:</b> \\(\\min_u \\tfrac12\\|Pu-a\\|_2^2+\\tfrac{\\lambda}{2}\\|u\\|_2^2\\), solved exactly in Fourier space: \\(\\hat u=\\overline{\\hat P}\\,\\hat a/(|\\hat P|^2+\\lambda)\\).</li>
      <li><b>ℓ1-regularized least squares</b> (as in the research statement): \\(\\min_{u}\\ \\tfrac12\\|Pu-a\\|_2^2+\\sigma\\|u\\|_1\\).</li>
      <li><b>Landweber:</b> gradient descent on \\(\\tfrac12\\|Pu-a\\|^2\\) with no penalty; the iteration count regularizes.</li></ul>`,
      method: `<p><b>ISTA</b> (forward-backward splitting): \\(u_{k+1}=\\operatorname{prox}_{\\tau\\sigma\\|\\cdot\\|_1}\\big(u_k-\\tau P^{\\top}(Pu_k-a)\\big)\\), with soft-thresholding \\(\\operatorname{prox}(v)=\\operatorname{sign}(v)\\max(|v|-\\tau\\sigma,0)\\) and \\(\\tau=1/\\|P\\|^2\\). <b>FISTA</b> adds Nesterov-type extrapolation \\(y_{k+1}=u_{k+1}+\\frac{t_k-1}{t_{k+1}}(u_{k+1}-u_k)\\), \\(t_{k+1}=\\tfrac{1+\\sqrt{1+4t_k^2}}2\\), improving the objective rate from \\(O(1/k)\\) to \\(O(1/k^2)\\).</p>
      <p>All convolutions use the 2-D FFT (exact for periodic boundaries). Metrics: PSNR \\(=10\\log_{10}(1/\\mathrm{MSE})\\); SNR \\(=10\\log_{10}(\\|u\\|^2/\\|u-\\hat u\\|^2)\\); SSIM computed with 7×7 uniform windows (Wang et al. 2004 constants), averaged over windows.</p>`,
      implementation: `<p>Images are converted to 128×128 grayscale. Uploaded images stay in the browser and are never transmitted. The noise generator is seeded for reproducibility. Exports: a PNG panel of all images, CSV of metrics and PSNR histories, SVG of the PSNR plot.</p>`,
      limitations: `<ul><li>The ℓ1 penalty on pixel values promotes sparse (mostly dark) images; for natural images, sparsity in a transform domain or total variation is usually preferable. It is included because it is the model problem used in the research statement.</li><li>Periodic boundary conditions can create edge artefacts on non-periodic images.</li><li>This demonstration does not implement the author's published Mann-type or inertial algorithms; reported SNR values in publications are not reproduced here.</li></ul>`,
      references: ["A. Beck, M. Teboulle, A fast iterative shrinkage-thresholding algorithm for linear inverse problems, <i>SIAM J. Imaging Sci.</i> 2 (2009) 183–202.", "P.C. Hansen, J.G. Nagy, D.P. O'Leary, <i>Deblurring Images: Matrices, Spectra, and Filtering</i>, SIAM, 2006.", "Z. Wang, A.C. Bovik, H.R. Sheikh, E.P. Simoncelli, Image quality assessment: from error visibility to structural similarity, <i>IEEE Trans. Image Process.</i> 13 (2004) 600–612.", "A.R. Eze, M.U. Wickramasinghe, T.O. Alakoya, O.T. Mewomo, O.S. Iyiola, An enhanced Mann-type algorithm ... applications in image recovery, <i>J. Comput. Appl. Math.</i> 487 (2026) 117722 (research context)."]
    }
  });
})();
