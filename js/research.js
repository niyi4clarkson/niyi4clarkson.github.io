/* =====================================================================
   RESEARCH DIRECTIONS, AGENDA AND PROJECTS
   Equations use TeX between \( \) (inline) or \[ \] (display) and are
   rendered by KaTeX. In JS strings every backslash must be doubled.
   ===================================================================== */
var SITE = window.SITE = window.SITE || {};

SITE.vision = "My research concerns the design and analysis of computational algorithms for mathematical problems in which nonlocality, nonlinear constraints and high-dimensional structure make classical methods inadequate or prohibitively expensive. I draw on functional analysis, nonlinear operator theory, approximation theory and the numerical analysis of differential equations to develop algorithms whose computational performance is supported by mathematical guarantees. The three directions are connected: rational approximations and resolvent evaluations provide computational primitives for evolution equations; discretizations of dissipative dynamical systems motivate iterative optimization methods; and these methods provide tools for regularized estimation and learning.";

SITE.directions = [
  {
    id: "numerical-analysis", short: "numerical", numeral: "I",
    title: "Numerical Analysis and Nonlocal Evolution Equations",
    tagline: "Rational approximation, exponential integrators and memory-dependent dynamics",
    topics: ["Fractional calculus", "Fractional differential equations", "Numerical analysis of PDEs", "Nonlocal evolution equations", "Exponential integrator methods", "Rational approximation", "Mittag-Leffler functions", "Wright functions", "Miller–Ross functions", "Reaction-diffusion systems", "Anomalous diffusion", "Scientific computing", "Stability and convergence analysis", "Adaptive time-stepping"],
    overview: "A fundamental computational challenge in reaction-diffusion systems is the efficient treatment of stiff linear operators coupled to nonlinear reactions. Spatially nonlocal operators add further difficulty, including dense discretizations and the cost of evaluating matrix functions. For time-fractional equations the solution operators involve Mittag-Leffler functions rather than ordinary exponentials, so accurate special-function approximation becomes central to the construction of efficient integrators.",
    questions: [
      "How can the action of a matrix exponential or Mittag-Leffler matrix function be approximated stably without dense eigendecompositions?",
      "Which rational approximations balance approximation error, pole location and the conditioning of the resulting shifted linear systems?",
      "When do scalar approximation bounds extend to matrix and operator functions, especially for nonnormal discretizations?",
      "How do approximation errors propagate through nonlinear time-stepping when solutions have limited regularity or initial-time singularities?"
    ],
    objectives: [
      "Construct L-stable, real-distinct-pole rational approximations that replace matrix exponentials by independent shifted linear solves.",
      "Develop exponential time-differencing and splitting schemes for fractional and semilinear parabolic problems, with proven convergence.",
      "Design adaptive and graded-mesh integrators for generalized advection-diffusion-reaction models."
    ],
    equations: [
      { caption: "Semilinear evolution problem with a possibly nonlocal operator", tex: "u_t + \\mathcal{A}u = f(t,u),\\qquad u(0)=u_0,\\qquad \\text{e.g. } \\mathcal{A}=\\kappa(-\\Delta)^{s},\\ 0\\lt s\\le 1." },
      { caption: "Variation-of-constants formula after spatial discretization", tex: "U(t+h)=e^{-hA}U(t)+\\int_0^h e^{-(h-\\xi)A}F\\big(t+\\xi,U(t+\\xi)\\big)\\,d\\xi." },
      { caption: "A real-distinct-pole rational approximation of \\(e^{-z}\\) used in exponential time differencing", tex: "r(z)=\\frac{9}{1+z/3}-\\frac{8}{1+z/4},\\qquad r(z)=1-z+\\tfrac{z^2}{2}+O(z^3)." , note: "\\(|r(z)|\\le 1\\) on the closed right half-plane and \\(r(z)\\to 0\\) as \\(|z|\\to\\infty\\) there. Its partial-fraction form turns the exponential action into two shifted linear solves that can run in parallel." },
      { caption: "Two-parameter Mittag-Leffler function", tex: "E_{\\alpha,\\beta}(z)=\\sum_{k=0}^{\\infty}\\frac{z^k}{\\Gamma(\\alpha k+\\beta)},\\qquad D_t^{\\alpha}U+AU=0\\ \\Rightarrow\\ U(t)=E_{\\alpha,1}(-t^{\\alpha}A)U_0." },
      { caption: "Real-pole approximant of \\(E_{\\sigma,\\gamma}\\) (Wickramasinghe & Iyiola, Axioms 2026)", tex: "R_{\\sigma,\\gamma}(w)=\\frac{1}{\\Gamma(\\gamma)}\\left(1-\\frac{\\Gamma(\\gamma)}{\\Gamma(\\sigma+\\gamma)}\\,w\\right)^{-1},\\qquad \\sigma,\\gamma>0.", note: "It matches the constant and linear Taylor coefficients of \\(E_{\\sigma,\\gamma}\\) at zero (local error \\(O(w^2)\\)) and is L-acceptable when \\(\\Gamma(\\gamma)\\ge 1\\). The associated generalized ETD method satisfies \\(|W(t_n)-W_n|\\le Dh\\) under the paper's hypotheses: a temporal convergence result that is distinct from the local scalar approximation order." }
    ],
    results: {
      title: "Representative numerical evidence (established, benchmark-specific)",
      text: "Two-dimensional space-fractional Gray–Scott benchmark, fractional order 1.6, fixed spatial resolution: halving the time step shows second-order temporal behaviour for this benchmark. This is not a universal error bound.",
      table: { head: ["Time step", "Reported L∞ error", "Observed order"], rows: [["0.1000", "1.9839 × 10⁻⁷", "–"], ["0.0500", "4.9770 × 10⁻⁸", "1.99"], ["0.0250", "1.2465 × 10⁻⁸", "2.00"], ["0.0125", "3.1189 × 10⁻⁹", "2.00"]] },
      extra: "In the 2026 Strang-splitting exponential integrator study (Rasheed, Iyiola & Wade, Mathematics and Computers in Simulation), the reported refinement sequence shows observed order two; at the finest reported mesh pair the new scheme took 98.83 s versus 114.42 s (ETDRDPIF) and 168.64 s (IMEX-BDF2) at comparable errors near 8.19 × 10⁻⁶. These timings are specific to that test."
    },
    figures: [
      { src: "assets/images/research/papers/gray-scott-strang-profiles.jpg", thumb: "assets/images/research/papers/gray-scott-strang-profiles-sm.jpg", title: "Gray–Scott patterns from the Strang-splitting integrator", caption: "Concentration profiles U and V of the Gray–Scott model after 10,000 s for different parameter values, computed with the Strang ETDRDP-NV exponential integrator.", source: "published", paper: "p011", fig: "Figure 5", license: "© 2025 IMACS, published by Elsevier", highlight: true},
      { src: "assets/images/research/papers/gray-scott-strang-evolution.jpg", thumb: "assets/images/research/papers/gray-scott-strang-evolution-sm.jpg", title: "Pattern evolution from a non-smooth start", caption: "Evolution of the Gray–Scott solution V from a non-smooth initial condition, Strang ETDRDP-NV integrator.", source: "published", paper: "p011", fig: "Figure 8", license: "© 2025 IMACS, published by Elsevier", highlight: true},
      { src: "assets/images/research/papers/morphochemical-turing-patterns.jpg", thumb: "assets/images/research/papers/morphochemical-turing-patterns-sm.jpg", title: "Turing patterns in a morpho-chemical model", caption: "Turing patterns of a two-dimensional morpho-chemical model on four domain sizes, Strang ETDRDP-NV integrator.", source: "published", paper: "p011", fig: "Figure 12", license: "© 2025 IMACS, published by Elsevier", highlight: true},
      { src: "assets/images/research/papers/strang-etdrdp-convergence.jpg", thumb: "assets/images/research/papers/strang-etdrdp-convergence-sm.jpg", title: "Second-order convergence and efficiency", caption: "Log–log convergence and efficiency of the Strang ETDRDP-NV integrator against other second-order ETD schemes.", source: "published", paper: "p011", fig: "Figure 4", license: "© 2025 IMACS, published by Elsevier" },
      { src: "assets/images/research/papers/rpr1-mittag-leffler-approx.jpg", thumb: "assets/images/research/papers/rpr1-mittag-leffler-approx-sm.jpg", title: "Real-pole approximation of a Mittag-Leffler function", caption: "The RPR1 rational approximation compared with an exact Mittag-Leffler-type function.", source: "published", paper: "p008", fig: "Figure 1", license: "CC BY 4.0" },
      { src: "assets/images/research/papers/fetd-rpr1-exact-surface.jpg", thumb: "assets/images/research/papers/fetd-rpr1-exact-surface-sm.jpg", title: "Time-fractional reaction–diffusion solution surface", caption: "Exact solution surface of a time-fractional test problem (σ = 0.6), used to validate the FETD-RPR1 scheme.", source: "published", paper: "p008", fig: "Figure 10", license: "CC BY 4.0", highlight: true},
      { src: "assets/images/research/papers/fetd-rpr1-solution-profile.jpg", thumb: "assets/images/research/papers/fetd-rpr1-solution-profile-sm.jpg", title: "Two-dimensional FETD-RPR1 solution profile", caption: "Solution profile of a two-dimensional time-fractional reaction–diffusion example (σ = 0.4).", source: "published", paper: "p008", fig: "Figure 15", license: "CC BY 4.0" },
      { src: "assets/images/research/papers/riesz-tempered-etd-rdp-fem.jpg", thumb: "assets/images/research/papers/riesz-tempered-etd-rdp-fem-sm.jpg", title: "Riesz-tempered fractional model: exact vs. computed", caption: "Exact solution against the ETD-RDP-FEM and CN-FEM solutions for fractional order α = 1.6.", source: "published", paper: "p016", fig: "Figure 2", license: "© 2024 Elsevier" },
      { src: "assets/images/research/papers/riesz-tempered-cpu-improvement.jpg", thumb: "assets/images/research/papers/riesz-tempered-cpu-improvement-sm.jpg", title: "CPU-time savings of ETD-RDP-FEM", caption: "Percentage improvement in CPU time of ETD-RDP-FEM over Crank–Nicolson FEM across models and fractional orders.", source: "published", paper: "p016", fig: "Figure 9", license: "© 2024 Elsevier" },
      { src: "assets/images/research/papers/crank-nicolson-time-graded.jpg", thumb: "assets/images/research/papers/crank-nicolson-time-graded-sm.jpg", title: "Crank–Nicolson scheme on time-graded meshes", caption: "Exact (left) and numerical (right) solutions of a space–time fractional reaction–diffusion equation (β = 1.4, α = 0.2).", source: "published", paper: "p024", fig: "Figure 3", license: "CC BY 4.0" },
      { wide: true, highlight: true, src: "assets/images/research/fractional-gray-scott-patterns.jpg", thumb: "assets/images/research/fractional-gray-scott-patterns-sm.jpg", title: "Fractional Gray–Scott patterns for three diffusion orders", caption: "Space-fractional Gray–Scott system on a 256 × 256 periodic grid, integrated to t = 6000 with the second-order ETD-RDP scheme. Lowering the fractional order α changes spots into stripes and labyrinths.", source: "computed", paper: "p072" },
      { highlight: true, src: "assets/images/research/fractional-gray-scott-coral-a16.jpg", thumb: "assets/images/research/fractional-gray-scott-coral-a16-sm.jpg", title: "Labyrinth pattern, fractional order α = 1.6", caption: "Fractional Gray–Scott system (F = 0.0545, k = 0.062) at t = 8000, ETD-RDP time stepping with a spectral fractional Laplacian.", source: "computed", paper: "p072" },
      { src: "assets/images/research/etd-rdp-convergence.png", thumb: "assets/images/research/etd-rdp-convergence-sm.jpg", title: "Second-order convergence of ETD-RDP", caption: "Max-norm error at t = 20 for the fractional Gray–Scott system (α = 1.6, 128 × 128 grid) against a fine-step reference. Observed orders 1.94, 1.98, 2.00 and 2.02.", source: "computed", paper: "p072" },
      { src: "assets/images/research/mittag-leffler-real-pole.png", thumb: "assets/images/research/mittag-leffler-real-pole-sm.jpg", title: "Mittag-Leffler functions and the real-pole approximant", caption: "Mittag-Leffler functions E(α,1; −x) for α = 0.5, 0.75 and 0.95 (solid lines) beside the real-pole approximant R(α,1; −x) (dashed) and the exponential e⁻ˣ (dotted). R is the approximant used in the generalized time-stepping scheme.", source: "computed", paper: "p008" },
      { src: "assets/images/research/strang-splitting-cpu-time.png", thumb: "assets/images/research/strang-splitting-cpu-time-sm.jpg", title: "Run time of the Strang-splitting exponential integrator", caption: "CPU time at the finest reported mesh pair, at comparable errors near 8.19 × 10⁻⁶. Numbers from the paper; the chart is drawn for this website.", source: "reported", paper: "p011" },
    ],
    methods: ["Exponential time differencing with real-distinct-pole (RDP) rational approximations", "Strang splitting exponential integrators", "Crank–Nicolson-type schemes on time-graded meshes", "Finite element spatial discretization on irregular domains (ETD-RDP-FEM)", "Stability (A-, L-acceptability) and convergence analysis", "Inverse source problems for anomalous diffusion"],
    pubs: ["p074", "p072", "p075", "p008", "p011", "p016", "p024", "p085", "p049"],
    projects: ["yale-sumry-2027", "icerm-ark"],
    apps: ["mittag-leffler", "rational-approximation", "fractional-models", "reaction-diffusion"],
    future: "Rational approximations of exponential and Mittag-Leffler functions with controlled pole location and conditioning; extension of scalar bounds to operator functions via resolvent and numerical-range estimates; adaptive, variable-step integrators with error bounds that separate spatial, temporal and matrix-function errors."
  },
  {
    id: "optimization", short: "optimization", numeral: "II",
    title: "Nonlinear Optimization and Operator Splitting",
    tagline: "Inertial, adaptive and hierarchical algorithms with convergence guarantees",
    topics: ["Variational inequalities", "Monotone operator theory", "Fixed-point algorithms", "Nonlinear operator theory", "Monotone inclusions", "Equilibrium problems", "Inertial and accelerated algorithms", "Proximal algorithms", "Operator splitting", "Bilevel optimization", "Hierarchical optimization", "Dynamical-systems-inspired algorithms", "Convergence theory and complexity"],
    overview: "Many problems in optimization, equilibrium and imaging can be formulated as finding a zero of a set-valued operator or solving a variational inequality. Viewing algorithms as discretizations of dissipative dynamical systems explains why extrapolation (inertia), correction and reflection can accelerate convergence. Adding momentum is not by itself a convergence guarantee, however: the mathematical task is to identify admissible parameter regimes, build energy estimates, and determine which residuals can be controlled at a quantitative rate.",
    questions: [
      "How much computational acceleration is possible when the assumptions behind classical first-order methods (monotonicity, global Lipschitz constants, cheap projections) are weakened?",
      "What roles do geometry, operator regularity, error bounds and momentum play in complexity estimates?",
      "How can a specific solution (minimum norm, viscosity-selected, lower-level optimal) be selected with guarantees in hierarchical problems?"
    ],
    objectives: [
      "Design inertial, reflected and adaptive step-size methods that require no knowledge of Lipschitz constants.",
      "Prove weak, strong and rate-of-convergence results under weakened monotonicity (pseudo- and quasimonotone operators).",
      "Develop single-projection schemes for bilevel and split hierarchical problems, and compare algorithms by operator calls and wall-clock time, not iteration counts alone."
    ],
    equations: [
      { caption: "Monotone inclusion and the proximal point algorithm as an implicit discretization", tex: "0\\in Ax,\\qquad J_{\\lambda A}=(I+\\lambda A)^{-1},\\qquad \\dot x(t)+A\\big(x(t)\\big)\\ni 0." },
      { caption: "Second-order dissipative dynamics motivating inertia", tex: "\\ddot x(t)+\\gamma(t)\\dot x(t)+A\\big(x(t)\\big)\\ni 0." },
      { caption: "Two-step inertial proximal point scheme (Iyiola & Shehu, Applied Numerical Mathematics 2022)", tex: "x_{n+1}=J_{\\lambda A}(y_n),\\qquad y_{n+1}=x_{n+1}+\\theta(x_{n+1}-x_n)+\\delta(x_n-x_{n-1}).", note: "Under the parameter restrictions of that work: weak convergence and a non-ergodic \\(O(1/n)\\) rate, without certain summability assumptions used in earlier inertial methods." },
      { caption: "Variational inequality on a closed convex set \\(C\\subset H\\)", tex: "\\text{find } x^*\\in C:\\quad \\langle F(x^*),\\,x-x^*\\rangle\\ \\ge\\ 0\\qquad \\forall x\\in C." },
      { caption: "Best-iterate residual rates (Yao, Iyiola, Adamu & Shehu, JOTA 2026), with \\(\\alpha_k=1/(k+1)\\)", tex: "\\min_{1\\le i\\le k}\\|y_i-x_{i+1}\\|^2=O\\!\\left(\\frac{\\log k}{k}\\right),\\qquad \\min_{1\\le i\\le k}\\|x_i-y_i\\|^2=O\\!\\left(\\frac{\\log k}{k}\\right).", note: "These are squared best-iterate residual estimates, not a rate for the distance of every iterate to the solution. Strong convergence to the viscosity-selected point holds under the paper's Assumption 3.1 (pseudomonotonicity, Lipschitz continuity, a weak closedness property, nonempty solution set)." }
    ],
    results: {
      title: "Established contributions (selected)",
      list: [
        "Fully adaptive method for quasimonotone variational inequalities (2023): weak and strong convergence with one projection and one operator evaluation per iteration; R-linear convergence under an error-bound condition.",
        "Inertial-like Tseng method in reflexive Banach spaces (2024): strong convergence with nonmonotonic adaptive steps, without line search; recognized by Wiley among the top 10% most-viewed articles in its journal in 2024.",
        "Equilibrium problems without monotonicity or pseudomonotonicity of the bifunction (2025), under alternative structural conditions.",
        "Single-projection bilevel algorithm (2025) and split hierarchical inclusions relaxing cocoercivity to monotonicity (2025).",
        "Mann-type algorithm (2026, with two graduate students): strong convergence to a minimum-norm common solution of split equality monotone inclusions and fixed-point problems."
      ]
    },
    figures: [
      { src: "assets/images/research/papers/popov-convergence.jpg", thumb: "assets/images/research/papers/popov-convergence-sm.jpg", title: "Inertial Popov method: convergence comparison", caption: "Error against iterations for the inertial Popov method and six comparison methods on a quasimonotone variational inequality.", source: "published", paper: "p004", fig: "Figure 5", license: "CC BY 4.0" },
      { src: "assets/images/research/papers/popov-optimal-control.jpg", thumb: "assets/images/research/papers/popov-optimal-control-sm.jpg", title: "Optimal control solved by the Popov method", caption: "Optimal solution trajectories of a control problem solved as a variational inequality with the new Popov method.", source: "published", paper: "p004", fig: "Figure 17", license: "CC BY 4.0" },
      { wide: true, src: "assets/images/research/two-step-inertial-proximal.png", thumb: "assets/images/research/two-step-inertial-proximal-sm.jpg", title: "Two-step inertial proximal point algorithm", caption: "Iterates for a monotone linear operator A(x) = Mx in the plane (λ = 1). The two-step inertial scheme (θ = 0.3, δ = −0.15) reaches a distance of 2.7 × 10⁻¹⁵ from the solution after 80 iterations, compared with 3.7 × 10⁻¹³ without inertia and 3.6 × 10⁻⁸ with one-step inertia (θ = 0.3). A small illustrative test, not an experiment from the paper.", source: "computed", paper: "p031" },
    ],
    methods: ["Subgradient extragradient and Tseng-type methods", "Inertial, double-inertial and reflected schemes", "Popov-type methods", "Viscosity, Halpern and Mann iterations", "Forward-backward and three-operator splitting", "Self-adaptive step sizes and Armijo line searches", "Hilbert and reflexive Banach space analysis"],
    pubs: ["p001", "p022", "p031", "p028", "p038", "p055", "p004", "p010", "p015", "p005", "p018", "p013"],
    projects: ["siam-simons-2027", "transform-morgan", "msu-startup"],
    apps: ["optimization", "image-restoration"],
    future: "Memory-dependent dissipative dynamics as a source of new splitting methods; rate and complexity guarantees for adaptive methods in monotone, quasimonotone and hierarchical problems; control of inexact inner computations in bilevel problems."
  },
  {
    id: "sciml", short: "sciml", numeral: "III",
    title: "Scientific Machine Learning and Inverse Problems",
    tagline: "Structure-aware learning, image restoration, biomedical data and mathematical biology",
    topics: ["Artificial intelligence and machine learning", "Mathematical foundations of ML", "Biomedical data analysis", "Medical classification algorithms", "Image restoration and inverse problems", "Extreme learning machines", "Mathematical biology", "Infectious disease modeling", "Public health applications", "Data-driven parameter estimation", "Regularized learning", "Environmental and respiratory health risk modeling"],
    overview: "Optimization and numerical analysis provide a mathematical route into scientific machine learning. The interest is in methods that exploit the structure of the underlying operator or model rather than treating learning as an unconstrained prediction task. Prediction accuracy alone is not regarded as evidence of mathematical advancement: the aim is to understand why an algorithm works, under what conditions it is reliable, and how uncertainty propagates through it.",
    questions: [
      "How stable are regularized reconstructions with respect to observation noise and model perturbations?",
      "Which parameters of memory-dependent (fractional) models are identifiable from data?",
      "How can learning methods be given interpretable error decompositions separating discretization, optimization and statistical error?"
    ],
    objectives: [
      "Integrate adaptive operator-splitting methods into the training of extreme learning machines and classifiers for biomedical data.",
      "Develop regularized formulations for image restoration and compare them under controlled noise.",
      "Study parameter estimation for memory-dependent epidemic and biological models, beginning with synthetic data of known parameters."
    ],
    equations: [
      { caption: "Regularized image restoration (blur operator \\(P\\), observed data \\(a\\))", tex: "\\min_{u\\in\\mathbb{R}^N}\\ \\tfrac12\\|Pu-a\\|_2^2+\\sigma\\|u\\|_1,\\qquad \\sigma>0." },
      { caption: "Output-weight problem of an extreme learning machine (hidden-layer matrix \\(H\\), targets \\(Y\\))", tex: "\\min_{B}\\ \\|HB-Y\\|_F^2+\\lambda\\|B\\|_F^2." },
      { caption: "Proposed structure-aware learning formulation (future work)", tex: "\\min_{u,\\vartheta}\\ \\tfrac12\\|Hu-y\\|^2+\\lambda R(u,\\vartheta)\\quad\\text{subject to}\\quad F_{\\vartheta}(u)=0.", proposed: true }
    ],
    results: {
      title: "Representative results (experiment-specific)",
      list: [
        "Generalized proximal point algorithms (Yao, Iyiola & Shehu, JIMO 2024) on the Cameraman deblurring benchmark: signal-to-noise ratios of 35.10 and 35.11 dB for two proposed variants, versus 33.95 and 26.58 dB for two comparison methods after 1,000 iterations.",
        "Three adaptive inertial Mann-type algorithms for split variational inequalities (JIMO 2026) allow inertial parameters beyond [0,1) and were integrated into ELM training on four medical datasets, with reported gains in accuracy and robustness for the tested datasets. These are empirical results, not clinical validation.",
        "Fractional-order models of Chagas vector re-infestation and COVID-19, and optimal control of interacting diabetes and tuberculosis dynamics."
      ]
    },
    figures: [
      { src: "assets/images/research/papers/mann-image-recovery-pepper-moon.jpg", thumb: "assets/images/research/papers/mann-image-recovery-pepper-moon-sm.jpg", title: "Image recovery: pepper and moon", caption: "Original, blurred and restored images using the enhanced Mann-type algorithm for split equality monotone inclusions.", source: "published", paper: "p005", fig: "Figure 37", license: "© 2026 Elsevier", highlight: true},
      { src: "assets/images/research/papers/mann-image-recovery-cameraman-bird.jpg", thumb: "assets/images/research/papers/mann-image-recovery-cameraman-bird-sm.jpg", title: "Image recovery: cameraman and bird", caption: "Original, blurred and restored images using the enhanced Mann-type algorithm.", source: "published", paper: "p005", fig: "Figure 38", license: "© 2026 Elsevier" },
      { src: "assets/images/research/papers/halpern-image-restoration-cameraman.jpg", thumb: "assets/images/research/papers/halpern-image-restoration-cameraman-sm.jpg", title: "Image restoration in reflexive Banach spaces", caption: "Cameraman image restored by the modified Halpern-type splitting algorithm, compared with non-inertial and competing methods.", source: "published", paper: "p007", fig: "Figure 21", license: "© The Author(s), under exclusive licence to Springer Nature" },
      { src: "assets/images/research/papers/halpern-image-restoration-snr.jpg", thumb: "assets/images/research/papers/halpern-image-restoration-snr-sm.jpg", title: "Signal-to-noise ratio during restoration", caption: "SNR against iterations for the bird image: proposed method versus comparison algorithms.", source: "published", paper: "p007", fig: "Figure 27", license: "© The Author(s), under exclusive licence to Springer Nature" },
      { src: "assets/images/research/papers/proximal-point-mandrill.jpg", thumb: "assets/images/research/papers/proximal-point-mandrill-sm.jpg", title: "Generalized proximal point algorithms for deblurring", caption: "Mandrill image restored by the two proposed proximal point algorithms with correction terms, compared with two existing methods.", source: "published", paper: "p019", fig: "Figure 20", license: "© American Institute of Mathematical Sciences", highlight: true},
      { src: "assets/images/research/papers/popov-elm-stroke-rmse.jpg", thumb: "assets/images/research/papers/popov-elm-stroke-rmse-sm.jpg", title: "Popov-trained extreme learning machine on stroke data", caption: "Percentage change in RMSE (log scale) of an extreme learning machine trained with the Popov method and four other algorithms, stroke dataset.", source: "published", paper: "p004", fig: "Figure 27", license: "CC BY 4.0" },
      { src: "assets/images/research/papers/covid-model-fits.jpg", thumb: "assets/images/research/papers/covid-model-fits-sm.jpg", title: "COVID-19 model fitted to reported cases", caption: "Model fits to cumulative reported COVID-19 cases in selected countries.", source: "published", paper: "p027", fig: "Figure 15", license: "CC BY 4.0" },
      { src: "assets/images/research/papers/tb-diabetes-model-diagram.jpg", thumb: "assets/images/research/papers/tb-diabetes-model-diagram-sm.jpg", title: "Tuberculosis–diabetes co-dynamics model", caption: "Compartmental diagram of the TB–diabetes model with saturated treatment.", source: "published", paper: "p102", fig: "Figure 1", license: "CC BY 4.0", highlight: true},
      { src: "assets/images/research/papers/tb-backward-bifurcation.jpg", thumb: "assets/images/research/papers/tb-backward-bifurcation-sm.jpg", title: "Backward bifurcation in the TB model", caption: "Force of infection against the reproduction number: stable (solid) and unstable (dashed) branches.", source: "published", paper: "p102", fig: "Figure 2", license: "CC BY 4.0" },
      { src: "assets/images/research/papers/tb-diabetes-prcc.jpg", thumb: "assets/images/research/papers/tb-diabetes-prcc-sm.jpg", title: "Sensitivity of the reproduction number", caption: "Partial rank correlation coefficients of model parameters with R₀ as the response.", source: "published", paper: "p102", fig: "Figure 3", license: "CC BY 4.0" },
      { src: "assets/images/research/cameraman-snr.png", thumb: "assets/images/research/cameraman-snr-sm.jpg", title: "Cameraman deblurring benchmark", caption: "Signal-to-noise ratio after 1,000 iterations for two proposed proximal-algorithm variants and two comparison methods. Numbers from the comparison table for the cameraman image in the paper; the chart is drawn for this website.", source: "reported", paper: "p019" },
    ],
    methods: ["Extreme learning machines trained by operator-splitting methods", "Proximal and splitting algorithms for ℓ1-regularized deblurring", "Split equilibrium formulations for medical diagnosis", "Explainable ML for biomedical prediction", "Fractional-order epidemic modeling and optimal control", "Large biomedical datasets (NIH N3C enclave through AIM-AHEAD)"],
    pubs: ["p002", "p003", "p005", "p004", "p014", "p042", "p044", "p052", "p017"],
    projects: ["ceamls-2026", "ceamls-2025", "google-ari-2024", "nih-aim-ahead", "transform-morgan", "msu-startup"],
    apps: ["machine-learning", "image-restoration", "epidemiology"],
    future: "Stability and identifiability for PDE-constrained learning; learned regularizers compared with operator splitting under controlled noise and distribution shift; reproducible validation with interpretable error decompositions."
  }
];

