"""Regenerate the research figures in assets/images/research/.

Usage: python3 tools/make_research_figures.py [gs] [conv] [ml] [tsipp] [bars]
Needs numpy, scipy, matplotlib and mpmath. "gs" (Gray-Scott patterns) takes about 5 minutes.
After "gs", convert the two pattern PNGs to .jpg and -sm.jpg (see README).
"""
"""Figures computed for the website with Prof. Iyiola's published methods.
Outputs PNG files to assets/images/research/ and prints numbers used in captions."""
import numpy as np, matplotlib, json, sys, time
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap
from scipy.special import gamma as G
import mpmath as mp

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "images", "research") + "/"
import os; os.makedirs(OUT, exist_ok=True)
NAVY, ORANGE, GOLD, IVORY, GREY = "#13294b", "#d9771e", "#c9a227", "#fbfaf6", "#5b6576"
CM = LinearSegmentedColormap.from_list("osi", ["#0b1a33", "#13294b", "#2b4f86", "#d9771e", "#f3c969", "#fff6dc"])
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 11, "axes.edgecolor": GREY, "axes.labelcolor": NAVY, "xtick.color": GREY, "ytick.color": GREY,
                     "axes.titlecolor": NAVY, "axes.titleweight": "bold", "figure.facecolor": IVORY, "axes.facecolor": "white", "axes.grid": True, "grid.color": "#e6e2d6", "grid.linewidth": .7, "savefig.dpi": 150})
NUM = {}
which = sys.argv[1:] or ["gs", "conv", "ml", "tsipp", "bars"]

# ---------------- space-fractional Gray–Scott, ETD-RDP ----------------
def sym(N, al, c=0.3):
    k = 2 * np.pi * np.fft.fftfreq(N)
    KX, KY = np.meshgrid(k, k)
    return c * (KX ** 2 + KY ** 2) ** (al / 2)

def etdrdp(u, v, h, nsteps, al, F, k, Du=1.0, Dv=0.5):
    N = u.shape[0]; S = sym(N, al)
    zu, zv = h * Du * S, h * Dv * S
    a1, a3, a4 = 1 / (1 + zu), 1 / (1 + zu / 3), 1 / (1 + zu / 4)
    b1, b3, b4 = 1 / (1 + zv), 1 / (1 + zv / 3), 1 / (1 + zv / 4)
    f = lambda u, v: (-u * v * v + F * (1 - u), u * v * v - (F + k) * v)
    U, V = np.fft.fft2(u), np.fft.fft2(v)
    for _ in range(nsteps):
        fu, fv = f(u, v); FU, FV = np.fft.fft2(fu), np.fft.fft2(fv)
        us = np.real(np.fft.ifft2(a1 * (U + h * FU))); vs = np.real(np.fft.ifft2(b1 * (V + h * FV)))
        gu, gv = f(us, vs); GU, GV = np.fft.fft2(gu), np.fft.fft2(gv)
        U = a3 * (9 * U + 2 * h * FU + h * GU) - a4 * (8 * U + 1.5 * h * FU + 0.5 * h * GU)
        V = b3 * (9 * V + 2 * h * FV + h * GV) - b4 * (8 * V + 1.5 * h * FV + 0.5 * h * GV)
        u, v = np.real(np.fft.ifft2(U)), np.real(np.fft.ifft2(V))
    return u, v

def init(N, seed=7):
    r = np.random.default_rng(seed); u = np.ones((N, N)); v = np.zeros((N, N))
    for _ in range(18):
        cx, cy = r.integers(0, N, 2); s = 4
        u[cy - s:cy + s, cx - s:cx + s] = 0.5; v[cy - s:cy + s, cx - s:cx + s] = 0.25
    v += 0.01 * r.standard_normal((N, N)) * (v > 0)
    return u, v

