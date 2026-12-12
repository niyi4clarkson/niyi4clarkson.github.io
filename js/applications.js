/* =====================================================================
   COMPUTATIONAL LAB: application registry
   Each entry is shown on the Lab page and can be embedded at #/lab/<id>
   or opened standalone at apps/<id>/index.html.
   status: "available" | "coming-soon"
   To add a new application:
     1. create apps/<id>/app.js that calls OSILab.register("<id>", {...})
        (copy an existing app as a template) and apps/<id>/index.html;
     2. add an entry below;
     3. to link it to a student, add { title, status, appId:"<id>" } or
        { title, status:"available", demo:"apps/<id>/index.html", source, docs, report }
        to that student's "apps" list in js/students.js.
   ===================================================================== */
var SITE = window.SITE = window.SITE || {};

SITE.applications = [
  { id: "mittag-leffler", n: 1, title: "Mittag-Leffler Function Explorer", status: "available", direction: "numerical-analysis",
    summary: "Evaluate the two-parameter Mittag-Leffler function with verified numerics, compare with the exponential, a real-pole approximant and Padé approximants, and inspect errors.",
    tags: ["Special functions", "Rational approximation", "Fractional calculus"], pubs: ["p008"], related: ["p074"], pubNote: "Implements the first-order real-pole approximant R<sub>α,β</sub> and its L-acceptability condition Γ(β) ≥ 1 from Wickramasinghe &amp; Iyiola (2026), and the real-distinct-pole approximation r(z) of the exponential. The higher-order approximants of the 2018 paper are not implemented.", projects: ["yale-sumry-2027"], icon: "ml" },
  { id: "reaction-diffusion", n: 2, title: "Reaction-Diffusion Pattern Simulator", status: "available", direction: "numerical-analysis",
    summary: "Gray–Scott patterns with space-fractional super-diffusion advanced by the ETD-RDP exponential integrator from Professor Iyiola's research, or with classical diffusion. Adjustable fractional order, rates, presets and painting.",
    tags: ["Space-fractional diffusion", "ETD-RDP", "Pattern formation"], pubs: ["p072"], related: [], pubNote: "Implements the ETD-RDP exponential integrator, built on the real-distinct-pole function r(z) = 9/(1+z/3) − 8/(1+z/4), for the space-fractional Gray–Scott system with super-diffusion, as in Iyiola &amp; Wade (2018). The fractional Laplacian is discretized spectrally on a periodic grid, so the paper's exact test problems and tables are not reproduced.", icon: "rd" },
  { id: "optimization", n: 3, title: "Nonlinear Optimization Visualizer", status: "available", direction: "optimization",
    summary: "The two-step inertial proximal point algorithm (Iyiola & Shehu, 2022) compared with gradient descent, momentum, Nesterov, Adam and Armijo backtracking on benchmark functions.",
    tags: ["Inertial proximal point", "Optimization", "Convergence"], pubs: ["p031"], related: [], pubNote: "Implements the two-step inertial proximal point iteration of Iyiola &amp; Shehu (2022), x<sub>n+1</sub> = J<sub>λA</sub>(y<sub>n</sub>), y<sub>n+1</sub> = x<sub>n+1</sub> + θ(x<sub>n+1</sub> − x<sub>n</sub>) + δ(x<sub>n</sub> − x<sub>n−1</sub>), with A = ∇f. Gradient descent, momentum, Nesterov, Adam and Armijo are standard baselines for comparison.", icon: "opt" },
  { id: "fractional-models", n: 4, title: "Fractional Differential Equation Explorer", status: "available", direction: "numerical-analysis",
    summary: "Fractional relaxation and logistic growth solved by the implicit L1 scheme, compared with exact Mittag-Leffler and integer-order solutions.",
    tags: ["Caputo derivative", "Memory effects", "L1 scheme"], pubs: [], related: [], pubNote: "", icon: "frac" },
  { id: "image-restoration", n: 5, title: "Image Restoration and Inverse Problems", status: "available", direction: "sciml",
    summary: "Blur and add noise to an image, then restore it with Tikhonov filtering, Landweber, ISTA and FISTA; PSNR, SNR and SSIM metrics.",
    tags: ["Inverse problems", "Proximal algorithms", "Imaging"], pubs: [], related: ["p005"], pubNote: "Solves the ℓ<sub>1</sub>-regularized deblurring model min ½‖Pu − a‖² + σ‖u‖<sub>1</sub> studied in Professor Iyiola's image-restoration research, using standard algorithms (Tikhonov, Landweber, ISTA, FISTA). The research algorithms, such as the Mann-type method of Eze et al. (2026), are not implemented here.", projects: ["msu-startup"], icon: "img" },
  { id: "epidemiology", n: 6, title: "Mathematical Epidemiology Simulator", status: "available", direction: "sciml",
    summary: "SIR and SEIR models with interventions and vaccination, effective reproduction number and parameter sensitivity. Educational only.",
    tags: ["Mathematical biology", "ODE models", "Sensitivity"], pubs: [], related: [], pubNote: "", icon: "epi" },
  { id: "machine-learning", n: 7, title: "Scientific Machine Learning Playground", status: "available", direction: "sciml",
    summary: "Logistic regression, neural network, k-NN and extreme learning machine on synthetic data: decision boundaries, loss curves, confusion matrices.",
    tags: ["Classification", "Extreme learning machines", "Synthetic data"], pubs: [], related: ["p003", "p002"], pubNote: "The extreme learning machine solves the output-weight problem min ‖HB − Y‖² + λ‖B‖², the same problem that Madu, Iyiola &amp; Wade (2026) solve with their inertial Mann-type algorithms on medical datasets. Here it is solved in closed form on synthetic data, and the papers' algorithms and datasets are not used.", projects: ["ceamls-2025", "ceamls-2026"], icon: "mlp" },
  { id: "rational-approximation", n: 8, title: "Special Functions & Rational Approximation Laboratory", status: "available", direction: "numerical-analysis",
    summary: "Exponential, Mittag-Leffler, Wright and Miller–Ross functions: Padé and real-pole approximants, pole structure, error analysis and benchmarks.",
    tags: ["Wright function", "Miller–Ross function", "Padé", "SUMRY 2027"], pubs: ["p008"], related: ["p074"], pubNote: "Implements the first-order real-pole approximant R<sub>α,β</sub> of Wickramasinghe &amp; Iyiola (2026) and the real-distinct-pole approximation r(z) of the exponential used in ETD-RDP schemes. The 2018 paper's higher-order approximants are not implemented.", projects: ["yale-sumry-2027"], icon: "rat" }
];