/* 2027–2032 agenda: PROPOSED directions, not established results */
SITE.agenda = [
  { title: "High-order and adaptive algorithms for nonlocal evolution",
    text: "Rational approximations of exponential and Mittag-Leffler functions that balance approximation error, pole location and conditioning of shifted systems; extension of scalar bounds to matrix and operator functions (resolvent and numerical-range estimates for nonnormal discretizations); propagation of approximation error through nonlinear time stepping with initial-time singularities; adaptive integration with local error indicators, graded meshes and efficient history terms for generalized advection-diffusion-reaction models.",
    link: "#/research/numerical-analysis" },
  { title: "Acceleration, memory and complexity in operator algorithms",
    text: "Relationship between continuous-time dissipative systems and discrete algorithms under weaker operator assumptions; rate and complexity guarantees for adaptive methods in monotone, quasimonotone and hierarchical problems; solution selection in bilevel problems with inexact inner computations; comparisons by residuals, operator calls and wall-clock time.",
    tex: "\\ddot x(t)+\\gamma(t)\\dot x(t)+\\int_0^t k(t-s)\\,\\dot x(s)\\,ds+A\\big(x(t)\\big)\\ni 0",
    texNote: "A candidate model with memory kernel \\(k\\). Well-posedness, dissipation and discretization stability must first be established under explicit assumptions.",
    link: "#/research/optimization" },
  { title: "Structure-aware learning and stable inverse problems",
    text: "Integration of numerical PDEs and optimization with learning: stability with respect to noise and model perturbation, parameter identifiability, and convergence of algorithms coupling forward solvers with regularized estimation; first targets are parameter estimation in memory-dependent dynamical systems (synthetic data first) and imaging with learned regularizers under controlled noise.",
    link: "#/research/sciml" }
];
SITE.agendaMilestones = [
  ["Years 1–2", "Approximation and stability theory, benchmark suites, preliminary algorithms for all three directions."],
  ["Years 2–4", "Variable-step schemes, complexity analysis, coupled inverse-problem formulations."],
  ["Years 4–5", "Integration of successful methods into documented open software, validation and dissemination."]
];