if "gs" in which:
    N = 256; F, k = 0.0367, 0.0649   # "mitosis"/spot-replication regime
    als = [2.0, 1.7, 1.4]; T = 6000
    fig, axs = plt.subplots(1, 3, figsize=(12, 4.4))
    for ax, al in zip(axs, als):
        t0 = time.time(); u, v = etdrdp(*init(N), 1.0, T, al, F, k)
        ax.imshow(v, cmap=CM, interpolation="bilinear"); ax.set_xticks([]); ax.set_yticks([]); ax.grid(False)
        ax.set_title(("classical diffusion, α = 2" if al == 2 else f"super-diffusion, α = {al}"), fontsize=12)
        np.save(f"/tmp/gs_{al}.npy", v); print("gs", al, round(time.time() - t0, 1), "s", float(v.min()), float(v.max()))
    fig.suptitle("Space-fractional Gray–Scott patterns, ETD-RDP time stepping (t = 6000, F = 0.0367, k = 0.0649)", color=NAVY, fontsize=12.5, fontweight="bold")
    fig.tight_layout(rect=(0, 0, 1, 0.94)); fig.savefig(OUT + "fractional-gray-scott-patterns.png"); plt.close(fig)
    # a single large "hero" image, coral regime, alpha 1.6
    u, v = etdrdp(*init(N, 3), 1.0, 8000, 1.6, 0.0545, 0.062)
    fig = plt.figure(figsize=(6, 6)); ax = fig.add_axes([0, 0, 1, 1]); ax.imshow(v, cmap=CM, interpolation="bilinear"); ax.axis("off")
    fig.savefig(OUT + "fractional-gray-scott-coral-a16.png", dpi=110, facecolor="black"); plt.close(fig)

if "conv" in which:
    N = 128; al = 1.6; F, k = 0.0545, 0.062; T = 20.0
    x = np.arange(N); X, Y = np.meshgrid(x, x)
    u0 = 1 - 0.5 * np.exp(-((X - 64) ** 2 + (Y - 64) ** 2) / 60); v0 = 0.25 * np.exp(-((X - 64) ** 2 + (Y - 64) ** 2) / 60)
    ref = etdrdp(u0.copy(), v0.copy(), T / 1280, 1280, al, F, k)[1]
    hs = [2.0, 1.0, 0.5, 0.25, 0.125]; errs = []
    for h in hs:
        vv = etdrdp(u0.copy(), v0.copy(), h, int(round(T / h)), al, F, k)[1]; errs.append(float(np.abs(vv - ref).max()))
    orders = [None] + [float(np.log2(errs[i - 1] / errs[i])) for i in range(1, len(errs))]
    NUM["conv"] = {"h": hs, "err": errs, "order": orders}; print("conv", errs, orders)
    fig, ax = plt.subplots(figsize=(6.2, 4.4))
    ax.loglog(hs, errs, "o-", color=NAVY, lw=2.2, ms=7, label="ETD-RDP, space-fractional Gray–Scott (α = 1.6)")
    ax.loglog(hs, [errs[-1] * (h / hs[-1]) ** 2 for h in hs], "--", color=ORANGE, lw=1.6, label="reference slope 2")
    ax.set_xlabel("time step h"); ax.set_ylabel("max-norm error in v at t = 20"); ax.set_title("Second-order temporal convergence")
    from matplotlib.ticker import FixedLocator, NullLocator, FixedFormatter
    ax.xaxis.set_major_locator(FixedLocator(hs)); ax.xaxis.set_major_formatter(FixedFormatter(["2","1","0.5","0.25","0.125"])); ax.xaxis.set_minor_locator(NullLocator())
    for h, e, o in zip(hs[1:], errs[1:], orders[1:]): ax.annotate(f"{o:.2f}", (h, e), textcoords="offset points", xytext=(6, -12), color=GREY, fontsize=9)
    ax.legend(frameon=False, fontsize=9.5); fig.tight_layout(); fig.savefig(OUT + "etd-rdp-convergence.png"); plt.close(fig)

if "ml" in which:
    mp.mp.dps = 30
    def E(a, b, z):  # Mittag-Leffler via mpmath (series for moderate args, Laplace inversion otherwise)
        z = mp.mpf(z)
        if abs(z) < 12: return float(mp.nsum(lambda k: z ** k / mp.gamma(a * k + b), [0, mp.inf]))
        return float(mp.invertlaplace(lambda s: s ** (a - b) / (s ** a - z), 1, method="talbot"))
    xs = np.linspace(0, 10, 161)
    fig, ax = plt.subplots(figsize=(6.6, 4.4)); cols = [NAVY, ORANGE, "#2b7a5f"]
    for a, c in zip([0.5, 0.75, 0.95], cols):
        Ev = [E(a, 1, -x) for x in xs]; R = 1 / (1 + xs / G(a + 1))
        ax.plot(xs, Ev, color=c, lw=2.2, label=f"E$_{{{a},1}}$(−x)"); ax.plot(xs, R, "--", color=c, lw=1.6, label=f"R$_{{{a},1}}$(−x)")
    ax.plot(xs, np.exp(-xs), ":", color=GREY, lw=1.4, label="e$^{-x}$")
    ax.set_xlabel("x"); ax.set_ylabel("value"); ax.set_title("Mittag-Leffler functions vs real-pole approximant", fontsize=12)
    ax.legend(ncol=2, frameon=False, fontsize=9); ax.set_ylim(0, 1.02); fig.tight_layout(); fig.savefig(OUT + "mittag-leffler-real-pole.png"); plt.close(fig)

