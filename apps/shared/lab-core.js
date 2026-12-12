/* =====================================================================
   Iyiola Computational Mathematics and Scientific AI Lab: shared core
   - numerical special functions (Gamma, Mittag-Leffler, Wright, Padé, FFT)
   - SVG line plots with PNG/SVG export
   - UI helpers and the common application "chrome" (tabs, docs)
   Vanilla JavaScript, no dependencies. KaTeX is used if present.
   ===================================================================== */
(function (global) {
  "use strict";
  const Lab = global.OSILab = global.OSILab || {};
  Lab.apps = Lab.apps || {};
  Lab.register = function (id, def) { def.id = id; Lab.apps[id] = def; };

  /* ------------------------------------------------------------------ */
  /*  Complex arithmetic (minimal)                                       */
  /* ------------------------------------------------------------------ */
  const C = {
    c: (re, im) => ({ re: re, im: im || 0 }),
    add: (a, b) => ({ re: a.re + b.re, im: a.im + b.im }),
    sub: (a, b) => ({ re: a.re - b.re, im: a.im - b.im }),
    mul: (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re }),
    div: (a, b) => { const d = b.re * b.re + b.im * b.im; return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d }; },
    exp: (a) => { const e = Math.exp(a.re); return { re: e * Math.cos(a.im), im: e * Math.sin(a.im) }; },
    abs: (a) => Math.hypot(a.re, a.im),
    arg: (a) => Math.atan2(a.im, a.re),
    /* principal power a^p, p real */
    pow: (a, p) => { const r = Math.hypot(a.re, a.im); if (r === 0) return { re: 0, im: 0 }; const t = Math.atan2(a.im, a.re) * p, m = Math.pow(r, p); return { re: m * Math.cos(t), im: m * Math.sin(t) }; }
  };
  Lab.C = C;

  /* ------------------------------------------------------------------ */
  /*  Gamma function family (Lanczos approximation, g = 7, n = 9)        */
  /* ------------------------------------------------------------------ */
  const LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function lgammaPos(x) { // x > 0.5
    x -= 1; let a = LG[0]; const t = x + 7.5;
    for (let i = 1; i < 9; i++) a += LG[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  /* returns {lg: log|Γ(x)|, sign: ±1}; sign 0 at poles */
  function lgammaSigned(x) {
    if (x > 0.5) return { lg: lgammaPos(x), sign: 1 };
    if (Number.isInteger(x)) return { lg: Infinity, sign: 0 };
    const s = Math.sin(Math.PI * x);
    const r = lgammaPos(1 - x);
    return { lg: Math.log(Math.PI / Math.abs(s)) - r, sign: s > 0 ? 1 : -1 };
  }
  function gamma(x) {
    if (Number.isInteger(x) && x <= 0) return NaN;
    if (Number.isInteger(x) && x > 0 && x < 171) { let f = 1; for (let i = 2; i < x; i++) f *= i; return f; }
    const g = lgammaSigned(x); return g.sign * Math.exp(g.lg);
  }
  function rgamma(x) { // 1/Γ(x), entire
    if (Number.isInteger(x) && x <= 0) return 0;
    const g = lgammaSigned(x); return g.sign * Math.exp(-g.lg);
  }
  Lab.gamma = gamma; Lab.rgamma = rgamma; Lab.lgammaSigned = lgammaSigned;

  /* ------------------------------------------------------------------ */
  /*  Generic power series with cancellation estimate                    */
  /*  term_k = z^k * coef(k), coef given in log form {lg, sign}          */
  /* ------------------------------------------------------------------ */
  function seriesEval(z, logCoef, maxTerms) {
    maxTerms = maxTerms || 3000;
    let sum = 0, comp = 0, sumAbs = 0, k = 0, small = 0;
    const lz = Math.log(Math.abs(z)), sz = z < 0 ? -1 : 1;
    for (k = 0; k < maxTerms; k++) {
      const c = logCoef(k);
      if (c.sign === 0) { continue; }
      const lgt = (k === 0 ? 0 : k * lz) + c.lg;
      if (lgt > 709) return { value: NaN, err: Infinity, terms: k, overflow: true };
      const t = c.sign * (k % 2 && sz < 0 ? -1 : 1) * (z === 0 && k > 0 ? 0 : Math.exp(lgt));
      const y = t - comp, s2 = sum + y; comp = (s2 - sum) - y; sum = s2; // Kahan
      sumAbs += Math.abs(t);
      if (k > 3 && Math.abs(t) <= 1e-17 * Math.max(Math.abs(sum), 1e-300)) { if (++small > 3) break; } else small = 0;
      if (z === 0 && k > 0) break;
    }
    const err = 2.2e-16 * sumAbs * Math.sqrt(k + 1) + (k >= maxTerms ? Infinity : 0);
    return { value: sum, err: err, terms: k };
  }
  Lab.seriesEval = seriesEval;

  /* ------------------------------------------------------------------ */
  /*  Mittag-Leffler function E_{α,β}(z), real z                         */
  /*  Method: Taylor series where it is well conditioned, otherwise       */
  /*  numerical inversion of the Laplace transform                       */
  /*     L[t^{β-1}E_{α,β}(z t^α)](s) = s^{α-β}/(s^α - z)                  */
  /*  on a parabolic Bromwich contour s(u)=μ(1+iu)^2 (trapezoidal rule,   */
  /*  Weideman–Trefethen parameters), plus residues (1/α)e^{s*}s*^{1-β}   */
  /*  of poles s* lying to the right of the contour (cf. Garrappa 2015).  */
  /* ------------------------------------------------------------------ */
  function mlSeries(z, a, b) { return seriesEval(z, k => { const g = lgammaSigned(a * k + b); return { lg: -g.lg, sign: g.sign }; }); }

  function mlContour(z, a, b, N) {
    N = N || 32;
    const h = 3 / N;
    let mu0 = Math.PI * N / 12;
    // poles of s^α = z on the principal sheet
    const poles = [];
    if (z !== 0) {
      const r = Math.pow(Math.abs(z), 1 / a), th0 = z > 0 ? 0 : Math.PI;
      for (let j = -3; j <= 3; j++) {
        const th = (th0 + 2 * Math.PI * j) / a;
        if (Math.abs(th) < Math.PI - 1e-12) poles.push({ re: r * Math.cos(th), im: r * Math.sin(th) });
      }
    }
    const rightOf = (p, mu) => p.re - (mu - p.im * p.im / (4 * mu));
    // choose μ keeping poles away from the contour
    const cands = [mu0, 0.6 * mu0, 1.4 * mu0, 0.4 * mu0, 1.9 * mu0];
    let mu = mu0, best = -1;
    for (const m of cands) {
      let dmin = Infinity;
      for (const p of poles) dmin = Math.min(dmin, Math.abs(rightOf(p, m)) / Math.max(1, Math.sqrt(m)));
      if (dmin > 0.6) { mu = m; best = dmin; break; }
      if (dmin > best) { best = dmin; mu = m; }
    }
    let acc = 0;
    for (let k = 0; k <= N; k++) {
      const u = k * h;
      const s = C.mul(C.c(mu, 0), C.mul(C.c(1, u), C.c(1, u)));
      const F = C.div(C.pow(s, a - b), C.sub(C.pow(s, a), C.c(z, 0)));
      const v = C.mul(C.mul(C.exp(s), F), C.c(1, u));
      acc += (k === 0 ? 0.5 : 1) * v.re;
    }
    let val = (2 * mu * h / Math.PI) * acc;
    let resid = 0;
    for (const p of poles) {
      if (rightOf(p, mu) > 0) {
        const res = C.mul(C.exp(p), C.pow(p, 1 - b));
        resid += res.re / a; // conjugate poles both included in loop, real parts add
      }
    }
    if (!isFinite(resid)) return { value: resid > 0 ? Infinity : NaN, err: Infinity, method: "contour", overflow: true };
    val += resid;
    return { value: val, err: 1e-15 * Math.exp(mu) * 10 + 1e-14 * Math.abs(val), method: "Laplace inversion (parabolic contour)", mu: mu, poleMargin: best };
  }

  function mittagLeffler(z, a, b) {
    if (!(a > 0) || a > 2.5 || !(b > 0)) return { value: NaN, err: Infinity, method: "invalid parameters", warning: "Requires 0 < α ≤ 2.5 and β > 0." };
    if (z === 0) return { value: rgamma(b), err: 0, method: "exact" };
    if (a === 1 && b === 1) return { value: Math.exp(z), err: 1e-16 * Math.exp(z), method: "exact (exponential)" };
    if (z > 0 && Math.pow(z, 1 / a) > 700) return { value: Infinity, err: Infinity, method: "overflow", warning: "E grows like exp(z^{1/α}); value exceeds double precision." };
    if (z > 0) { // all Taylor terms are positive: the series is perfectly conditioned
      const sp = mlSeries(z, a, b);
      return { value: sp.value, err: sp.err, method: "Taylor series (positive terms)", terms: sp.terms };
    }
    const s = Math.abs(z) < 2 ? mlSeries(z, a, b) : null;
    if (s && isFinite(s.value) && s.err <= 1e-13 * Math.max(Math.abs(s.value), 1e-3)) return { value: s.value, err: s.err, method: "Taylor series", terms: s.terms };
    const c = mlContour(z, a, b, 32);
    if (s && isFinite(s.value) && s.err < c.err) return { value: s.value, err: s.err, method: "Taylor series", terms: s.terms };
    return c;
  }
  Lab.mittagLeffler = mittagLeffler;
  Lab.mlSeries = mlSeries; Lab.mlContour = mlContour;

  /* Wright function W_{λ,μ}(z) = Σ z^k / (k! Γ(λk+μ)),  λ > -1  (series) */
  function wright(z, lam, mu) {
    if (!(lam > -1)) return { value: NaN, err: Infinity, method: "invalid", warning: "Requires λ > −1." };
    const r = seriesEval(z, k => { const g = lgammaSigned(lam * k + mu); return { lg: -g.lg - lgammaPos(k + 1), sign: g.sign }; }, 4000);
    r.method = "Taylor series (Kahan-compensated)";
    return r;
  }
  Lab.wright = wright;

  /* Miller–Ross function E_t(ν,a) = t^ν Σ (at)^k/Γ(ν+k+1) = t^ν E_{1,ν+1}(at), ν > -1, t > 0 */
  function millerRoss(t, nu, a) {
    if (!(t > 0)) return { value: t === 0 && nu > 0 ? 0 : NaN, err: 0, method: "t ≤ 0" };
    const m = mittagLeffler(a * t, 1, nu + 1);
    const f = Math.pow(t, nu);
    return { value: f * m.value, err: f * m.err, method: "t^ν·E_{1,ν+1}(at): " + m.method };
  }
  Lab.millerRoss = millerRoss;

  /* Padé [m/n] approximant from Taylor coefficients c[0..m+n] */
  function pade(c, m, n) {
    const cc = k => (k >= 0 && k < c.length ? c[k] : 0);
    const q = new Array(n + 1).fill(0); q[0] = 1;
    if (n > 0) {
      const A = [], rhs = [];
      for (let i = 1; i <= n; i++) { const row = []; for (let j = 1; j <= n; j++) row.push(cc(m + i - j)); A.push(row); rhs.push(-cc(m + i)); }
      const sol = solveLinear(A, rhs);
      if (!sol) return null;
      for (let j = 1; j <= n; j++) q[j] = sol[j - 1];
    }
    const p = [];
    for (let i = 0; i <= m; i++) { let s = 0; for (let j = 0; j <= Math.min(i, n); j++) s += q[j] * cc(i - j); p.push(s); }
    return { p: p, q: q, eval: x => horner(p, x) / horner(q, x) };
  }
  function horner(a, x) { let s = 0; for (let i = a.length - 1; i >= 0; i--) s = s * x + a[i]; return s; }
  function solveLinear(A, b) { // Gaussian elimination, partial pivoting
    const n = b.length, M = A.map((r, i) => r.concat([b[i]]));
    for (let k = 0; k < n; k++) {
      let p = k; for (let i = k + 1; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i;
      if (Math.abs(M[p][k]) < 1e-300) return null;
      [M[k], M[p]] = [M[p], M[k]];
      for (let i = k + 1; i < n; i++) { const f = M[i][k] / M[k][k]; for (let j = k; j <= n; j++) M[i][j] -= f * M[k][j]; }
    }
    const x = new Array(n);
    for (let i = n - 1; i >= 0; i--) { let s = M[i][n]; for (let j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
    return x;
  }
  Lab.pade = pade; Lab.solveLinear = solveLinear; Lab.horner = horner;
  /* real roots-free pole finder for small denominators: returns complex roots via Durand–Kerner */
  Lab.polyRoots = function (q) { // q[0] + q[1]x + ... ; returns array of {re,im}
    let n = q.length - 1; while (n > 0 && Math.abs(q[n]) < 1e-300) n--;
    if (n < 1) return [];
    const a = q.slice(0, n + 1).map(v => v / q[n]);
    let z = []; for (let i = 0; i < n; i++) z.push(C.pow(C.c(0.4, 0.9), i));
    const P = x => { let s = C.c(0, 0); for (let i = n; i >= 0; i--) s = C.add(C.mul(s, x), C.c(a[i], 0)); return s; };
    for (let it = 0; it < 500; it++) {
      let delta = 0;
      z = z.map((zi, i) => { let d = C.c(1, 0); z.forEach((zj, j) => { if (j !== i) d = C.mul(d, C.sub(zi, zj)); }); const w = C.div(P(zi), d); delta = Math.max(delta, C.abs(w)); return C.sub(zi, w); });
      if (delta < 1e-14) break;
    }
    return z;
  };

  /* ------------------------------------------------------------------ */
  /*  Random numbers (seeded, reproducible)                              */
  /* ------------------------------------------------------------------ */
  Lab.rng = function (seed) {
    let s = (seed >>> 0) || 123456789;
    const next = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
    next.normal = () => { let u = 0, v = 0; while (u === 0) u = next(); v = next(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    return next;
  };

  /* ------------------------------------------------------------------ */
  /*  FFT (radix-2, in place) and 2-D FFT                                */
  /* ------------------------------------------------------------------ */
  function fft(re, im, inv) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = 2 * Math.PI / len * (inv ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let j = 0; j < len / 2; j++) {
          const ar = re[i + j], ai = im[i + j], br = re[i + j + len / 2] * cr - im[i + j + len / 2] * ci, bi = re[i + j + len / 2] * ci + im[i + j + len / 2] * cr;
          re[i + j] = ar + br; im[i + j] = ai + bi; re[i + j + len / 2] = ar - br; im[i + j + len / 2] = ai - bi;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
    if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  function fft2(re, im, n, inv) { // n×n row-major
    const r = new Float64Array(n), i2 = new Float64Array(n);
    for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { r[x] = re[y * n + x]; i2[x] = im[y * n + x]; } fft(r, i2, inv); for (let x = 0; x < n; x++) { re[y * n + x] = r[x]; im[y * n + x] = i2[x]; } }
    for (let x = 0; x < n; x++) { for (let y = 0; y < n; y++) { r[y] = re[y * n + x]; i2[y] = im[y * n + x]; } fft(r, i2, inv); for (let y = 0; y < n; y++) { re[y * n + x] = r[y]; im[y * n + x] = i2[y]; } }
  }
  Lab.fft = fft; Lab.fft2 = fft2;

  /* ------------------------------------------------------------------ */
  /*  Formatting                                                          */
  /* ------------------------------------------------------------------ */
  Lab.fmt = function (v, d) {
    d = d == null ? 4 : d;
    if (v === Infinity) return "∞"; if (v === -Infinity) return "−∞";
    if (!isFinite(v)) return "—";
    const a = Math.abs(v);
    if (a !== 0 && (a < 1e-3 || a >= 1e5)) return v.toExponential(d - 1).replace("e", "×10^").replace(/\^\+?(-?\d+)/, (m, e) => "^" + e);
    return (+v.toPrecision(d)).toString();
  };
  Lab.sci = v => !isFinite(v) ? String(v) : (Math.abs(v) < 1e-3 || Math.abs(v) >= 1e5) && v !== 0 ? v.toExponential(3) : (+v.toPrecision(5)).toString();

  /* ------------------------------------------------------------------ */
  /*  Downloads                                                           */
  /* ------------------------------------------------------------------ */
  function download(name, blob) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  Lab.download = download;
  Lab.downloadText = (name, text, type) => download(name, new Blob([text], { type: type || "text/plain;charset=utf-8" }));
  Lab.downloadCSV = function (name, header, rows) {
    const esc = v => { const s = String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const text = [header.map(esc).join(",")].concat(rows.map(r => r.map(esc).join(","))).join("\n");
    Lab.downloadText(name, text, "text/csv;charset=utf-8");
  };
  Lab.downloadCanvas = function (name, canvas) {
    if (canvas.toBlob) canvas.toBlob(b => download(name, b), "image/png");
    else { const a = document.createElement("a"); a.href = canvas.toDataURL("image/png"); a.download = name; a.click(); }
  };
  Lab.svgString = function (svg) {
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.querySelectorAll(".osi-plot-hover").forEach(n => n.remove());
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(clone);
  };
  Lab.downloadSVG = (name, svg) => Lab.downloadText(name, Lab.svgString(svg), "image/svg+xml");
  Lab.downloadSVGasPNG = function (name, svg, scale) {
    scale = scale || 2;
    const w = +svg.getAttribute("width"), h = +svg.getAttribute("height");
    const img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = w * scale; c.height = h * scale; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height); Lab.downloadCanvas(name, c); };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(Lab.svgString(svg));
  };

  /* ------------------------------------------------------------------ */
  /*  SVG line plot                                                       */
  /* ------------------------------------------------------------------ */
  const NS = "http://www.w3.org/2000/svg";
  Lab.palette = ["#13294b", "#d9771e", "#2a7f8f", "#a23b4b", "#b08d1a", "#6b4c9a", "#4a7c3a", "#555555"];
  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function niceTicks(lo, hi, n) {
    if (!(hi > lo)) { hi = lo + 1; lo = lo - 1; }
    const span = hi - lo, step0 = span / (n || 6), mag = Math.pow(10, Math.floor(Math.log10(step0))), f = step0 / mag;
    const step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag;
    const t = []; for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) t.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    return t;
  }
  function tickLabel(v) { const a = Math.abs(v); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return v.toExponential(0); return (+v.toPrecision(6)).toString(); }
  /* opts: {width,height,xlabel,ylabel,logY,logX,title,series:[{name,x,y,color,dash,width,points}],
           yMin,yMax,xMin,xMax, hlines:[{y,label}], legend:true} */
  Lab.linePlot = function (container, opts) {
    const W = opts.width || Math.max(320, Math.min(container.clientWidth || 640, 900)), H = opts.height || 340;
    const m = { l: 64, r: 16, t: opts.title ? 30 : 14, b: 46 };
    const svg = el("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, class: "osi-plot", role: "img", "aria-label": opts.title || opts.ylabel || "plot", "font-family": "Inter, Helvetica, Arial, sans-serif", "font-size": "12" });
    el("rect", { x: 0, y: 0, width: W, height: H, fill: "#ffffff" }, svg);
    const tx = v => opts.logX ? Math.log10(v) : v, ty = v => opts.logY ? Math.log10(v) : v;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    (opts.series || []).forEach(s => s.x.forEach((xv, i) => {
      const yv = s.y[i]; const X = tx(xv), Y = ty(yv);
      if (isFinite(X)) { x0 = Math.min(x0, X); x1 = Math.max(x1, X); }
      if (isFinite(X) && isFinite(Y)) { y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
    }));
    if (opts.xMin != null) x0 = tx(opts.xMin); if (opts.xMax != null) x1 = tx(opts.xMax);
    if (opts.yMin != null) y0 = ty(opts.yMin); if (opts.yMax != null) y1 = ty(opts.yMax);
    if (!isFinite(x0)) { x0 = 0; x1 = 1; } if (!isFinite(y0)) { y0 = 0; y1 = 1; }
    if (y1 - y0 < 1e-12) { y0 -= 0.5; y1 += 0.5; }
    if (!opts.logY && opts.yMin == null && opts.yMax == null) { const p = (y1 - y0) * 0.06; y0 -= p; y1 += p; }
    if (x1 - x0 < 1e-12) { x0 -= 0.5; x1 += 0.5; }
    const sx = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), sy = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
    const g = el("g", {}, svg);
    // grid & ticks
    const yt = opts.logY ? (() => { const a = []; for (let e = Math.ceil(y0); e <= Math.floor(y1); e += Math.max(1, Math.ceil((y1 - y0) / 8))) a.push(e); return a; })() : niceTicks(y0, y1, 6);
    yt.forEach(v => { const Y = sy(v); el("line", { x1: m.l, x2: W - m.r, y1: Y, y2: Y, stroke: "#e6e8ee" }, g); const t = el("text", { x: m.l - 6, y: Y + 4, "text-anchor": "end", fill: "#4a5568" }, g); t.textContent = opts.logY ? "1e" + v : tickLabel(v); });
    const xt = opts.logX ? (() => { const a = []; for (let e = Math.ceil(x0); e <= Math.floor(x1); e++) a.push(e); return a; })() : niceTicks(x0, x1, 7);
    xt.forEach(v => { const X = sx(v); el("line", { x1: X, x2: X, y1: m.t, y2: H - m.b, stroke: "#eef0f4" }, g); const t = el("text", { x: X, y: H - m.b + 16, "text-anchor": "middle", fill: "#4a5568" }, g); t.textContent = opts.logX ? "1e" + v : tickLabel(v); });
    el("rect", { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: "none", stroke: "#9aa3b2" }, g);
    if (!opts.logY && y0 < 0 && y1 > 0) el("line", { x1: m.l, x2: W - m.r, y1: sy(0), y2: sy(0), stroke: "#9aa3b2", "stroke-dasharray": "2,3" }, g);
    if (opts.xlabel) { const t = el("text", { x: (m.l + W - m.r) / 2, y: H - 8, "text-anchor": "middle", fill: "#1a202c" }, g); t.textContent = opts.xlabel; }
    if (opts.ylabel) { const t = el("text", { x: 14, y: (m.t + H - m.b) / 2, "text-anchor": "middle", fill: "#1a202c", transform: "rotate(-90 14 " + ((m.t + H - m.b) / 2) + ")" }, g); t.textContent = opts.ylabel; }
    if (opts.title) { const t = el("text", { x: m.l, y: 18, fill: "#13294b", "font-weight": "600", "font-size": "13" }, g); t.textContent = opts.title; }
    // clip
    const cid = "clip" + Math.random().toString(36).slice(2);
    const defs = el("defs", {}, svg); const cp = el("clipPath", { id: cid }, defs); el("rect", { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b }, cp);
    const pg = el("g", { "clip-path": "url(#" + cid + ")" }, svg);
    (opts.hlines || []).forEach(hl => { const Y = sy(ty(hl.y)); el("line", { x1: m.l, x2: W - m.r, y1: Y, y2: Y, stroke: hl.color || "#a23b4b", "stroke-dasharray": "5,4" }, pg); });
    (opts.series || []).forEach((s, si) => {
      const col = s.color || Lab.palette[si % Lab.palette.length];
      let d = "", pen = false;
      s.x.forEach((xv, i) => { const X = tx(xv), Y = ty(s.y[i]); if (isFinite(X) && isFinite(Y)) { const px = sx(X), py = Math.max(-1e4, Math.min(1e4, sy(Y))); d += (pen ? "L" : "M") + px.toFixed(2) + " " + py.toFixed(2); pen = true; } else pen = false; });
      if (!s.points) el("path", { d: d, fill: "none", stroke: col, "stroke-width": s.width || 2, "stroke-dasharray": s.dash || "none", "stroke-linejoin": "round" }, pg);
      if (s.points) s.x.forEach((xv, i) => { const X = tx(xv), Y = ty(s.y[i]); if (isFinite(X) && isFinite(Y)) el("circle", { cx: sx(X), cy: sy(Y), r: s.r || 2.5, fill: col }, pg); });
    });
    // legend
    if (opts.legend !== false && (opts.series || []).length > 1) {
      let ly = m.t + 8; const lx = W - m.r - 8;
      const lg = el("g", {}, svg); const items = opts.series.filter(s => s.name);
      const boxW = Math.min(260, 26 + Math.max(...items.map(s => s.name.length)) * 6.6);
      el("rect", { x: lx - boxW, y: ly - 4, width: boxW, height: items.length * 17 + 6, fill: "rgba(255,255,255,0.88)", stroke: "#d5d9e2", rx: 4 }, lg);
      items.forEach((s) => { const si = opts.series.indexOf(s); const col = s.color || Lab.palette[si % Lab.palette.length]; el("line", { x1: lx - boxW + 6, x2: lx - boxW + 22, y1: ly + 7, y2: ly + 7, stroke: col, "stroke-width": 2.5, "stroke-dasharray": s.dash || "none" }, lg); const t = el("text", { x: lx - boxW + 27, y: ly + 11, fill: "#1a202c", "font-size": "11.5" }, lg); t.textContent = s.name; ly += 17; });
    }
    // hover readout
    const hov = el("g", { class: "osi-plot-hover", style: "pointer-events:none", visibility: "hidden" }, svg);
    const vl = el("line", { y1: m.t, y2: H - m.b, stroke: "#13294b", "stroke-width": 1, "stroke-dasharray": "3,3" }, hov);
    const tb = el("rect", { fill: "#13294b", rx: 4, opacity: 0.92 }, hov); const tt = el("text", { fill: "#fff", "font-size": "11" }, hov);
    svg.addEventListener("mousemove", ev => {
      const r = svg.getBoundingClientRect(); const px = (ev.clientX - r.left) * W / r.width;
      if (px < m.l || px > W - m.r || !opts.series || !opts.series.length) { hov.setAttribute("visibility", "hidden"); return; }
      const X = x0 + (px - m.l) / (W - m.l - m.r) * (x1 - x0); const xv = opts.logX ? Math.pow(10, X) : X;
      const lines = ["x = " + Lab.sci(xv)];
      opts.series.forEach(s => { if (!s.name) return; let bi = 0, bd = Infinity; s.x.forEach((v, i) => { const d = Math.abs(tx(v) - X); if (d < bd) { bd = d; bi = i; } }); lines.push(s.name.slice(0, 22) + ": " + Lab.sci(s.y[bi])); });
      while (tt.firstChild) tt.firstChild.remove();
      lines.slice(0, 7).forEach((ln, i) => { const ts = el("tspan", { x: 0, dy: i ? 14 : 0 }, tt); ts.textContent = ln; });
      vl.setAttribute("x1", px); vl.setAttribute("x2", px);
      const bw = 170, bh = Math.min(lines.length, 7) * 14 + 8; const bx = px + bw + 12 > W ? px - bw - 8 : px + 8;
      tb.setAttribute("x", bx); tb.setAttribute("y", m.t + 4); tb.setAttribute("width", bw); tb.setAttribute("height", bh);
      tt.setAttribute("transform", "translate(" + (bx + 6) + "," + (m.t + 17) + ")"); tt.querySelectorAll("tspan").forEach(t => t.setAttribute("x", 0));
      hov.setAttribute("visibility", "visible");
    });
    svg.addEventListener("mouseleave", () => hov.setAttribute("visibility", "hidden"));
    container.innerHTML = ""; container.appendChild(svg);
    return svg;
  };

  /* ------------------------------------------------------------------ */
  /*  Colour maps                                                         */
  /* ------------------------------------------------------------------ */
  const CMAPS = {
    viridis: [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]],
    magma: [[0, 0, 4], [81, 18, 124], [183, 55, 121], [252, 137, 97], [252, 253, 191]],
    navygold: [[10, 22, 46], [19, 41, 75], [58, 96, 140], [214, 160, 60], [255, 236, 179]],
    ocean: [[247, 251, 255], [158, 202, 225], [66, 146, 198], [8, 81, 156], [8, 29, 88]],
    gray: [[0, 0, 0], [255, 255, 255]]
  };
  Lab.cmaps = Object.keys(CMAPS);
  Lab.cmapLUT = function (name) {
    const stops = CMAPS[name] || CMAPS.viridis, lut = new Uint8ClampedArray(256 * 3);
    for (let i = 0; i < 256; i++) { const t = i / 255 * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(t)), f = t - k; for (let c = 0; c < 3; c++) lut[i * 3 + c] = stops[k][c] + (stops[k + 1][c] - stops[k][c]) * f; }
    return lut;
  };

  /* ------------------------------------------------------------------ */
  /*  UI helpers                                                          */
  /* ------------------------------------------------------------------ */
  function h(tag, attrs, children) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) { if (k === "class") e.className = attrs[k]; else if (k === "html") e.innerHTML = attrs[k]; else if (k === "text") e.textContent = attrs[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]); else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]); }
    (children || []).forEach(c => { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  Lab.h = h;
  let uid = 0;
  Lab.slider = function (label, min, max, step, value, onInput, fmt) {
    const id = "osl" + (++uid);
    fmt = fmt || (v => (+v).toString());
    const out = h("output", { for: id, class: "lab-val" }, [fmt(value)]);
    const inp = h("input", { type: "range", id: id, min: min, max: max, step: step, value: value });
    const wrap = h("div", { class: "lab-ctrl" }, [h("label", { for: id }, [h("span", {}, [label]), out]), inp]);
    inp.addEventListener("input", () => { out.textContent = fmt(+inp.value); onInput && onInput(+inp.value); });
    wrap.get = () => +inp.value; wrap.set = v => { inp.value = v; out.textContent = fmt(+inp.value); }; wrap.input = inp;
    return wrap;
  };
  Lab.select = function (label, options, value, onChange) {
    const id = "osl" + (++uid);
    const sel = h("select", { id: id }, options.map(o => { const op = h("option", { value: o[0] }, [o[1]]); if (o[0] === value) op.selected = true; return op; }));
    sel.addEventListener("change", () => onChange && onChange(sel.value));
    const wrap = h("div", { class: "lab-ctrl" }, [h("label", { for: id }, [h("span", {}, [label])]), sel]);
    wrap.get = () => sel.value; wrap.set = v => { sel.value = v; }; wrap.input = sel;
    return wrap;
  };
  Lab.number = function (label, value, step, onChange, attrs) {
    const id = "osl" + (++uid);
    const inp = h("input", Object.assign({ type: "number", id: id, value: value, step: step || "any" }, attrs || {}));
    inp.addEventListener("change", () => onChange && onChange(+inp.value));
    const wrap = h("div", { class: "lab-ctrl" }, [h("label", { for: id }, [h("span", {}, [label])]), inp]);
    wrap.get = () => +inp.value; wrap.set = v => { inp.value = v; }; wrap.input = inp;
    return wrap;
  };
  Lab.check = function (label, value, onChange) {
    const id = "osl" + (++uid);
    const inp = h("input", { type: "checkbox", id: id }); inp.checked = !!value;
    inp.addEventListener("change", () => onChange && onChange(inp.checked));
    const wrap = h("div", { class: "lab-ctrl lab-check" }, [inp, h("label", { for: id }, [label])]);
    wrap.get = () => inp.checked; wrap.set = v => { inp.checked = v; }; wrap.input = inp;
    return wrap;
  };
  Lab.button = (label, onClick, cls) => h("button", { type: "button", class: "lab-btn " + (cls || ""), onclick: onClick }, [label]);
  Lab.note = (html, kind) => h("div", { class: "lab-note " + (kind || ""), role: kind === "warn" ? "alert" : null, html: html });
  Lab.typeset = function (node) {
    if (global.renderMathInElement) { try { global.renderMathInElement(node, { delimiters: [{ left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }], throwOnError: false }); } catch (e) { /* leave TeX visible */ } }
  };

  /* ------------------------------------------------------------------ */
  /*  Application chrome                                                  */
  /*  def: {title, subtitle, status, build(root, ctx), docs:{background,  */
  /*        equations, method, implementation, limitations, references}} */
  /* ------------------------------------------------------------------ */
  Lab.mount = function (id, container, options) {
    options = options || {};
    const def = Lab.apps[id];
    if (!def) { container.innerHTML = '<div class="lab-note warn">This application could not be loaded.</div>'; return; }
    container.innerHTML = "";
    container.classList.add("lab-app");
    const tabs = [["app", "Application"], ["background", "Mathematical background"], ["equations", "Governing equations"], ["method", "Numerical method"], ["implementation", "Implementation & source"], ["limitations", "Limitations & references"]];
    const head = h("div", { class: "lab-head" }, [
      h("div", {}, [h("p", { class: "lab-kicker" }, [options.kicker || "Iyiola Computational Mathematics and Scientific AI Lab"]), h("h2", { class: "lab-title" }, [def.title]), def.subtitle ? h("p", { class: "lab-sub" }, [def.subtitle]) : null]),
      def.badge ? h("span", { class: "lab-badge" }, [def.badge]) : null
    ]);
    const tl = h("div", { class: "lab-tabs", role: "tablist", "aria-label": def.title + " sections" });
    const panels = {};
    const body = h("div", { class: "lab-body" });
    tabs.forEach(([k, label], i) => {
      const b = h("button", { type: "button", role: "tab", id: "tab-" + id + "-" + k, "aria-controls": "panel-" + id + "-" + k, "aria-selected": i === 0 ? "true" : "false", tabindex: i === 0 ? "0" : "-1" }, [label]);
      tl.appendChild(b);
      const p = h("div", { role: "tabpanel", id: "panel-" + id + "-" + k, "aria-labelledby": b.id, class: "lab-panel", hidden: i === 0 ? false : "hidden", tabindex: "0" });
      panels[k] = p; body.appendChild(p);
      b.addEventListener("click", () => select(k));
    });
    function select(k) {
      tl.querySelectorAll("[role=tab]").forEach(b => { const on = b.id === "tab-" + id + "-" + k; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on) b.focus({ preventScroll: true }); });
      Object.keys(panels).forEach(p => panels[p].hidden = p !== k);
      if (k === "app" && def.onShow) def.onShow();
    }
    tl.addEventListener("keydown", e => {
      const btns = [...tl.querySelectorAll("[role=tab]")]; const i = btns.indexOf(document.activeElement);
      if (i < 0) return; let j = null;
      if (e.key === "ArrowRight") j = (i + 1) % btns.length; else if (e.key === "ArrowLeft") j = (i - 1 + btns.length) % btns.length; else if (e.key === "Home") j = 0; else if (e.key === "End") j = btns.length - 1;
      if (j != null) { e.preventDefault(); select(tabs[j][0]); }
    });
    if (!options.hideHead) container.appendChild(head); container.appendChild(tl); container.appendChild(body);
    const d = def.docs || {};
    ["background", "equations", "method", "implementation", "limitations"].forEach(k => {
      let html = d[k] || "<p>Documentation in preparation.</p>";
      if (k === "limitations" && d.references) html += "<h3>References</h3><ol class='lab-refs'>" + d.references.map(r => "<li>" + r + "</li>").join("") + "</ol>";
      if (k === "implementation") html += "<p class='lab-src'>Source code: <code>apps/" + id + "/app.js</code> and shared numerics in <code>apps/shared/lab-core.js</code>. Open the <a href='" + (options.base || "") + "apps/" + id + "/app.js' data-src='" + id + "' target='_blank' rel='noopener'>application source</a> or the <a href='" + (options.base || "") + "apps/shared/lab-core.js' data-src='lab-core' target='_blank' rel='noopener'>shared numerical core</a>.</p>";
      panels[k].innerHTML = "<div class='lab-doc'>" + html + "</div>";
    });
    try { def.build(panels.app, { base: options.base || "" }); }
    catch (err) { panels.app.innerHTML = ""; panels.app.appendChild(Lab.note("The application failed to start: " + String(err.message || err) + ". The documentation tabs remain available.", "warn")); if (global.console) console.error(err); }
    Lab.typeset(container);
    return { select: select };
  };
})(window);