/* ---------------------------- PROJECTS -------------------------------
   Each project has a stable URL: #/projects/<id>  (sub-views: /overview, /background, /mentors)
   ------------------------------------------------------------------- */
SITE.projects = [
  {
    id: "yale-sumry-2027", featured: true, upcoming: true,
    title: "Higher-Order Rational Approximations of Special Functions: Theory, Computation, and Applications",
    program: "SUMRY: Summer Undergraduate Math Research at Yale (NSF REU)",
    dates: "June 7 – July 30, 2027", where: "Yale University, New Haven, CT",
    role: "Faculty Research Fellow and mentor",
    mentors: [{ name: "Professor Olaniyi S. Iyiola", note: "Morgan State University" }, { name: "Amara Eze", note: "Ph.D. student, Morgan State University", student: "amara-eze" }],
    summary: "An undergraduate research project on the construction and analysis of higher-order rational approximations of special functions that appear throughout fractional calculus, probability and scientific computing.",
    objectives: ["Construct higher-order rational approximations of Mittag-Leffler, Wright and Miller–Ross functions", "Error and convergence analysis of the approximants", "Pole structure and stability (A- and L-acceptability)", "Numerical integration of memory-dependent (fractional) equations", "Approximation of inverse functions", "Applications to probability distributions (e.g., Mittag-Leffler-type distributions)"],
    background: [
      "The Mittag-Leffler function \\(E_{\\alpha,\\beta}(z)=\\sum_{k\\ge0} z^k/\\Gamma(\\alpha k+\\beta)\\) plays for fractional differential equations the role the exponential plays for ordinary ones; the Wright function \\(W_{\\lambda,\\mu}(z)=\\sum_{k\\ge0} z^k/(k!\\,\\Gamma(\\lambda k+\\mu))\\) arises in fractional diffusion and probability; the Miller–Ross function \\(E_t(\\nu,a)=t^{\\nu}\\sum_{k\\ge0}(at)^k/\\Gamma(\\nu+k+1)=t^{\\nu}E_{1,\\nu+1}(at)\\) appears in fractional integration of exponentials.",
      "Rational approximations with real, distinct poles replace expensive function evaluations, and for matrix arguments, dense matrix functions, by sums of shifted linear solves. A first-order real-pole approximant \\(R_{\\sigma,\\gamma}\\) was introduced in Wickramasinghe & Iyiola (2026); the project studies higher-order analogues, the location of their poles, and the stability of the resulting time-stepping schemes.",
      "Projects are designed around attainable intermediate objectives: establishing scalar approximation properties, reproducing benchmark computations, and investigating conjectures before attempting more general results."
    ],
    official: "https://sumry.yale.edu/sumry-2027",
    applicationNote: "Application details, eligibility and deadlines are set by Yale SUMRY. When this page was prepared (December 2026), the official SUMRY 2027 page stated that applications would open soon, listed an application deadline of February 15, 2027, and listed project groups and mentors as “tba”. Please rely on the official page for current information.",
    apps: ["rational-approximation", "mittag-leffler"], pubs: ["p008", "p074"], students: ["amara-eze"], direction: "numerical-analysis"
  },
  {
    id: "siam-simons-2027", featured: true, upcoming: true,
    title: "Exploring Advanced Variational and Optimization Methods for Optimal Control, Image Reconstruction, and Extreme Learning Machines",
    program: "SIAM-Simons Undergraduate Summer Research Program 2027 (Morgan State University site)",
    dates: "May 17 – July 9, 2027", where: "Morgan State University, Baltimore, MD",
    role: "Site faculty mentor",
    mentors: [{ name: "Professor Olaniyi S. Iyiola", note: "Morgan State University, site faculty mentor" }],
    summary: "An eight-week undergraduate research project at the Morgan State University site of the SIAM-Simons Undergraduate Summer Research Program. Students build and test computational optimization algorithms, starting from linear algebra and scientific computing and moving to modern iterative methods, with applications to optimal control, recovering distorted images and improving machine learning models.",
    objectives: ["Review the linear algebra and scientific computing foundations of iterative optimization", "Implement and test modern iterative methods in Python or MATLAB", "Apply the methods to optimal control problems", "Apply the methods to image reconstruction (recovering distorted images)", "Apply the methods to training extreme learning machines", "Present the work in written and oral form at the end of the program"],
    methodology: "Per the SIAM program description, each of the five 2027 sites hosts one faculty mentor and two undergraduate students. Students from all sites meet by video conference to present their work and take part in professional development; the program is funded by the Simons Foundation.",
    official: "https://www.siam.org/programs-initiatives/programs/siam-simons-undergraduate-summer-research-program/2027-sites/",
    officialLabel: "Official SIAM 2027 sites page",
    applyUrl: "https://www.siam.org/programs-initiatives/programs/siam-simons-undergraduate-summer-research-program/",
    applicationNote: "Applications, eligibility and selection are handled by SIAM. When this page was prepared (December 2026), SIAM's program page described the 2027 application as open with a deadline of February 11, 2027, for students who will still be undergraduates in September 2027, are enrolled at a U.S. college or university, and are U.S. citizens or permanent residents. Please rely on SIAM's official pages for current information.",
    apps: ["optimization", "image-restoration", "machine-learning"], pubs: ["p005", "p007", "p019"], direction: "optimization"
  },
  {
    id: "ceamls-2026", featured: true,
    title: "Optimization Driven Machine Learning Framework for Predicting Respiratory Health Risks Using Urban Environmental Data: Baltimore as a Case Study",
    program: "CEAMLS Summer AI Research Institute (SAIRI) 2026, Center for Equitable AI & Machine Learning Systems, Morgan State University",
    dates: "Summer 2026", role: "Faculty Mentor (graduate mentor: Amara Eze)",
    summary: "An undergraduate research experience in AI and machine learning systems. Students developed optimization-driven machine learning pipelines that use urban environmental data from Baltimore to study health-risk prediction for respiratory and related conditions.",
    team: ["Prof. Olaniyi S. Iyiola, Faculty Mentor", "Amara Eze, Graduate Mentor"],
    methodology: "Optimization-driven training of machine learning classifiers on urban environmental and health data, with attention to data heterogeneity, model selection and reproducibility.",
    contributions: [["jaren-allen", "Asthma prediction"], ["chanel-green", "Diabetes prediction"], ["christopher-daniels", "Cancer prediction"], ["maya-mukabe", "Coronary heart disease prediction"]],
    caution: "Student projects are educational research; they are not clinically validated models.",
    apps: ["machine-learning"], students: ["amara-eze", "jaren-allen", "chanel-green", "christopher-daniels", "maya-mukabe"], direction: "sciml"
  },
  {
    id: "ceamls-2025", featured: true,
    title: "Developing Cutting-Edge Algorithmic Approaches to Refine Machine Learning Systems for Complex Nonlinear Optimization in Biomedical Research",
    program: "CEAMLS Summer AI Research Institute (SAIRI) 2025, Morgan State University",
    dates: "Summer 2025", role: "Faculty Mentor (graduate mentor: Amara Eze)",
    summary: "Undergraduate researchers applied nonlinear-optimization-based refinements of machine learning systems to individual biomedical prediction problems.",
    team: ["Prof. Olaniyi S. Iyiola, Faculty Mentor", "Amara Eze, Graduate Mentor"],
    methodology: "Iterative optimization methods for training and refining classifiers on biomedical datasets.",
    contributions: [["nigam-neupane", "Kidney disease prediction"], ["michael-orishagbemi", "Alzheimer's disease prediction"], ["roji-thapa", "Parkinson's disease prediction"]],
    caution: "Educational research projects, not clinically validated tools.",
    gallery: [{"src": "assets/images/news/gallery/ceamls25-team.jpg", "thumb": "assets/images/news/gallery/ceamls25-team-sm.jpg", "caption": "With the CEAMLS Summer AI Research Institute 2025 team at Morgan State University", "alt": "Professor Iyiola taking a selfie with students seated around a table", "highlight": true}, {"src": "assets/images/news/gallery/ceamls25-lab.jpg", "thumb": "assets/images/news/gallery/ceamls25-lab-sm.jpg", "caption": "CEAMLS Summer AI Research Institute 2025: students working on machine learning projects", "alt": "Students working at computers in a classroom"}],
    apps: ["machine-learning"], pubs: ["p002"], students: ["amara-eze", "nigam-neupane", "michael-orishagbemi", "roji-thapa"], direction: "sciml"
  },
  {
    id: "google-ari-2024", featured: true,
    title: "Explainable Machine Learning Models for Maternal Mortality Conditions among Minority Groups",
    program: "Google Applied Research Institute (ARI) for Mathematical and Computational Sciences HBCU Undergraduate Research Internship, with the Dr. N. Joyce Payne Center for Social Justice (Thurgood Marshall College Fund) and UNCF",
    dates: "Summer 2024", role: "TMCF Faculty Mentor",
    summary: "Undergraduate research on interpretable machine learning for maternal health outcomes, emphasizing explainability of model predictions.",
    contributions: [["caris-jackson", "Explainable ML for maternal mortality"], ["david-onyekachi", "Explainable ML for maternal mortality"]],
    caution: "Educational research, not a clinical decision tool.",
    apps: ["machine-learning"], students: ["caris-jackson", "david-onyekachi"], direction: "sciml",
    gallery: [{"src": "assets/images/news/gallery/google-ari24-hbcu.jpg", "thumb": "assets/images/news/gallery/google-ari24-hbcu-sm.jpg", "caption": "HBCU Presidents Luncheon at Google’s Washington, DC office, attended with the 2024 Google ARI interns (summer 2024)", "alt": "Stage with large illuminated HBCU letters and balloons at Google Washington, DC", "highlight": true}, {"src": "assets/images/news/gallery/google-ari24-group.jpg", "thumb": "assets/images/news/gallery/google-ari24-group-sm.jpg", "caption": "Students and mentors at the HBCU Presidents Luncheon, Google Washington, DC (summer 2024)", "alt": "Large group photo in front of balloons at a Google event"}]
  },
  {
    id: "nih-aim-ahead", featured: true,
    title: "Predictive Modeling of Neuropathic Sequelae Post-COVID-19: Assessing the Impact of Age, Sex, and Race on Peripheral and Autonomic Neuropathy",
    program: "NIH AIM-AHEAD Artificial Intelligence/Machine Learning Training Program, National Center for Advancing Translational Sciences (NCATS)",
    dates: "2023 – 2024", role: "Fellow",
    summary: "A research fellowship developing experience with large biomedical datasets (All of Us / N3C data enclave training), culminating in a project on post-COVID neuropathic sequelae and a postgraduate certification in Advanced Data Analysis. Presented at the 2024 AI for Health Equity Symposium (AIM-AHEAD Annual Meeting), Atlanta.",
    direction: "sciml"
  },
  {
    id: "transform-morgan", featured: true,
    title: "Improving Machine Learning Algorithms for Nonlinear Optimization Problems in Community-Focused Applications through Innovative Iterative Methods",
    program: "Transform Morgan Research Grant, Morgan State University", dates: "2025 – 2026", role: "Principal Investigator",
    summary: "An internal university research grant developing iterative methods for nonlinear optimization and their use in machine learning algorithms for community-focused applications.",
    apps: ["optimization", "machine-learning"], pubs: ["p004", "p010"], direction: "optimization"
  },
  {
    id: "icm-satellite-2026", featured: true,
    title: "Industrial and Computational Mathematics: Interdisciplinary Approaches to Numerical Analysis and Scientific Computing (ICM@ICM)",
    program: "Satellite Conference of the 2026 International Congress of Mathematicians, Department of Mathematics, Morgan State University",
    dates: "June 2026", role: "Committee Chair and Organizer",
    summary: "A satellite conference of the International Congress of Mathematicians hosted by the Department of Mathematics at Morgan State University, bringing together researchers in numerical analysis and scientific computing. Ph.D. student Samson Ajibade received First Place for Outstanding Graduate Oral Presentation at the conference.",
    students: ["samson-ajibade"], direction: "numerical-analysis"
  },
  {
    id: "msu-startup", title: "Efficient Algorithms for Variational Inequality/Inclusion Problems with Application in Image Restoration",
    program: "Morgan State University Start-up Research Fund", dates: "2023 – 2025", role: "Principal Investigator",
    summary: "Research on efficient iterative algorithms for variational inequalities and inclusions, with applications in image restoration.", apps: ["image-restoration"], pubs: ["p005"], direction: "optimization"
  },
  {
    id: "icerm-ark", title: "Stability Analysis of Mixed Model Additive Runge–Kutta Methods",
    program: "ICERM: Empowering a Diverse Computational Mathematics Research Community (Brown University)", dates: "2024 – 2026", role: "Fellow",
    summary: "Collaborative research on the stability of additive Runge–Kutta methods, presented at ICERM in July/August 2024.", direction: "numerical-analysis"
  },
  {
    id: "calu-fpdc", title: "Analysis and Approximate Solutions of Generalized Chagas Vectors Re-infestation Models",
    program: "FPDC Internal Annual Grant, California University of Pennsylvania", dates: "2019 – 2020", role: "Principal Investigator",
    summary: "Analysis of fractional-order Chagas vector re-infestation models, leading to a 2021 article in Chaos, Solitons & Fractals.", apps: ["epidemiology"], pubs: ["p042"], direction: "sciml"
  }
];