if "tsipp" in which:
    # monotone (skew + small symmetric) linear operator A x = M x in R^2; zero at the origin
    M = np.array([[0.05, 1.0], [-1.0, 0.05]]); lam = 1.0; J = np.linalg.inv(np.eye(2) + lam * M)
    def run(theta, delta, n=80):
        x0 = np.array([3.0, 0.0]); xm1 = x0.copy(); xm2 = x0.copy(); y = x0.copy(); path = [x0]; res = []
        xprev, xpp = x0.copy(), x0.copy(); x = x0.copy()
        for _ in range(n):
            xn = J @ y
            y = xn + theta * (xn - x) + delta * (x - xprev)
            xprev = x; x = xn; path.append(x); res.append(np.linalg.norm(x))
        return np.array(path), np.array(res)
    cfg = [(0, 0, "proximal point (no inertia)", GREY), (0.3, 0, "one-step inertial, θ = 0.3", GOLD), (0.3, -0.15, "two-step inertial, θ = 0.3, δ = −0.15", ORANGE)]
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(11, 4.4))
    out = {}
    for th, de, lab, c in cfg:
        P, r = run(th, de); a1.plot(P[:, 0], P[:, 1], "-", color=c, lw=2 if de else 1.6, label=lab, marker="o", ms=2.5); a2.semilogy(r, color=c, lw=2.2, label=lab); out[lab] = float(r[-1])
    a1.plot(0, 0, "*", color=NAVY, ms=14); a1.set_aspect("equal"); a1.set_title("Iterates spiralling to the zero of A"); a1.set_xlabel("x₁"); a1.set_ylabel("x₂")
    a2.set_title("Distance to the solution"); a2.set_xlabel("iteration n"); a2.set_ylabel("‖xₙ − x*‖"); a2.legend(frameon=False, fontsize=9)
    fig.suptitle("Two-step inertial proximal point algorithm on a monotone operator A(x) = Mx", color=NAVY, fontsize=12.5, fontweight="bold")
    fig.tight_layout(rect=(0, 0, 1, 0.93)); fig.savefig(OUT + "two-step-inertial-proximal.png"); plt.close(fig)
    NUM["tsipp"] = out; print("tsipp", out)

if "bars" in which:
    fig, ax = plt.subplots(figsize=(7, 4))
    names = ["New Strang-splitting\nexponential integrator", "ETDRDPIF", "IMEX-BDF2"]; vals = [98.83, 114.42, 168.64]
    b = ax.barh(names[::-1], vals[::-1], color=["#9aa3b2", "#9aa3b2", ORANGE], height=.55)
    for rect, v in zip(b, vals[::-1]): ax.text(v + 2, rect.get_y() + rect.get_height() / 2, f"{v:.2f} s", va="center", color=NAVY, fontsize=10)
    ax.set_xlim(0, 195); ax.set_xlabel("CPU time at the finest mesh (s); errors comparable, ≈ 8.19 × 10⁻⁶"); ax.set_title("Run time of the Strang-splitting integrator", fontsize=12)
    ax.grid(axis="y", visible=False); fig.tight_layout(); fig.savefig(OUT + "strang-splitting-cpu-time.png"); plt.close(fig)
    fig, ax = plt.subplots(figsize=(6.2, 3.8))
    names = ["Proposed\nvariant 1", "Proposed\nvariant 2", "Comparison\nmethod A", "Comparison\nmethod B"]; vals = [35.10, 35.11, 33.95, 26.58]
    cols = [ORANGE, ORANGE, "#9aa3b2", "#9aa3b2"]
    b = ax.bar(names, vals, color=cols, width=.6)
    for rect, v in zip(b, vals): ax.text(rect.get_x() + rect.get_width() / 2, v + .4, f"{v:.2f}", ha="center", color=NAVY, fontsize=10)
    ax.set_ylim(0, 40); ax.set_ylabel("SNR (dB) after 1,000 iterations"); ax.set_title("Cameraman deblurring benchmark"); ax.grid(axis="x", visible=False)
    plt.setp(ax.get_xticklabels(), fontsize=9); fig.tight_layout(); fig.savefig(OUT + "cameraman-snr.png"); plt.close(fig)

print("done")