/* Home-page banner: four published figures from Prof. Iyiola's papers, cropped for display.
   Each tile links to the figure on its research direction's Figures tab. Credits as in the figure list above. */
SITE.bannerTiles = [
  { src: "assets/images/research/banner/banner-morphochemical-turing.jpg", paper: "p011", fig: "Figure 12", license: "© 2025 IMACS, published by Elsevier", link: "#/research/numerical-analysis/figures",
    label: "Turing patterns, morpho-chemical model", alt: "Wavy yellow and blue Turing stripes from a morpho-chemical reaction-diffusion model" },
  { src: "assets/images/research/banner/banner-fetd-rpr1-surface.jpg", paper: "p008", fig: "Figure 10", license: "CC BY 4.0", link: "#/research/numerical-analysis/figures",
    label: "Time-fractional reaction–diffusion surface", alt: "Rainbow-coloured 3D solution surface of a time-fractional reaction-diffusion problem" },
  { src: "assets/images/research/banner/banner-gray-scott-strang.jpg", paper: "p011", fig: "Figure 8", license: "© 2025 IMACS, published by Elsevier", link: "#/research/numerical-analysis/figures",
    label: "Gray–Scott pattern evolution", alt: "Symmetric square pattern of orange, green and blue rings from a Gray-Scott simulation" },
  { src: "assets/images/research/banner/banner-image-restoration-peppers.jpg", paper: "p005", fig: "Figure 37", license: "© 2026 Elsevier", link: "#/research/sciml/figures",
    label: "Image restoration: blurred → restored", alt: "Blurred and restored grayscale images of peppers side by side" }
];
